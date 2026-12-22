import std/[algorithm, json, os, osproc, strutils, times, uri]
import nimja
import nimidirectory/packages

let origin = "https://" & readFile("public/CNAME").strip
let directoryImage = origin & "/previews/directory.jpg"
let buildTime = now().utc.format("yyyy-MM-dd HH:mm 'UTC'")

proc homePage(count, nimonyCount: int): string =
  let title = "Nim Package Directory"
  let canonical = origin & "/"
  let image = directoryImage
  let description = "Search Nim and Nimony packages, READMEs and examples. Explore versions, dependencies and installation instructions."
  compileTemplateFile(getScriptDir() / "templates/home.nimja", escapeWith = htmlEscape)

proc aboutPage(): string =
  let title = "About · Nim Package Directory"
  let canonical = origin & "/about.html"
  let image = directoryImage
  let description = "How Nim Directory indexes packages, finds Nimony projects and collects repository statistics."
  compileTemplateFile(getScriptDir() / "templates/about.nimja", escapeWith = htmlEscape)

proc activityPanel(pkg: Package): string =
  let stats = pkg.activity
  compileTemplateFile(getScriptDir() / "templates/activity.nimja", escapeWith = htmlEscape)

proc packagePage(pkg: Package, position: int): string =
  let title = pkg.name & (if pkg.unlisted: " by " & pkg.owner & " · Nimony" else: "") & " · Nim Package Directory"
  let canonical = origin & "/pkg/" & pkg.id & ".html"
  let image = origin & "/previews/pkg/" & pkg.id & ".jpg"
  let description = pkg.summary
  compileTemplateFile(getScriptDir() / "templates/package.nimja", escapeWith = htmlEscape)

proc initialPage(packages: seq[Package]): JsonNode =
  # Enough for the first screen of either collection. Keep the same stable
  # star order as the full catalogue, including ties and missing counts.
  const limit = 25 # One more than the first batch signals that more rows exist.
  var popular = newJArray()
  var nimony = newJArray()
  var positions: seq[int]
  for i in 0..<packages.len: positions.add i
  positions.sort(proc(a, b: int): int = cmp(packages[b].stars, packages[a].stars))
  for i in positions:
    if popular.len < limit: popular.add searchRecord(packages[i])
    if packages[i].nimony and nimony.len < limit: nimony.add searchRecord(packages[i])
    if popular.len == limit and nimony.len == limit: break
  %*{"all": popular, "nimony": nimony}

proc main() =
  if execCmd("node scripts/prepare.mjs") != 0: quit("Could not prepare package data")
  let packages = parsePackages(parseFile(".cache/catalog.json"))
  if packages.len == 0: quit("No packages to publish")

  const packageDir = "public/pkg"
  removeDir(packageDir)
  createDir(packageDir)
  var index = newJArray()
  var nimonyCount, readmeCount: int
  for position, pkg in packages:
    if pkg.nimony: inc nimonyCount
    if pkg.readme.len > 0: inc readmeCount
    index.add searchRecord(pkg)
    writeFile(packageDir / pkg.id & ".html", packagePage(pkg, position))

  writeFile("public/index.html", homePage(packages.len, nimonyCount))
  writeFile("public/about.html", aboutPage())
  writeFile("public/js/packages.json", $index)
  writeFile("public/js/initial.json", $initialPage(packages))
  copyFile("node_modules/fuse.js/dist/fuse.basic.min.mjs", "public/js/fuse.js")
  copyFile("node_modules/fuse.js/LICENSE", "public/js/fuse.LICENSE.txt")
  createDir("public/fonts")
  const inter = "node_modules/@fontsource-variable/inter"
  copyFile(inter / "files/inter-latin-wght-normal.woff2", "public/fonts/inter.woff2")
  copyFile(inter / "LICENSE", "public/fonts/LICENSE.txt")
  if execCmd("node scripts/previews.mjs") != 0: quit("Failed to render link previews")
  removeDir("public/pagefind")
  if execCmd("npm run index") != 0: quit("Failed to build full-text index")
  echo "Generated ", packages.len, " packages (", nimonyCount, " Nimony), ", readmeCount, " READMEs."

when isMainModule: main()
