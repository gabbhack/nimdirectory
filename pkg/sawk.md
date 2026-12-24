# sawk

> Nim implementation of AWK, as formalized by the POSIX standard IEEE Std 1003.2 (in 1992).

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/sawk.html)

[Repository](https://github.com/lipunila-sonaliwan-fr/nim.sawk) · [Manifest](https://github.com/lipunila-sonaliwan-fr/nim.sawk/blob/HEAD/sawk.nimble)

## Installation

Nimble: `nimble install sawk` · Atlas: `atlas use sawk`

## Metadata

- License: CC BY-NC-SA 4.0
- Owner: lipunila-sonaliwan-fr
- Development manifest: 1.0.2
- Requires Nim: >= 2.2.0
- Last commit date: 2026-10-11
- Stars: 0
- Documentation: unavailable

Tags: [lpcs](https://nimble.eu.org/categories/lpcs.md), [lab'oratoire](https://nimble.eu.org/categories/x~9917b7195d659e462029.md), [interpreter](https://nimble.eu.org/categories/interpreter.md), [language](https://nimble.eu.org/categories/language.md), [awk](https://nimble.eu.org/categories/awk.md), [data-driven language](https://nimble.eu.org/categories/x~cd5372bfd379cb2cb2e9.md), [text processing](https://nimble.eu.org/categories/x~f34ecd088f82fbe48c4a.md), [pattern matching](https://nimble.eu.org/categories/x~127684b658e44effdfa8.md), [sonaliwan](https://nimble.eu.org/categories/sonaliwan.md), [french](https://nimble.eu.org/categories/french.md), [english](https://nimble.eu.org/categories/english.md), [cli](https://nimble.eu.org/categories/cli.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.2.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/sawk/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/sawk.json) · [versions](https://nimble.eu.org/api/v1/packages/sawk/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/sawk/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/sawk/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/sawk/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/sawk/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=sawk,sonaliwan,awk,nimql)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[sawk](https://nimble.eu.org/pkg/sawk.md) | Selected | — | >= 2.2.0 | CC BY-NC-SA 4.0 | 2026-10-11 | 0
[sonaliwan](https://nimble.eu.org/pkg/sonaliwan.md) | #lpcs | — | >= 2.2.10 | CC BY-NC-SA 4.0 | 2026-09-06 | 0
[awk](https://nimble.eu.org/pkg/awk.md) | #awk | — | >= 0.13.1 | MIT | 2026-05-22 | 1
[nimql](https://nimble.eu.org/pkg/nimql.md) | #lpcs | v1.0.1 | >= 2.2.4 | CC BY-NC-SA 4.0 | 2026-12-18 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/lipunila-sonaliwan-fr/nim.sawk/blob/HEAD/README.md)

```text
AWK Interpreter Manual (sawk.nim)

CC BY-NC-SA 4.0 - jean-marc "jihem" quere 2026 (sonaliwan.fr)

Introduction

My first research work in NLP in the mid-90s led me to use the AWK language, a tool dedicated to text manipulation. Designed to quickly write small programs - sometimes a simple one-line command - capable of extracting, transforming, or reorganizing text on the fly, AWK established itself as a standard. Created by Alfred Aho (co-inventor, with Margaret Corasick, of the eponymous pattern-matching algorithm), Peter Weinberger (one of the authors of Fortran 77), and Brian Kernighan (after his part in inventing C), it is present today on every operating system.

One of my projects required interfacing with electronic boards dedicated to capturing HF signals. Under OS/2, the AWK interpreter proved too slow and did not make it easy to access those boards' driver libraries. Pressed for time - a prototype had to be presented to unlock budget funding - I did some research on a still-nascent Internet. That allowed me to get in touch with Pat(rick) Thompson and to use their remarkable TAWK Compiler.

That compiler produced executables for DOS, Windows, and OS/2, and could be extended via dynamic libraries written in C, Delphi, etc. I contributed to that solution (profiling), which stayed with me for nearly ten years. That is precisely why, following Tasoft.com ceasing operations and in the absence of an equivalent alternative, I set out to build a version of AWK implementation in Nim. It offers similar ease of use, and the clock speed of today's processors delivers more than satisfactory performance, even with this interpreted version.

This document therefore describes the AWK dialect implemented by sawk.nim: every language construct, every special variable, every built-in function, and every command-line option, each accompanied by a runnable example.

Jean-Marc Quéré

Table of Contents

- Invocation

- Program structure

- Patterns

- Fields

- Types and conversions

- Special variables

- Operators

- Control statements

- Associative arrays

- User-defined functions

- Built-in functions

- print / printf and redirections

- getline

- Command-line options

- Known limitations

1. Invocation

sawk [-F fs] [-v var=val ...] 'program' [file ...]
sawk [-F fs] [-v var=val ...] -f prog.awk [file ...]

Example:

$ echo -e "a b\nc d" | ./awk '{print $2, $1}'
b a
d c

2. Program structure

An AWK program is a sequence of pattern { action } rules. The pattern or
the action may be omitted (but not both):

- pattern { action } — the action runs if the pattern is true.

- pattern alone — equivalent to pattern { print $0 }.

- { action } alone — the action runs for every record.

BEGIN { print "start" }
/error/ { print "suspicious line:", $0 }
{ total++ }
END   { print "total =", total }

3. Patterns

Pattern | Meaning | Example

BEGIN | runs once before any reading | BEGIN { print "start" }

END | runs once after the last read | END { print NR, "lines" }

expression | true if the expression is true for the record | NR % 2 == 0 { print }

/regex/ | true if $0 matches the regex | /^#/ { next }

expr1, expr2 | range pattern: active from the line where expr1 becomes true until the line where expr2 becomes true (inclusive) | /START/,/END/ { print }

(empty) | always true | { print NR }

4. Fields

$0 is the whole record, $1..$NF its fields, split according to FS.

{ print "first field:", $1, "- field count:", NF }

Assigning to a field rebuilds $0 (using OFS); assigning to $0
re-splits the fields:

{ $2 = "X"; print }        # replaces the 2nd field, rebuilds $0
{ $0 = "a:b:c"; print $2 } # re-splits according to the current FS

Reducing or increasing NF truncates or extends the record:

{ NF = 3; print }          # keeps only the first 3 fields

A field beyond NF returns an empty string; writing to it extends the record:

{ $6 = "end"; print NF, $0 }

5. Types and conversions

An AWK value is either a number, a string, or a
"numeric string" (strnum, coming from fields, from getline, or from the
-v/ARGV arguments) which compares numerically if it looks like a
number. Implicit number → string conversions use CONVFMT
(or OFMT for print).

BEGIN {
  x = "3" + "4"      # 7        (numeric)
  y = "3" "4"        # "34"     (string concatenation)
  print x, y
}

BEGIN { CONVFMT = "%.2f"; z = 1/3; print z "" }   # "0.33"

6. Special variables

Variable | Role | Default

NF | number of fields in the current record | —

NR | global record number since the start | 0

FNR | record number within the current file | 0

FS | field separator (1 char. = literal, " " = whitespace, >1 char. = regex, "" = per-character) | " "

OFS | output field separator (rebuilding $0, print) | " "

RS | record separator (1 char., "" = paragraph mode, otherwise regex) | "\n"

ORS | record terminator for print | "\n"

SUBSEP | separator for multiple array subscripts | "\x1c"

CONVFMT | implicit number→string format | "%.6g"

OFMT | number→string format for print | "%.6g"

FILENAME | name of the file currently being read | ""

RSTART / RLENGTH | set by match() | 0 / -1

ARGC / ARGV | number and array of arguments (files) | —

ENVIRON | array of environment variables | —

BEGIN { FS = ":"; OFS = "-" }
{ print $1, $NF }         # fields separated by ':', displayed separated by '-'

$ ./sawk -F, '{print NR": "$1}' file.csv

BEGIN {
  for (k in ENVIRON) if (k == "HOME") print ENVIRON[k]
  for (i = 1; i < ARGC; i++) print "file:", ARGV[i]
}

7. Operators

Arithmetic

Op. | Example

+ - * / % ^ (or **) | BEGIN { print 2^10, 7 % 3 }

Comparison (numeric or lexicographic depending on the operands)

BEGIN { if (3 < 10) print "num"; if ("abc" < "abd") print "str" }

Logical

BEGIN { if (1 && !0 || 0) print "true" }

Concatenation (juxtaposition)

BEGIN { print "value=" 42 }

Assignment

BEGIN { x = 5; x += 3; x -= 1; x *= 2; x /= 7; x %= 3; x ^= 2; print x }

Increment / decrement

BEGIN { i = 0; print i++, ++i, i--, --i }

Ternary

BEGIN { print (
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/sawk/context.md)
