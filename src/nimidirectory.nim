import std/[algorithm, json, os, osproc, strutils, times]
import nimja
import nimidirectory/[packages, analytics]

let origin = "https://" & readFile("public/CNAME").strip
let directoryImage = origin & "/previews/directory.jpg"
let today = now().utc
let buildTime = today.format("yyyy-MM-dd HH:mm 'UTC'")

proc boardList(board: Board, limit: int): string =
  compileTemplateFile(getScriptDir() / "templates/ranking.nimja", escapeWith = htmlEscape)

proc ecosystemPage(count: int, data: Analytics, path, dashboard: string): string =
  let title = "Nim ecosystem · Nim Package Directory"
  let canonical = origin & path
  let image = origin & "/previews/analytics.jpg"
  let description = "The Nim ecosystem in numbers: package rankings, new projects, release activity, downloads and the dependencies behind Nim libraries."
  compileTemplateFile(getScriptDir() / "templates/analytics.nimja", escapeWith = htmlEscape)

proc homePage(count: int, data: Analytics): string =
  let nimonyCount = data.nimony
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

proc layoutPage(): string =
  let title = "@@title@@"
  let description = "@@description@@"
  let image = origin & "@@image@@"
  let canonical = origin & "@@path@@"
  compileTemplateFile(getScriptDir() / "templates/layout.nimja", escapeWith = htmlEscape)

proc activityPanel(pkg: Package, panel: JsonNode): string =
  let stats = pkg.activity
  let slices = releaseSplit(stats)
  compileTemplateFile(getScriptDir() / "templates/activity.nimja", escapeWith = htmlEscape)

proc packagePage(pkg: Package, position: int, catalogId: string, panel: JsonNode): string =
  let title = pkg.name & (if pkg.unlisted: " by " & pkg.owner & " · Nimony" else: "") & " · Nim Package Directory"
  let canonical = origin & "/pkg/" & pkg.id & ".html"
  let image = origin & "/previews/pkg/" & pkg.id & ".jpg"
  let description = pkg.summary
  let canPnak = pkg.nimony and pkg.pnakUrl.len > 0
  compileTemplateFile(getScriptDir() / "templates/package.nimja", escapeWith = htmlEscape)

proc main() =
  if execCmd("node scripts/prepare.mjs") != 0: quit("Could not prepare package data")
  var packages = parsePackages(parseFile(".cache/catalog.json"))
  if packages.len == 0: quit("No packages to publish")

  const packageDir = "public/pkg"
  removeDir(packageDir)
  createDir(packageDir)
  # Pagefind positions are canonical ASCII ID ranks, not registry positions.
  packages.sort(proc(a, b: Package): int = cmp(a.id, b.id))
  var index = newJArray()
  for pkg in packages: index.add searchRecord(pkg)
  writeFile("public/js/packages.json", $index)
  if execCmd("node scripts/catalog.mjs") != 0: quit("Could not build the initial catalogue")
  let catalogId = parseFile("public/js/initial.json")["catalogId"].getStr
  writeFile(".cache/packages.json", $(%packages))
  writeFile(".cache/layout.html", layoutPage())
  if execCmd("node scripts/build.mjs") != 0: quit("Failed to generate the site")
  let panels = parseFile(".cache/panels.json")
  let data = analyze(packages, today)
  for position, pkg in packages:
    writeFile(packageDir / pkg.id & ".html", packagePage(pkg, position, catalogId, panels[pkg.id]))

  writeFile("public/index.html", homePage(packages.len, data))
  createDir("public/analytics")
  for path, dashboard in parseFile(".cache/dashboards.json"):
    writeFile("public" & path, ecosystemPage(packages.len, data, path, dashboard.getStr))
  writeFile("public/about.html", aboutPage())
  copyFile("node_modules/fuse.js/dist/fuse.basic.min.mjs", "public/js/fuse.js")
  copyFile("node_modules/fuse.js/LICENSE", "public/js/fuse.LICENSE.txt")
  createDir("public/fonts")
  const inter = "node_modules/@fontsource-variable/inter"
  copyFile(inter / "files/inter-latin-wght-normal.woff2", "public/fonts/inter.woff2")
  copyFile(inter / "LICENSE", "public/fonts/LICENSE.txt")
  if execCmd("node scripts/browse.mjs") != 0: quit("Failed to generate sitemap")
  if execCmd("node scripts/previews.mjs") != 0: quit("Failed to render link previews")
  removeDir("public/pagefind")
  if execCmd("npm run index") != 0: quit("Failed to build full-text index")
  echo "Generated ", packages.len, " packages (", data.nimony, " Nimony), ", data.readmes, " READMEs."

when isMainModule: main()
