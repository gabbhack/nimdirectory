# nimony\~nimcrates\~unicodebidi examples

[nimony\~nimcrates\~unicodebidi](https://nimble.eu.org/pkg/nimony~nimcrates~unicodebidi.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/nimcrates/unicodebidi/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimony~nimcrates~unicodebidi-0a0e00ba461c684e)

```nim
import std/[syncio, assertions]
import unicodebidi

# Hebrew alef/bet/gimel followed by a, b, c:
let text = "אבגabc"

# Resolve embedding levels; -1 = detect the paragraph level (P2/P3).
let info = newBidiInfo(text, -1)
assert info.paragraphs.len == 1
assert info.paragraphs[0].level == 1'u8   # first strong char is RTL

# The paragraph in display order:
let display = reorderLine(info, 0, 0, text.len)
assert display == "abcגבא"
assert hasRtl(info)
echo "display: " & display
```

## [Example 2](https://nimble.eu.org/examples/?example=nimony~nimcrates~unicodebidi-0ce94b0ac3384b80)

```nim
import std/[syncio, assertions]
import unicodebidi

# display-order runes; order[visual] = logical rune index
var order: seq[int] = newSeq[int]()
let display = bidiReorder("abc אבג", -1, order)
assert display.len == 7
assert order == @[0, 1, 2, 3, 6, 5, 4]
assert display[0] == "a" and display[4] == "ג" and display[6] == "א"
echo "runes: " & $display.len & ", first: " & display[0]

# numbers-in-RTL: the EN run stays LTR inside the reversed paragraph
var order2: seq[int] = newSeq[int]()
let d2 = bidiReorder("123 אבג", -1, order2)
assert d2[0] == "ג" and d2[4] == "1" and d2[6] == "3"
echo "numbers stay LTR"
```

## [Example 3](https://nimble.eu.org/examples/?example=nimony~nimcrates~unicodebidi-cdd1c15dabf38f5d)

```nim
import std/[syncio, assertions]
import unicodebidi

# the per-byte levels of "abc אבג" (Hebrew gets level 1):
let info = newBidiInfo("abc אבג", 0)
# bind the expected sequence first (inline literal comparison in an assert
# trips Nimony's inference):
let expected = @[0'u8, 0'u8, 0'u8, 0'u8, 1'u8, 1'u8, 1'u8, 1'u8, 1'u8, 1'u8]
assert info.levels == expected

# first-strong paragraph level detection:
assert paragraphLevel("abc") == 0
assert paragraphLevel("אבג") == 1
assert getBaseDirection("[123 'abc']") == dirLtr
assert getBaseDirection("[123 'ב' abc") == dirRtl
assert getBaseDirection("123[]-+") == dirMixed  # no strong char

# explicit embeddings are honored (RLE ... PDF): the RLE control gets level
# 2 while its trailing UTF-8 bytes stay neutral (0), the embedded LTR text
# "abc " rises to level 2, and the Hebrew + PDF stay at the RTL paragraph's
# level 1 (values verified by running the example):
let e = newBidiInfo("\u202Babc אבג\u202C", -1)
let embedded = @[0'u8, 0'u8, 0'u8, 2'u8, 2'u8, 2'u8, 1'u8, 1'u8, 1'u8,
    1'u8, 1'u8, 1'u8, 1'u8, 1'u8, 1'u8, 1'u8]
assert e.levels == embedded
echo "levels OK"
```
