# bouncer examples

[bouncer](https://nimble.eu.org/pkg/bouncer.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/DelfinVT-uwu/bouncer/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=bouncer-5472423ad3e9b958)

```nim
import bouncer

let user = obj({
  "name":  str().min(3).max(50),
  "email": str().email(),
  "age":   integer().min(18)
})

let r = user.safeParse("""{"name":"Al","email":"nope","age":15}""")
if not r.ok:
  for issue in r.issues:
    echo issue
# name: must be at least 3 characters
# email: must be a valid email
# age: must be >= 18
```

## [Example 2](https://nimble.eu.org/examples/?example=bouncer-89c3043ea876e35d)

```nim
let query = obj({
  "page":  integer().coerce().default(1),   # "page=2" -> 2, missing -> 1
  "term":  str().trim().optional()          # "  nim " -> "nim"
})

query.parse("""{"page":"2","term":"  nim ","junk":"x"}""")
# {"page": 2, "term": "nim"}   — coerced, trimmed, "junk" dropped
```

## [Example 3](https://nimble.eu.org/examples/?example=bouncer-d1159e84f0d639eb)

```nim
# scalars
str()      .min(n) .max(n) .nonEmpty() .trim()
           .email() .url() .uuid() .date() .datetime()
           .pattern(r"…") .oneOf(["a", "b"])
integer()  .min(n) .max(n) .positive() .nonNegative() .coerce()
number()   .min(x) .max(x) .positive() .nonNegative() .coerce()   # int or float
boolean()  .coerce()
literal(v)                          # one exact value: a string, number or bool

# composites
obj({ "k": str(), … })              # add strict = true to reject unknown keys
arr(str())  .min(n) .max(n) .nonEmpty()
record(str())                       # object with arbitrary keys, all values str()
tup([str(), integer()])             # fixed-length array, one schema per position
                                    # add rest = schema for a variadic tail
union(a, b, …)                      # matches if any variant does

# on any schema
.optional()                         # the key may be missing
.nullable()                         # the value may be null (kept in the output)
.nullish()                          # missing or null
.default(value)                     # fill in when missing or null
.catch(value)                       # fall back to this value if validation fails
.refine(proc(n: JsonNode): bool … , "message")
.transform(proc(n: JsonNode): JsonNode … )   # reshape after it validates

# deriving object schemas (returns a new schema; the original is untouched)
.partial()                          # every field optional
.pick(["id", "name"])  .omit(["password"])
.extend({ "age": integer() })       merge(schemaA, schemaB)

# running it
schema.safeParse(node | text)       # never raises; returns ParseResult
schema.parse(node | text)           # returns the cleaned value, or raises BouncerError

# from a Nim type
schemaFor(MyType)                   # derive a schema from the type's shape
fromJson(MyType, node | text)       # validate the shape, return a typed MyType
```

## [Example 4](https://nimble.eu.org/examples/?example=bouncer-7d16c9645961b2c8)

```nim
let user = obj({
  "id":       integer(),
  "name":     str().min(1),
  "password": str().min(8)
})

let public = user.omit(["password"])   # what you send back to clients
let update = user.partial()            # a PATCH body: every field optional
let signup = user.pick(["name", "password"])
```

## [Example 5](https://nimble.eu.org/examples/?example=bouncer-305e0db6fa4518ac)

```nim
let id = union(integer(), str().uuid())   # a numeric id or a UUID string
```

## [Example 6](https://nimble.eu.org/examples/?example=bouncer-bed4bfb3a36ad1e6)

```nim
let event = union(
  obj({ "kind": literal("click"), "x": integer(), "y": integer() }),
  obj({ "kind": literal("key"),   "code": str() })
)
```

## [Example 7](https://nimble.eu.org/examples/?example=bouncer-fea3d8f3117ebec9)

```nim
type
  Address = object
    city: string
    zip:  int
  User = object
    name:     string
    age:      int
    address:  Address
    nickname: Option[string]   # optional

let u = fromJson(User, body)   # a typed User, or BouncerError with .issues

let s = schemaFor(User)        # just the schema — compose rules onto it
let adult = s.extend({ "age": integer().min(18) })
```
