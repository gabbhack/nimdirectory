import std/[json, times]
import ../src/nimidirectory/[analytics, packages]

let today = dateTime(2026, mMar, 1, zone = utc())
var catalog = parsePackages(parseJson("""[
  {"name":"tools", "tags":["Web", "web"], "stars":8, "updated":"2026-02-28",
   "activity":{"repoId":42,"created":"2026-02-01","downloads":1100,"releases":[
     {"tag":"v1","date":"2025-12-01","downloads":1000},
     {"tag":"v2","date":"2025-12-02","downloads":90},
     {"tag":"test","date":"2026-02-01","downloads":10,"prerelease":true}]}},
  {"name":"toolsExtra","activity":{"repoId":42,"downloads":1100}},
  {"name":"oldname","alias":"tools"},
  {"name":"app","requires":["tools", "oldname >= 1.0"],"stars":7,
   "activity":{"repoId":7,"created":"2026-02-22","downloads":0}}
]"""))
let initial = analyze(catalog, today)
doAssert initial.repositories == 2 and initial.created == 2 and initial.active == 1
doAssert initial.links == 1 and initial.consumers == 1 and initial.dependencies == 1
doAssert initial.downloads == 1100 and initial.releases == 1 and initial.publishers == 1
doAssert initial.plots[0].columns[9].label == "2025-12" and initial.plots[0].columns[9].count == 2
doAssert initial.plots[0].columns[^1].label == "2026-02" and initial.plots[0].columns[^1].count == 0
doAssert initial.tags[0].value == "1"
doAssert initial.boards[0].id == "recent" and initial.boards[0].entries[0].value == "100"
doAssert initial.boards[1].id == "rising" and initial.boards[1].entries[0].name == "app"
doAssert initial.boards[2].entries[0].url == "/pkg/tools.html#used-by"
catalog[0].activity.starChange7 = 3
catalog[0].activity.downloads7 = 19
let weekly = analyze(catalog, today)
doAssert weekly.boards[0].id == "week" and weekly.boards[0].entries[0].value == "19"
doAssert weekly.boards[1].id == "gains" and weekly.boards[1].entries[0].name == "tools"
catalog[0].activity.downloads30 = 32
doAssert analyze(catalog, today).boards[0].id == "month"
doAssert percent(-1, 200) == "—" and percent(1, 2000) == "<0.1%"
doAssert releaseSplit(Activity(downloads: 0)).len == 0
let slices = releaseSplit(Activity(downloads: 100, releases: @[
  Release(tag: "a", downloads: 5), Release(tag: "b", downloads: 60),
  Release(tag: "c", downloads: 25), Release(tag: "d", downloads: 10)]))
doAssert slices.len == 3 and slices[0].label == "b" and slices[2].share == "15.0%"

let resolved = parsePackages(parseJson("""[
  {"name":"old","alias":"middle"},
  {"name":"middle","alias":"new_lib"},
  {"name":"loop","alias":"cycle"},
  {"name":"cycle","alias":"loop"},
  {"name":"new_lib","url":"https://github.com/team/lib","registryUrl":"https://github.com/old/lib"},
  {"name":"one","url":"https://github.com/org/shared","subdir":"one/"},
  {"name":"two","url":"https://github.com/org/shared","subdir":"two/"},
  {"name":"nim"},
  {"name":"test","requires":["old>=0.1","https://github.com/old/lib.git#head","newlib==1.0",
    "https://github.com/org/shared.git?subdir=two","https://github.com/org/shared","loop","nim >= 1"]}
]"""))
doAssert resolved[0].aliases == @["old", "middle"] and resolved[0].dependents.len == 1
for i in 0..2: doAssert resolved[4].dependencies[i].id == "new_lib"
doAssert resolved[4].dependencies[3].id == "two"
for i in 4..5: doAssert resolved[4].dependencies[i].id == ""
doAssert resolved[4].dependencies[6].id == "nim" and resolved[3].dependents.len == 0
