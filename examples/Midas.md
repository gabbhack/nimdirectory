# Midas examples

[Midas](https://nimble.eu.org/pkg/Midas.md) · Default branch README, not a versioned API reference.

[Source](https://gitlab.com/aceoflaguna/midas/-/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=Midas-c00599cd7cd6fb34)

```nim
import midas

let doc = parse("""{"name": "Midas", "ports": [80, 443]}""", sourceName = "app.json")
echo doc["name"].asStr          # Midas
echo doc.select("$.ports[-1]")  # 443
echo doc["nmae"]                # raises MidasKeyError (see below)
```

## [Example 2](https://nimble.eu.org/examples/?example=Midas-baaa75cad7efa47f)

```nim
let d = parse(text)                         # or parseFile("x.json"), tryParse(...)
let d2 = parse(text, ParseOptions(allowComments: true, allowTrailingCommas: true,
                                  duplicateKeys: dkLastWins))
echo d.pretty              # indented
echo $d                    # compact
d.toString(WriteOptions(indent: 4, sortKeys: true, asciiOnly: true))
writeToFile("out.json", d)
```

## [Example 3](https://nimble.eu.org/examples/?example=Midas-1f6c71746891e91e)

```nim
d["user"]["tags"][^1].asStr         # strict: wrong type/missing key raises with a trace
d.tryGet("user").tryGet("zip")      # nil-safe chain, check with .isNull
d["user"].getOr("zip", "n/a")       # default for missing or null
d["user"]["name"] = "Ann"           # objects keep insertion order
d["list"].add 3
let j = %* {"id": 1, "tags": ["a", "b"], "none": nil}   # literals
```

## [Example 4](https://nimble.eu.org/examples/?example=Midas-5df8028dd8b6722d)

```nim
d.select("$.store.book[0].title")     # exactly one, or a detailed error
d.selectAll("$..price")               # every match
d.trySelect("$.maybe.missing")        # nil when absent
```

## [Example 5](https://nimble.eu.org/examples/?example=Midas-840e94e6de0e4eea)

```nim
type
  Role = enum admin, editor, viewer
  User = object
    name: string
    role: Role
    email {.jsonName: "e_mail".}: Option[string]
    cache {.jsonIgnore.}: string

let users = deserialize(text, seq[User])
echo serialize(users, indent = 2)
```

## [Example 6](https://nimble.eu.org/examples/?example=Midas-81f384072193a60c)

```nim
requires "https://gitlab.com/aceoflaguna/midas.git >= 0.1"
```
