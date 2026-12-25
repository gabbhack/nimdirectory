# obfusel

> An obfuscator for excel sheets. If you are not allowed to transfer data to an AI system, this can be an easy solution :).

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/obfusel.html)

[Repository](https://github.com/Luteva-ssh/obfusel) · [Manifest](https://github.com/Luteva-ssh/obfusel/blob/HEAD/obfusel.nimble)

## Installation

Nimble: `nimble install obfusel` · Atlas: `atlas use obfusel`

## Metadata

- License: MIT
- Owner: Luteva-ssh
- Author: Janni Adamski
- Development manifest: 0.1.0
- Requires Nim: >= 1.6.0
- Last commit date: 2025-06-13
- Stars: 1
- Documentation: unavailable

Tags: [obfuscator](https://nimble.eu.org/categories/obfuscator.md), [obfuscate](https://nimble.eu.org/categories/obfuscate.md), [excel](https://nimble.eu.org/categories/excel.md), [xlsx](https://nimble.eu.org/categories/xlsx.md), [xl](https://nimble.eu.org/categories/xl.md), [ai](https://nimble.eu.org/categories/ai.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [xl](https://nimble.eu.org/pkg/xl.md)
- [nim >= 1.6.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/obfusel/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/obfusel.json) · [versions](https://nimble.eu.org/api/v1/packages/obfusel/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/obfusel/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/obfusel/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/obfusel/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/obfusel/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=obfusel,xlsx,nimlibxlsxwriter,nimony~aoughwl~obfuscate)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[obfusel](https://nimble.eu.org/pkg/obfusel.md) | Selected | — | >= 1.6.0 | MIT | 2025-06-13 | 0
[xlsx](https://nimble.eu.org/pkg/xlsx.md) | #excel | v0.4.8 | >= 1.0.0 | MIT | 2026-06-29 | 0
[nimlibxlsxwriter](https://nimble.eu.org/pkg/nimlibxlsxwriter.md) | #excel | — | >= 1.2.0 | MIT | 2026-08-28 | 0
[nimony\~aoughwl\~obfuscate](https://nimble.eu.org/pkg/nimony~aoughwl~obfuscate.md) | #obfuscator | — | Nimony | MIT | 2026-08-02 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/Luteva-ssh/obfusel/blob/HEAD/README.md)

```text
Obfusel - Excel Obfuscator

An Excel obfuscator tool that helps you remove sensitive data from Excel files while preserving their structure for analysis.

Features

- Read Excel files (.xlsx format)

- Output to CSV format (due to library limitations)

- Preserve headers optionally

- String obfuscation with multiple modes:

- Random: Replace with random strings

- Consistent: Same original value gets same replacement

- None: Don't replace strings

- Number obfuscation with multiple modes:

- Jitter: Add random noise to numbers (default)

- Random: Replace with completely random numbers

- Consistent: Same original value gets same replacement

- None: Don't replace numbers

- Row and column shuffling

Installation

Make sure you have Nim and Nimble installed, then:

nimble build

Usage

./bin/obfusel [options] input_file.xlsx output_file.csv

Options

- --help, -h: Show help message

- --preserve-headers, -ph: Preserve header values in the first row

- --preserve-formulas, -pf: Preserve formulas (don't replace them with values)

- --preserve-numbers, -pn: Keep numeric values unchanged

- --shuffle-rows, -sr: Shuffle the order of rows (except headers if preserved)

- --shuffle-columns, -sc: Shuffle the order of columns

- --string-replacement=TYPE: How to replace string values (random, consistent, none)

- --number-replacement=TYPE: How to replace numeric values (jitter, random, consistent, none)

Example

./bin/obfusel --preserve-headers --string-replacement=consistent input.xlsx output.csv

Dependencies

- Nim >= 1.6.0

- xlsx library (for reading Excel files)

Limitations

- Output is limited to CSV format due to the xlsx library being read-only

- Only processes the first sheet in multi-sheet Excel files when outputting to CSV

Use Case

This tool is particularly useful when you need to:

- Share Excel data with AI systems or external parties

- Remove sensitive information while preserving data structure

- Maintain referential integrity with consistent replacements

- Test systems with realistic but non-sensitive data
```
