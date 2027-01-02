# nimony\~nimcrates\~ascii examples

[nimony\~nimcrates\~ascii](https://nimble.eu.org/pkg/nimony~nimcrates~ascii.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/nimcrates/ascii/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimony~nimcrates~ascii-0ddb3f81ad2bc204)

```nim
import std/[syncio, assertions]
import ascii

# Checked construction: anything above 127 is rejected.
var a: AsciiChar
assert asciiChar('g', a)
assert asChar(a) == 'g'
assert not asciiChar(chr(128), a)
assert not asciiChar(200'u8, a)

# The crate's ctype-style classification methods:
assert newAsciiChar('5').isAsciiDigit
assert newAsciiChar('a').isAlphabetic
assert newAsciiChar('\n').isWhitespace
assert newAsciiChar('\v').isWhitespace       # VT is whitespace...
assert not acVT.isAsciiWhitespace             # ...but NOT ascii_whitespace
assert acDEL.isAsciiControl
assert newAsciiChar('_').isAsciiPunctuation
assert newAsciiChar('F').isAsciiHexdigit
assert newAsciiChar('7').isDigitRadix(8)
assert not newAsciiChar('8').isDigitRadix(8)
echo "example 1 OK"
```

## [Example 2](https://nimble.eu.org/examples/?example=nimony~nimcrates~ascii-c4c397ad74a6032d)

```nim
import std/[syncio, assertions]
import ascii

# Case conversion maps only A-Z / a-z, exactly as the crate does:
assert newAsciiChar('u').toAsciiUppercase == newAsciiChar('U')
assert newAsciiChar('U').toAsciiLowercase == newAsciiChar('u')
assert newAsciiChar('2').toAsciiUppercase == newAsciiChar('2')
assert newAsciiChar('=').toAsciiLowercase == newAsciiChar('=')

# eqIgnoreAsciiCase: equal bytes, or letters differing only in case.
assert eqIgnoreAsciiCase(newAsciiChar('z'), newAsciiChar('Z'))
assert not eqIgnoreAsciiCase(newAsciiChar('Z'), acDEL)
assert not eqIgnoreAsciiCase(newAsciiChar('`'), newAsciiChar('@'))
assert cmpIgnoreAsciiCase(newAsciiChar('a'), newAsciiChar('B')) == -1

# On strings: the typed AsciiStr version, and the plain-string helper.
var s: AsciiStr
assert isAsciiStr("HeLLo", s)
assert asStr(toAsciiLowercase(s)) == "hello"
assert asStr(toAsciiUppercase(s)) == "HELLO"
assert eqIgnoreAsciiCase(toAsciiLowercase(s), toAsciiUppercase(s))
assert eqIgnoreCase("ASCII", "ascii")
assert not eqIgnoreCase("abc", "abd")
echo "example 2 OK"
```

## [Example 3](https://nimble.eu.org/examples/?example=nimony~nimcrates~ascii-e53518097f885c60)

```nim
import std/[syncio, assertions]
import ascii

# isAsciiStr validates the whole string before handing out the typed view;
# firstNonAscii reports where the crate's error payload would point.
var good: AsciiStr
assert isAsciiStr("foo", good)
assert not isAsciiStr("abčd", good)
assert firstNonAscii("abčd") == 2          # the UTF-8 bytes start here
assert not isAsciiStr("\x7F\x80\xFF", good)
assert firstNonAscii("\x7F\x80\xFF") == 1

# a failed conversion leaves `a` empty, so re-establish the typed view:
assert isAsciiStr("foo", good)
assert len(good) == 3
assert good[0] == newAsciiChar('f')
assert good.first.get(newAsciiChar('?')) == newAsciiChar('f')
assert good.last.get(newAsciiChar('?')) == newAsciiChar('o')

# Trimming uses the crate's whitespace set; strings in Nim are value
# types, so AsciiStr doubles for the crate's AsciiString too.
var padded: AsciiStr
assert isAsciiStr("  \twhite \tspace  \t", padded)
assert asStr(trim(padded)) == "white \tspace"

# Caret notation for control codes:
let c = caretEncode('\n')
assert c.isSome and c.get(newAsciiChar('?')) == newAsciiChar('J')
let d = caretDecode('D')                    # ^D is EOT (0x04)
assert d.isSome and asByte(d.get(newAsciiChar('?'))) == 4'u8
echo "example 3 OK"
```
