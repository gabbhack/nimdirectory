import std/[json, jsonutils, sets, strutils, tables]

type
  Link* = object
    text*, id*: string

  Package* = object
    id*, name*, description*, license*, url*, web*, docs*, owner*, author*: string
    installMethod*, version*, updated*, manifest*, manifestName*: string
    release*, releaseUrl*, readme*, readmeUrl*: string
    tags*, aliases*, requires*: seq[string]
    dependencies*, dependents*: seq[Link]
    stars*, forks*: int
    archived*, nimony*, unlisted*: bool

proc validName(name: string): bool =
  name.len in 1..200 and name[0] in Letters + Digits + {'_'} and
    name.allCharsInSet(Letters + Digits + {'_', '.', '-'})

proc key(name: string): string = name.toLowerAscii.replace("_", "")

proc parsePackages*(records: JsonNode): seq[Package] =
  var byName, byUrl: Table[string, int]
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
    if pkg.url.len > 0: byUrl[pkg.url.toLowerAscii] = result.len
    pkg.installMethod = item{"method"}.getStr
    pkg.stars = item{"stars"}.getInt(-1)
    pkg.forks = item{"forks"}.getInt(-1)
    for tag in pkg.tags:
      if tag.strip.toLowerAscii in ["nimony", "nim3", "nim-3", "nim 3"]:
        pkg.nimony = true
    result.add pkg

  for item in records:
    if item.hasKey("alias"):
      let target = key(item["alias"].getStr)
      if target in byName:
        let alias = item["name"].getStr
        result[byName[target]].aliases.add alias
        byName[key(alias)] = byName[target]

  # Resolve dependencies after all canonical names and aliases are known.
  for i in 0..<result.len:
    for dep in result[i].requires:
      let name = dep.split({' ', '<', '>', '=', '#', '@'}, maxsplit = 1)[0]
      let target = if name.startsWith("https://"):
          var url = name.toLowerAscii
          url.removeSuffix(".git")
          byUrl.getOrDefault(url, -1)
        else: byName.getOrDefault(key(name), -1)
      var link = Link(text: dep)
      if target >= 0 and target != i:
        link.id = result[target].id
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
