# openparser/csv — openparser 0.4.10

[Version index](https://nimble.eu.org/docs/openparser/0.4.10/index.md) · [Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type CsvRowCallback

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L20) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-eaf73356360e)

```nim
type CsvRowCallback = proc(fields: openArray[CsvFieldSlice], row: int): bool {.closure.}
```

```text
Callback type for processing parsed CSV rows. `fields` is an open array of
`CsvFieldSlice` representing the fields in the row, and `row` is the 1-based row number.
The callback should return `true` to continue parsing or `false` to stop.
```

## type CsvOptions

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L25) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-03d7ec34b70c)

```nim
type CsvOptions = object
  delimiter*: char = ','
  quote*: char = '"'
  strict*: bool = true
  batchDelayMs*: int
  batchSize*: int = 10000
```

```text
Configuration options for CSV parsing
```

## type CsvFieldSlice

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L40) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-4f8fb11deb2f)

```nim
type CsvFieldSlice = object
  data*: pointer
  size*: int
  quoted*: bool
  escapedQuotes*: bool
  quoteChar*: char
```

```text
Zero-copy CSV field view into mapped memory.
```

## type CsvParseError

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L53) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-2fa443488d96)

```nim
type CsvParseError = object of CatchableError
```

## proc defaultCsvOptions

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L55) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-31bf173c5f45)

```nim
proc defaultCsvOptions(): CsvOptions {.inline.}
```

## proc toString

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L58) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-178eeca5b42e)

```nim
proc toString(f: CsvFieldSlice): string
```

```text
Convert a `CsvFieldSlice` to a string, handling quoted fields and escaped quotes
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L83) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-ffbeda77e707)

```nim
proc `$`(f: CsvFieldSlice): string {.inline.}
```

```text
Stringify a `CsvFieldSlice` for debugging purposes. This will show
the raw field content including quotes and escaped quotes, which can be
useful for diagnosing parsing issues.
```

## proc asChars

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L89) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-9d193626f89f)

```nim
proc asChars(mfile: MemFile): ptr UncheckedArray[char] {.inline.}
```

```text
Fast raw char view over `mfile.mem` for pointer/index based parsers.
```

## proc parseCsvBuf

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L93) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-b506740538ee)

```nim
proc parseCsvBuf(data: ptr UncheckedArray[char], n: int, onRow: CsvRowCallback, options: CsvOptions = defaultCsvOptions())
```

```text
High-performance CSV parser over a raw memory buffer. `fields`
are valid only during callback execution (seq is reused). Powers
`parseCsv` (mmap) and `parseCsvString` (in-memory) alike.
```

## proc parseCsv

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L204) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-1ac994a2bd84)

```nim
proc parseCsv(mfile: MemFile, onRow: CsvRowCallback, options: CsvOptions = defaultCsvOptions())
```

```text
High-performance CSV parser over memory-mapped files.
`fields` are valid only during callback execution (seq is reused).
```

## proc parseCsvString

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L211) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-828d9cf91804)

```nim
proc parseCsvString(s: string, onRow: CsvRowCallback, options: CsvOptions = defaultCsvOptions())
```

```text
In-memory twin of `parseCsv`: no temp file, no mmap. `fields`
are valid only during callback execution; the input string must
outlive the call (it always does for a synchronous parse).
```

## proc parseFile

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/csv.nim#L220) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-eb520ba8ab33.html#s-7d49f4c8b54c)

```nim
proc parseFile(filename: string, onRow: CsvRowCallback, options: CsvOptions = defaultCsvOptions())
```

```text
Convenience wrapper to parse CSV files directly from disk.
```
