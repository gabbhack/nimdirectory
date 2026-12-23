import std/[json, jsonutils, sets, strutils, tables]

type
  Link* = object
    text*, id*: string

  Release* = object
    tag*, date*, url*: string
    downloads*: int
    prerelease*: bool

  Sample* = object
    date*: string
    value*, x*, height*: int

  Chart* = object
    title*, note*: string
    width*, peak*: int
    samples*: seq[Sample]

  Activity* = object
    created*: string
    charts*: seq[Chart]
    repoId*, issues*, pulls*, count*, downloads*, downloads7*, downloads30*, starChange7*: int
    releases*: seq[Release]

  Package* = object
    id*, name*, description*, license*, url*, web*, docs*, owner*, author*: string
    installMethod*, version*, updated*, manifest*, manifestName*: string
    release*, releaseUrl*, readme*, readmeUrl*: string
    commit*, registryUrl*, subdir*, nimRequirement*, nimMin*, kind*: string
    stable*, stableUrl*, prerelease*, prereleaseUrl*, latestTag*, pnakTag*: string
    tooling*, platforms*: seq[string]
    tags*, aliases*, requires*: seq[string]
    dependencies*, dependents*: seq[Link]
    stars*, forks*: int
    pnakUrl*, missingRepo*, summary*: string
    pnakRequirements*: seq[string]
    activity*: Activity
    archived*, nimony*, unlisted*, hasManifest*: bool

proc validName(name: string): bool =
  name.len in 1..200 and name[0] in Letters + Digits + {'_'} and
    name.allCharsInSet(Letters + Digits + {'_', '.', '-'})

proc key(name: string): string = name.toLowerAscii.replace("_", "")

proc repositoryKey(url: string): string =
  let parts = url.toLowerAscii.split("?subdir=", maxsplit = 1)
  result = parts[0]
  result.removeSuffix("/")
  result.removeSuffix(".git")
  if parts.len == 2:
    result.add "?subdir=" & parts[1]
    result.removeSuffix("/")

proc parsePackages*(records: JsonNode): seq[Package] =
  var byName, byUrl, byOwner: Table[string, int]
  var ids: HashSet[string]
  for item in records:
    if item.hasKey("alias"): continue
    var pkg = item.jsonTo(Package, Joptions(allowMissingKeys: true, allowExtraKeys: true))
    if not validName(pkg.name):
      raise newException(ValueError, "Invalid package name: " & pkg.name)
    pkg.id = pkg.name
    if pkg.unlisted:
      # A topic match isn't necessarily the Nimble package of the same name.
      if not validName(pkg.owner): raise newException(ValueError, "Invalid owner")
      pkg.id = "nimony~" & pkg.owner & "~" & pkg.name
    else:
      byName[key(pkg.name)] = result.len
    if pkg.id in ids: raise newException(ValueError, "Duplicate package: " & pkg.id)
    ids.incl pkg.id
    for url in [pkg.url, pkg.registryUrl]:
      if url.len == 0: continue
      let path = if pkg.subdir.len > 0: "?subdir=" & pkg.subdir else: ""
      let address = repositoryKey(url & path)
      # A shared repository without a unique manifest cannot identify a package.
      byUrl[address] = if byUrl.getOrDefault(address, result.len) == result.len: result.len else: -1
    pkg.installMethod = item{"method"}.getStr
    pkg.stars = item{"stars"}.getInt(-1)
    pkg.forks = item{"forks"}.getInt(-1)
    if pkg.nimony and pkg.pnakUrl.len > 0:
      byOwner[(pkg.owner & "/" & pkg.name).toLowerAscii] = result.len
    result.add pkg

  var aliases: OrderedTable[string, string]
  for item in records:
    if item.hasKey("alias"): aliases[item["name"].getStr] = key(item["alias"].getStr)
  var targets: Table[string, string]
  for alias, target in aliases: targets[key(alias)] = target
  for alias, target in aliases:
    var name = target
    var seen: HashSet[string]
    while name notin byName and name in targets and not seen.containsOrIncl(name):
      name = targets[name]
    if name in byName and key(alias) notin byName:
      result[byName[name]].aliases.add alias
      byName[key(alias)] = byName[name]

  # pnak resolves bare names through the Nimble registry first. For siblings
  # we can qualify unversioned references using the same GitHub owner. Include
  # transitive siblings once, but never silently override version constraints.
  for i in 0..<result.len:
    if not result[i].nimony or result[i].pnakUrl.len == 0: continue
    let owner = result[i].owner.toLowerAscii & "/"
    var queue = @[i]
    var seen = toHashSet(queue)
    var n = 0
    while n < queue.len:
      let sibling = result[queue[n]]
      result[i].pnakRequirements.add "requires \"" & sibling.pnakUrl & "\""
      for dep in sibling.requires:
        let target = byOwner.getOrDefault(owner & dep.toLowerAscii, -1)
        if target >= 0 and not seen.containsOrIncl(target): queue.add target
      inc n

  # Resolve dependencies after all canonical names and aliases are known.
  for i in 0..<result.len:
    var linked: HashSet[int]
    for dep in result[i].requires:
      let name = dep.split({' ', '\t', '<', '>', '#', '@', '^'}, maxsplit = 1)[0]
      let target = if name.startsWith("https://") or name.startsWith("http://"):
          byUrl.getOrDefault(repositoryKey(name), -1)
        elif result[i].nimony and (result[i].owner & "/" & name).toLowerAscii in byOwner:
          byOwner[(result[i].owner & "/" & name).toLowerAscii]
        else: byName.getOrDefault(key(name.split({'=', '~'}, maxsplit = 1)[0]), -1)
      var link = Link(text: dep)
      if target >= 0 and target != i:
        link.id = result[target].id
        if result[target].id.toLowerAscii != "nim" and not linked.containsOrIncl(target):
          result[target].dependents.add Link(text: result[i].name, id: result[i].id)
      result[i].dependencies.add link

proc searchRecord*(pkg: Package): JsonNode =
  # Keep README, dependency graphs and other page-only fields out of search.
  result = %*{"id": pkg.id, "name": pkg.name, "description": pkg.description,
              "tags": pkg.tags, "license": pkg.license, "url": pkg.url, "owner": pkg.owner}
  if pkg.aliases.len > 0: result["aliases"] = %pkg.aliases
  if pkg.version.len > 0: result["version"] = %pkg.version
  if pkg.author.len > 0: result["author"] = %pkg.author
  if pkg.updated.len > 0: result["updated"] = %pkg.updated
  if pkg.stars >= 0: result["stars"] = %pkg.stars
  if pkg.nimony: result["nimony"] = %true
  if pkg.archived: result["archived"] = %true
