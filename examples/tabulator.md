# tabulator examples

[tabulator](https://nimble.eu.org/pkg/tabulator.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/erykjj/nim-tabulator/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=tabulator-8b5f5b9a56c787b0)

```nim
import tabulator

var t = newTable()

discard t.defineColumn("Product", width = 20)
discard t.defineColumn("Price", align = Right)
discard t.defineColumn("In Stock", align = Center)

t.addRow(@["Apple", "$2.50", "\e[32myes\e[0m"])
t.addRow(@["Banana", "$1.20", "no"])
t.addRow(@["Cherry", "$15.00", "\e[31mlow\e[0m"])

t.renderTable(separator = true)
```

## [Example 2](https://nimble.eu.org/examples/?example=tabulator-a643243aee8625ea)

```nim
type Alignment* = enum
  Left    ## Text is left-padded (default)
  Center  ## Text is centred within the column width
  Right   ## Text is right-padded

type SortOrder* = enum
  Ascending   ## Smallest first
  Descending  ## Largest first

type SortKey* = object
  column*: int                          ## 0-based column index
  order*: SortOrder                     ## Ascending or Descending
  compare*: proc(a, b: string): int     ## Optional custom comparator

type Table* = ref object  # Opaque, create with newTable()
```

## [Example 3](https://nimble.eu.org/examples/?example=tabulator-a6044c129fc7a16a)

```nim
const Version* = "2.0.0"
  ## For checking the current version programmatically
```

## [Example 4](https://nimble.eu.org/examples/?example=tabulator-1c3abbd8fe1ef8cc)

```nim
proc newTable(): Table
  ## Create a new empty table

proc defineColumn(t: Table, title: string = "", width: int = 0, align: Alignment = Left): int
  ## Define a column slot
  ## - `title`: Column header (pre‑format with embedded ANSI codes)
  ##   - if ALL column titles are empty = no header
  ## - `width`: Fixed width in display cells (0 = auto‑size to content)
  ##   - `1` produces "…" when content is longer; `2` produces "x…"; etc.
  ## - `align`: Cell alignment (Left, Center, Right)
  ##
  ## If an undefined slot already exists (created implicitly by `addRow`
  ## when a row had more cells than the current column set), that slot is
  ## filled in. Otherwise a new slot is appended. This makes the order of
  ## `defineColumn` and `addRow` calls independent.
  ##
  ## Returns the 0-based index of the slot that was defined. Column
  ## indices are stable for the lifetime of the table, so this value can
  ## be captured and reused as `SortKey.column`.

proc addRow(t: Table, cells: seq[string])
  ## Add a row of data; cells are strings (pre‑format numbers, embed ANSI codes)
  ##
  ## If `cells.len` exceeds the current column count, new undefined slots
  ## are created to hold the extra cells. They can be defined later by
  ## `defineColumn`.

proc rowCount(t: Table): int
  ## Number of rows in the table

proc columnCount(t: Table): int
  ## Number of columns in the table (defined and undefined)

proc sortRows(t: Table, keys: openArray[SortKey]): Table
  ## Return a new table with rows sorted by `keys` (first key is primary,
  ## later keys are tie-breakers). `t` is not modified.
  ##
  ## Rows are always sorted by their raw cell content, not by the
  ## formatted/truncated display output.

proc numericCompare(a, b: string): int
  ## Convenience comparator: parses both strings as floats.
  ## Anything else raises `ValueError`.

proc renderTable(t: Table, separator = false, width: int = 0, outFile: File = stdout)
  ## Render the table
  ## - `separator`: If true, adds box‑drawing borders between columns
  ## - `width`: Table width target
  ##   - `0` (default) → natural width. On a terminal, shrinks if natural
  ##     exceeds terminal width; never stretches.
  ##   - `> 0` → table is exactly that width (auto columns grow or shrink).
  ##     Fixed columns never resize.
  ## - `outFile`: Output file (default stdout)
```

## [Example 5](https://nimble.eu.org/examples/?example=tabulator-91a9fc1b12d51962)

```nim
proc visibleLen(s: string): int
  ## Display width of s, ignoring ANSI escapes

proc stripAnsi(s: string): string
  ## Remove all ANSI escape sequences from s
```

## [Example 6](https://nimble.eu.org/examples/?example=tabulator-8d8b7c8555e658ab)

```nim
var t = newTable()
t.addRow(@["A", "Short text", "42"])
t.addRow(@["B", "Longer piece of content here", "-15"])
t.addRow(@["", "Another row", "9999"])
t.renderTable()
```

## [Example 7](https://nimble.eu.org/examples/?example=tabulator-fa5c390293306058)

```nim
var t = newTable()
t.addRow(@["Apple", "$2.50", "yes"])
t.addRow(@["Banana", "$1.20", "no"])
# t now has three undefined columns.
discard t.defineColumn("Product", width = 20)
discard t.defineColumn("Price", align = Right)
discard t.defineColumn("In Stock", align = Center)
# Same shape as defining columns before adding rows.
t.renderTable(separator = true)
```

## [Example 8](https://nimble.eu.org/examples/?example=tabulator-4c841e6fc4aaf913)

```nim
var t = newTable()
discard t.defineColumn("\e[1;4mImportant\e[0m", width = 15)
discard t.defineColumn("\e[33mValue\e[0m", align = Right)
t.addRow(@["Normal text", "\e[32m✓\e[0m"])
t.renderTable(separator = true)
```

## [Example 9](https://nimble.eu.org/examples/?example=tabulator-9bfeb93c11760930)

```nim
var t = newTable()
let colProduct = t.defineColumn("Product", width = 20)
let colPrice   = t.defineColumn("Price", align = Right)
let colStock   = t.defineColumn("In Stock", align = Center)

t.addRow(@["Apple",  "$2.50",  "\e[32myes\e[0m"])
t.addRow(@["Banana", "$1.20",  "no"])
t.addRow(@["Cherry", "$15.00", "\e[31mlow\e[0m"])

# Sort by price ascending, numerically
t.sortRows(@[
  SortKey(column: colPrice, order: Ascending, compare: numericCompare),
]).renderTable(separator = true)

# Multi-column: sort by stock status, then by price descending
t.sortRows(@[
  SortKey(column: colStock, order: Ascending),
  SortKey(column: colPrice, order: Descending, compare: numericCompare),
]).renderTable(separator = true)
```

## [Example 10](https://nimble.eu.org/examples/?example=tabulator-470918ae21edd2e8)

```nim
proc caseInsensitiveCmp(a, b: string): int =
  cmp(stripAnsi(a).toLowerAscii, stripAnsi(b).toLowerAscii)

t.sortRows(@[
  SortKey(column: colProduct, order: Ascending, compare: caseInsensitiveCmp),
]).renderTable(separator = true)
```

## [Example 11](https://nimble.eu.org/examples/?example=tabulator-7b8c67ce8417776a)

```nim
# Terminal gets cursor‑based output
t.renderTable()
```

## [Example 12](https://nimble.eu.org/examples/?example=tabulator-9ef4209c7b900731)

```nim
# Files get clean text output (ANSI stripped)
let f = open("table.txt", fmWrite)
t.renderTable(outFile = f)
close(f)
```

## [Example 13](https://nimble.eu.org/examples/?example=tabulator-c8ffc1ea44c964fe)

```nim
# Expands auto‑width columns to exactly 120 display cells
t.renderTable(width = 120)

# Natural width, shrunk to fit if the terminal is narrower
t.renderTable()

# File with no width limit
let f = open("wide.txt", fmWrite)
t.renderTable(outFile = f)  # No truncation
close(f)
```

## [Example 14](https://nimble.eu.org/examples/?example=tabulator-297d10272205be70)

```nim
discard t.defineColumn("Description", width = 10)
t.addRow(@["This is too long and will show as 'This is t…'"])
```

## [Example 15](https://nimble.eu.org/examples/?example=tabulator-771b865c9964e0a2)

```nim
discard t.defineColumn("Name", width = 4)
t.addRow(@["中文字符"])  # Shows "中…" — never half a glyph
```
