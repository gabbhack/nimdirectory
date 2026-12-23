## Static rankings and aggregates. No history or analytics payload is sent to search.
import std/[algorithm, math, sets, strutils, tables, times, uri]
import ./packages

type
  Entry* = object
    name*, url*, value*: string
    score: float
  Board* = object
    id*, title*, caption*, tab*: string
    entries*: seq[Entry]
  Column* = object
    label*: string
    count*, height*: int
  Series* = object
    title*, caption*: string
    columns*: seq[Column]
  Analytics* = object
    repositories*, active*, created*, releases*, publishers*, downloads*, withAssets*: int
    nimony*, readmes*, consumers*, dependencies*, links*: int
    boards*: seq[Board]
    plots*: seq[Series]
    tags*: seq[Entry]
  Slice* = object
    label*, share*: string
    length*, offset*: float

proc number*(n: int): string = insertSep($n, ',')

proc percent*(part, total: int): string =
  if total <= 0 or part < 0: return "—"
  if part == 0: return "0%"
  if part == total: return "100%"
  let value = 100.0 * part.float / total.float
  if value < 0.1: return "<0.1%"
  if value >= 99.95: return ">99.9%"
  formatFloat(value, ffDecimal, 1) & "%"

proc releaseSplit*(stats: Activity): seq[Slice] =
  if stats.downloads <= 0: return
  var rows: seq[Release]
  for release in stats.releases:
    if release.downloads > 0: rows.add release
  rows.sort(proc(a, b: Release): int = cmp(b.downloads, a.downloads))
  var offset = 0
  for i, row in rows:
    let group = i == 2 and rows.len > 3
    let count = if group: stats.downloads - offset else: row.downloads
    result.add Slice(label: (if group: "Other versions" else: row.tag),
      share: percent(count, stats.downloads), length: 100 * count / stats.downloads,
      offset: -100 * offset / stats.downloads)
    if group: break
    offset += count

proc rank(rows: var seq[Entry], limit: int) =
  rows.sort(proc(a, b: Entry): int =
    result = cmp(b.score, a.score)
    if result == 0: result = cmpIgnoreCase(a.name, b.name)
    if result == 0: result = cmp(a.url, b.url))
  if rows.len > limit: rows.setLen(limit)

proc add(board: var Board, pkg: Package, count: int, anchor = "") =
  if count <= 0: return
  board.entries.add Entry(name: pkg.name, url: "/pkg/" & pkg.id & ".html" & anchor,
    score: count.float, value: number(count))

proc series(title, caption: string, values: OrderedTable[string, int]): Series =
  result = Series(title: title, caption: caption)
  var peak = 1
  for n in values.values: peak = max(peak, n)
  for label, n in values:
    result.columns.add Column(label: label, count: n,
      height: (if n == 0: 0 else: max(1, round(100 * n / peak).int)))

