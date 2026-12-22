import std/[json, os, osproc, strutils, times, uri]
import nimja
import nimidirectory/packages

let buildTime = now().utc.format("yyyy-MM-dd HH:mm 'UTC'")

proc homePage(count, nimonyCount: int): string =
  let title = "Nim Package Directory"
  compileTemplateFile(getScriptDir() / "templates/home.nimja", escapeWith = htmlEscape)

proc aboutPage(): string =
  let title = "About · Nim Package Directory"
  compileTemplateFile(getScriptDir() / "templates/about.nimja", escapeWith = htmlEscape)

proc packagePage(pkg: Package, position: int): string =
  let title = pkg.name & " · Nim Package Directory"
  compileTemplateFile(getScriptDir() / "templates/package.nimja", escapeWith = htmlEscape)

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
  copyFile("node_modules/fuse.js/dist/fuse.basic.min.mjs", "public/js/fuse.js")
  copyFile("node_modules/fuse.js/LICENSE", "public/js/fuse.LICENSE.txt")
  createDir("public/fonts")
  const inter = "node_modules/@fontsource-variable/inter"
  copyFile(inter / "files/inter-latin-wght-normal.woff2", "public/fonts/inter.woff2")
  copyFile(inter / "LICENSE", "public/fonts/LICENSE.txt")
  removeDir("public/pagefind")
  if execCmd("npm run index") != 0: quit("Failed to build full-text index")
  echo "Generated ", packages.len, " packages (", nimonyCount, " Nimony), ", readmeCount, " READMEs."

when isMainModule: main()
