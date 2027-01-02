# nimony\~nimcrates\~dotenv examples

[nimony\~nimcrates\~dotenv](https://nimble.eu.org/pkg/nimony~nimcrates~dotenv.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/nimcrates/dotenv/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimony~nimcrates~dotenv-b99b1776027148df)

```nim
import std/[syncio, assertions]
import dotenv

const text = """
# full-line comment
KEY=1
KEY2="two words \"quoted\""   # inline comment after whitespace
KEY3='single $quoted'         # strong quotes: no escapes, no substitution
KEY4=s\ paced                 # escaped characters in an unquoted value
export SHELL_LOVER=1          # optional export prefix
SUB=$KEY2-$KEY4               # substitution from a previously parsed line
"""
let d = parseDotenv(text)
assert d.ok
assert d.getOrDefault("KEY") == "1"
assert d.getOrDefault("KEY2") == "two words \"quoted\""
assert d.getOrDefault("KEY3") == "single $quoted"
assert d.getOrDefault("KEY4") == "s paced"
assert d.getOrDefault("SHELL_LOVER") == "1"
# a substitution's name ends at the first non-alphanumeric character, and
# that character itself joins the value - so `$KEY4` followed by a space
# contributes a trailing space (the crate's exact behavior):
assert d.getOrDefault("SUB") == "two words \"quoted\"-s paced "
echo "example 1 OK"
```

## [Example 2](https://nimble.eu.org/examples/?example=nimony~nimcrates~dotenv-9a369e1957b7f711)

```nim
import std/[syncio, assertions]
import dotenv

# A malformed line is recorded (parsing continues, like the crate's Iter);
# `k=v w` with content after the value is rejected, as are unterminated
# quotes and invalid escapes.
let d = parseDotenv("A=1\nBAD LINE\nB=v w\nC=2")
assert not d.ok
assert d.errors.len == 2
assert d.errors[0].errLine == "BAD LINE" and d.errors[0].lineNo == 2
assert $d.errors[1] == "Error parsing line: 'v w', error at line index: 2"
assert d.pairs.len == 2                      # A and C still parsed
assert d.get("A") == (true, "1")
assert d.get("MISSING") == (false, "")
assert varFromDotenv("FOO=bar\nBAZ=1", "FOO", "?") == "bar"
assert varFromDotenv("FOO=bar", "NOPE", "dflt") == "dflt"
echo "example 2 OK"
```

## [Example 3](https://nimble.eu.org/examples/?example=nimony~nimcrates~dotenv-f76bc12d547e10ad)

```nim
import std/[syncio, assertions, envvars]
import dotenv

# The pure parser only sees previously parsed lines...
let text = "KEY1=one\nKEY2=\">$KEY1<>${KEY1}<\""
let pure = parseDotenv(text)
assert pure.getOrDefault("KEY2") == ">one<>one<"

# ...while parseDotenvInEnv resolves names from the process environment
# first, exactly like the crate's apply_substitution. Undefined names
# (neither env nor previously parsed) substitute to the empty string.
let u = parseDotenv("KEY=\">$NOPE<\"")
assert u.getOrDefault("KEY") == "><"

# loadDotenvIntoEnv is the crate's Iter::load: variables land in the real
# process environment, never overwriting ones that already exist. It stops
# at the first malformed line.
let ok = loadDotenvIntoEnv("DOTENV_DOC_EXAMPLE=42")
assert ok
assert getEnv("DOTENV_DOC_EXAMPLE") == "42"
echo "example 3 OK"
```