proc analyze*(packages: seq[Package], today: DateTime): Analytics =
  let day = today.format("yyyy-MM-dd")
  let cutoff = (today - 89.days).format("yyyy-MM-dd")
  let month = dateTime(today.year, today.month, 1, zone = utc())
  var monthly, yearly: OrderedTable[string, int]
  for i in countdown(12, 1): monthly[(month - i.months).format("yyyy-MM")] = 0
  for i in today.year - 9 .. today.year: yearly[$i] = 0

  var recent = Board(id: "recent", title: "Top new releases", tab: "Downloads", caption: "Downloads · releases from the last 90 days")
  var week = Board(id: "week", title: "Most downloaded", tab: "Downloads", caption: "Release files · last 7 days")
  var monthTop = Board(id: "month", title: "Most downloaded", tab: "Downloads", caption: "Release files · last 30 days")
  var allTime = Board(id: "downloads", title: "Most downloaded", tab: "Downloads", caption: "Release files · all time")
  var rising = Board(id: "rising", title: "Rising projects", tab: "Rising", caption: "Stars/week since creation · 7–180 days old")
  var gains = Board(id: "gains", title: "Rising projects", tab: "Rising", caption: "Net stars in 7 days · repos aged 7–180 days")
  var popular = Board(id: "dependencies", title: "Most depended on", tab: "Used by", caption: "Direct dependents · packages")
  var busy = Board(id: "frequent", tab: "Releases", title: "Frequent releases", caption: "Stable releases · last 90 days")
  var quiet = Board(id: "quiet", tab: "Quiet", title: "Quiet essentials", caption: "Direct dependents · fewer than 50 stars")
  var seen: HashSet[int]
  var tags: CountTable[string]
  for p in packages:
    if p.nimony: inc result.nimony
    if p.readme.len > 0: inc result.readmes
    var uniqueTags: HashSet[string]
    for tag in p.tags:
      let key = tag.strip.toLowerAscii
      if key.len > 0 and not uniqueTags.containsOrIncl(key): tags.inc key
    if p.id.toLowerAscii != "nim" and p.dependents.len > 0:
      inc result.dependencies
      result.links += p.dependents.len
      popular.add(p, p.dependents.len, "#used-by")
      if p.stars in 0..49: quiet.add(p, p.dependents.len, "#used-by")
    for dep in p.dependencies:
      if dep.id.len > 0 and dep.id.toLowerAscii != "nim":
        inc result.consumers
        break

    let stats = p.activity
    if stats.repoId == 0 or seen.containsOrIncl(stats.repoId): continue
    inc result.repositories
    if p.updated >= cutoff and p.updated <= day: inc result.active
    if stats.created >= cutoff and stats.created <= day: inc result.created
    if stats.created.len == 10:
      let year = stats.created[0..3]
      if year in yearly: inc yearly[year]
      let age = (today.toTime - parse(stats.created, "yyyy-MM-dd", utc()).toTime).inDays
      if age in 7..180 and p.stars > 0 and not p.archived:
        gains.add(p, stats.starChange7, "#activity")
        let rate = p.stars * 7 / age
        rising.entries.add Entry(name: p.name, url: "/pkg/" & p.id & ".html#activity",
          score: rate, value: (if rate < 0.1: "<0.1" else: formatFloat(rate, ffDecimal, 1)))
    if stats.downloads >= 0:
      inc result.withAssets
      result.downloads += stats.downloads
      allTime.add(p, stats.downloads, "#releases")
      week.add(p, stats.downloads7, "#activity")
      monthTop.add(p, stats.downloads30, "#activity")
    var releases, downloads = 0
    for r in stats.releases:
      if r.date.len != 10 or r.date > day: continue
      if not r.prerelease and r.date[0..6] in monthly: inc monthly[r.date[0..6]]
      if r.date < cutoff: continue
      if not r.prerelease: inc releases
      if r.downloads > 0: downloads += r.downloads
    if releases > 0: inc result.publishers
    result.releases += releases
    busy.add(p, releases, "#releases")
    if stats.downloads >= 0: recent.add(p, downloads, "#releases")

  # Show the longest available observed period. New sites have no daily
  # baseline; the publication-date cohort is a different, explicit metric.
  for board in [monthTop, week, recent, allTime]:
    if board.entries.len > 0:
      result.boards.add board
      break
  if gains.entries.len > 0: rising = gains
  for board in [rising, popular, busy, quiet, allTime, week, recent]:
    if board.entries.len > 0 and (result.boards.len == 0 or result.boards[0].id != board.id):
      result.boards.add board
  for board in result.boards.mitems: board.entries.rank(8)
  for name, count in tags:
    result.tags.add Entry(name: name, url: "/?tag=" & encodeUrl(name), score: count.float, value: number(count))
  result.tags.rank(12)
  result.plots.add series("Release cadence", "Stable releases · last 12 full months", monthly)
  result.plots.add series("Repository creation", "By founding year · current year to date", yearly)
