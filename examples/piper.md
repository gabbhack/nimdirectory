# piper examples

[piper](https://nimble.eu.org/pkg/piper.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/Dregacore/piper/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=piper-a72b5910525a06d5)

```nim
import piper

proc double(x: int): int = x * 2
proc addOne(x: int): int = x + 1
proc square(x: int): int = x * x

echo 5 :> double >>> addOne >>> square     # 121
```

## [Example 2](https://nimble.eu.org/examples/?example=piper-a637bf41a9f4b134)

```nim
proc trim(s: string): string = s.strip
proc lower(s: string): string = s.toLowerAscii
proc split(s: string): seq[string] = s.splitWhitespace
proc join(s: seq[string]): string = s.join("-")

let result = join(split(lower(trim("  Hello World  "))))
# "hello-world"
```

## [Example 3](https://nimble.eu.org/examples/?example=piper-902e2fe0fd779a35)

```nim
let result = "  Hello World  " :> trim :> lower :> split :> join
# "hello-world"
```

## [Example 4](https://nimble.eu.org/examples/?example=piper-3e80ecac60e01cea)

```nim
let result1 = "  Hello World  " :> trim :> lower :> split :> join
let result2 = "  Foo Bar  "     :> trim :> lower :> split :> join
let result3 = "  Nim Rocks  "   :> trim :> lower :> split :> join
```

## [Example 5](https://nimble.eu.org/examples/?example=piper-ddd80689a5380f22)

```nim
let slugify = trim >>> lower >>> split >>> join

let result1 = "  Hello World  " :> slugify
let result2 = "  Foo Bar  "     :> slugify
let result3 = "  Nim Rocks  "   :> slugify
```

## [Example 6](https://nimble.eu.org/examples/?example=piper-06e9599cdad95d8a)

```nim
echo 5 :> double >>> addOne >>> square     # 121
```

## [Example 7](https://nimble.eu.org/examples/?example=piper-38d7c9288e5a1516)

```nim
import piper

proc double(x: int): int = x * 2
proc addOne(x: int): int = x + 1
proc square(x: int): int = x * x
proc toStr(x: int): string = $x

# ----------------------------------------------------------------
# Pipe a value through functions
# ----------------------------------------------------------------

echo 5 :> double                           # 10
echo 5 :> double :> addOne                 # 11
echo 5 :> double :> addOne :> square       # 121
echo 3 :> double :> addOne :> toStr        # "7"

# ----------------------------------------------------------------
# Compose functions into a reusable pipeline
# ----------------------------------------------------------------

let mathify = double >>> addOne >>> square
echo mathify(5)                            # 121
echo mathify(10)                           # 441
echo mathify(0)                            # 1

# ----------------------------------------------------------------
# Mix the two: no parentheses needed
# ----------------------------------------------------------------

echo 5 :> double >>> addOne >>> square     # 121
```

## [Example 8](https://nimble.eu.org/examples/?example=piper-efc9b12585d31614)

```nim
macro `:>`*(value: typed, stage: untyped): untyped
```

## [Example 9](https://nimble.eu.org/examples/?example=piper-2a579bf3b10284c7)

```nim
5 :> double              # 10    →  double(5)
"hi" :> toUpper          # "HI"  →  toUpper("hi")
```

## [Example 10](https://nimble.eu.org/examples/?example=piper-f7174682ffefff1c)

```nim
5 :> double :> addOne    # 11    →  addOne(double(5))
```

## [Example 11](https://nimble.eu.org/examples/?example=piper-b91769345fb7b9ed)

```nim
5 :> double :> toStr :> strLen   # 2
# 5  →  10  →  "10"  →  2
```

## [Example 12](https://nimble.eu.org/examples/?example=piper-9fa5e8a797632cbb)

```nim
10 :> double               # literal
x :> double                # variable
make() :> double           # function call
(3 + 4) :> double          # arithmetic
```

## [Example 13](https://nimble.eu.org/examples/?example=piper-cc0e8410e436bdf2)

```nim
5 :> double                # named proc
5 :> (proc(x: int): int = x + 100)   # lambda

let n = 100
let addN = proc(x: int): int = x + n

5 :> addN                  # closure that captures `n`
```

## [Example 14](https://nimble.eu.org/examples/?example=piper-adc2dd504af1f7f9)

```nim
macro `>>>`*(lhs: untyped, rhs: untyped): untyped
```

## [Example 15](https://nimble.eu.org/examples/?example=piper-86bb2e973c1667dd)

```nim
let p = double >>> addOne
echo p(5)                  # 11
echo p(10)                 # 21
```

## [Example 16](https://nimble.eu.org/examples/?example=piper-88db167966be1330)

```nim
5 :> f >>> g
```

## [Example 17](https://nimble.eu.org/examples/?example=piper-8966543284b9ac38)

```nim
5 :> (f >>> g)
```

## [Example 18](https://nimble.eu.org/examples/?example=piper-4e6e1a04dccf6dfe)

```nim
var counter = 0

proc tracked(x: int): int =
  inc counter
  x * 2

let p = tracked >>> tracked      # counter == 0
discard p(5)                     # counter == 2
```

## [Example 19](https://nimble.eu.org/examples/?example=piper-351f69a54b88257f)

```nim
let mathify =
  double >>>
  addOne >>>
  square

let firstClass: Fn[int, int] =
  toFn(mathify)

echo firstClass(5)            # 121
```

## [Example 20](https://nimble.eu.org/examples/?example=piper-81a2d63df37c3324)

```nim
let mathify =
  toFn(
    double >>>
    addOne >>>
    square
  )

# Store in a sequence
let pipelines: seq[Fn[int, int]] =
  @[
    toFn(double >>> addOne),
    toFn(double >>> square),
  ]

# Pass to a function
proc applyToAll(
    xs: seq[int],
    f: Fn[int, int]
  ): seq[int] =
  for x in xs:
    result.add(f(x))

echo applyToAll(@[1, 2, 3], mathify)
# @[9, 25, 49]

# Return from a function
proc makeScaler(factor: int): Fn[int, int] =
  result =
    proc(x: int): int =
      x * factor

let triple =
  makeScaler(3)

echo 5 :> triple             # 15

# Compose further
let base =
  toFn(
    double >>>
    addOne
  )

let extended =
  base >>>
  square >>>
  toStr

echo extended(3)             # "49"
```

## [Example 21](https://nimble.eu.org/examples/?example=piper-9230f15abd6a23ac)

```nim
type Fn*[A, B] = proc(a: A): B {.closure.}
```

## [Example 22](https://nimble.eu.org/examples/?example=piper-a03c37967f8b9e0d)

```nim
let mathify: Fn[int, int] =
  toFn(
    double >>>
    addOne >>>
    square
  )

let stringify: Fn[int, string] =
  toFn(
    double >>>
    addOne >>>
    toStr
  )

let slugify: Fn[string, string] =
  toFn(
    trim >>>
    lower >>>
    split >>>
    join
  )
```

## [Example 23](https://nimble.eu.org/examples/?example=piper-47c84fa7338fb87c)

```nim
proc(a: A): B {.closure.}
```

## [Example 24](https://nimble.eu.org/examples/?example=piper-760f9af069ec61ea)

```nim
proc toFn*[A, B](
    value: proc(a: A): B {.nimcall.}
  ): Fn[A, B] {.inline.}

proc toFn*[A, B](
    value: Fn[A, B]
  ): Fn[A, B] {.inline.}
```

## [Example 25](https://nimble.eu.org/examples/?example=piper-42006ffa93cbbe89)

```nim
let doubleFn: Fn[int, int] =
  toFn(double)

echo doubleFn(5)              # 10
```

## [Example 26](https://nimble.eu.org/examples/?example=piper-80f952e225e5e55d)

```nim
let mathify: Fn[int, int] =
  toFn(
    double >>>
    addOne >>>
    square
  )

echo mathify(5)               # 121
```

## [Example 27](https://nimble.eu.org/examples/?example=piper-1f338d4696b2655f)

```nim
let original: Fn[int, int] =
  proc(x: int): int =
    x + 5

let converted =
  toFn(original)

echo converted(10)            # 15
```

## [Example 28](https://nimble.eu.org/examples/?example=piper-0c5c34e8b4bccd19)

```nim
5 :> double >>> addOne >>> square
```

## [Example 29](https://nimble.eu.org/examples/?example=piper-307acbbf24468616)

```nim
5 :> (double >>> addOne >>> square)
```

## [Example 30](https://nimble.eu.org/examples/?example=piper-64374f25bd3d9b55)

```nim
import piper

proc double(x: int): int = x * 2
proc addOne(x: int): int = x + 1
proc square(x: int): int = x * x
proc negate(x: int): int = -x

# Compose first, apply second:
echo 5 :> double >>> addOne >>> square          # 121

# Multiple pipes around composition:
echo 3 :> double >>> addOne :> square           # 49
# 3 → ((3*2)+1) = 7 → square(7) = 49

# Pipe, compose, pipe, compose:
echo 3 :> double >>> addOne :> square >>> negate # -49

# Bound composition, applied twice:
let mathify =
  double >>>
  addOne >>>
  square

echo 5 :> mathify                                # 121
echo 5 :> mathify :> mathify                     # 59049
```

## [Example 31](https://nimble.eu.org/examples/?example=piper-12f7c583d13e82b1)

```nim
import std/strutils
import piper

proc trim(s: string): string = s.strip
proc lower(s: string): string = s.toLowerAscii
proc collapse(s: string): string = s.splitWhitespace.join(" ")

let normalize =
  trim >>>
  lower >>>
  collapse

echo "  Hello   World  " :> normalize
# "hello world"
```

## [Example 32](https://nimble.eu.org/examples/?example=piper-2588edaaf18ee62b)

```nim
import std/strutils
import piper

proc double(x: int): int = x * 2

proc addPrefix(
    prefix: string
  ): proc(s: string): string =
  result =
    proc(s: string): string =
      prefix & s

let format =
  double >>>
  intToStr >>>
  addPrefix("$")

echo 42 :> format                            # "$84"
```

## [Example 33](https://nimble.eu.org/examples/?example=piper-36a3529b97cfb5d6)

```nim
import std/strutils
import piper

proc notEmpty(s: string): string =
  if s.len == 0:
    raise newException(ValueError, "empty")
  s

proc maxLen(n: int): proc(s: string): string =
  result =
    proc(s: string): string =
      if s.len > n:
        raise newException(ValueError, "too long")
      s

proc isNumeric(s: string): string =
  if not s.allCharsInSet({'0'..'9'}):
    raise newException(ValueError, "not numeric")
  s

let validate =
  notEmpty >>>
  maxLen(10) >>>
  isNumeric

try:
  echo "12345" :> validate                   # "12345"
  echo "" :> validate                        # raises
except ValueError as e:
  echo "error: ", e.msg
```

## [Example 34](https://nimble.eu.org/examples/?example=piper-bc68392d1d5f4750)

```nim
import piper

proc double(x: int): int = x * 2
proc addOne(x: int): int = x + 1
proc square(x: int): int = x * x

let mathify =
  double >>>
  addOne >>>
  square

let inputs = @[1, 2, 3, 4, 5]
var results: seq[int] = @[]

for x in inputs:
  results.add(x :> mathify)

echo results
# @[9, 25, 49, 81, 121]
```

## [Example 35](https://nimble.eu.org/examples/?example=piper-c8d938eb877b4e12)

```nim
import piper

proc double(x: int): int = x * 2
proc square(x: int): int = x * x
proc addOne(x: int): int = x + 1

proc applyTwice(
    x: int,
    f: Fn[int, int]
  ): int =
  f(f(x))

echo applyTwice(3, toFn(double))             # 12   (3*2*2)
echo applyTwice(3, toFn(square))             # 81   (3^2^2 = 3^4)
echo applyTwice(
  3,
  toFn(double >>> addOne)
)                                             # 15
# First: 3 → 7
# Second: 7 → 15
```

## [Example 36](https://nimble.eu.org/examples/?example=piper-24fb10185971bd56)

```nim
import piper

proc toStr(x: int): string = $x
proc repeat2(s: string): string = s & s
proc strLen(s: string): int = s.len

# int → string → string → int
echo 42 :> toStr :> repeat2 :> strLen
# 42 → "42" → "4242" → 4
```

## [Example 37](https://nimble.eu.org/examples/?example=piper-603b52d261737a67)

```nim
import piper

proc double(x: int): int = x * 2
proc addOne(x: int): int = x + 1
proc square(x: int): int = x * x
proc negate(x: int): int = -x

# Same pieces, different pipelines:
let a = double >>> addOne                     # 2x + 1
let b = addOne >>> double                     # 2(x + 1)
let c = double >>> square                     # (2x)^2
let d = square >>> double                     # 2(x^2)
let e = double >>> addOne >>> negate          # -(2x + 1)

echo 5 :> a                                   # 11
echo 5 :> b                                   # 12
echo 5 :> c                                   # 100
echo 5 :> d                                   # 50
echo 5 :> e                                   # -11
```

## [Example 38](https://nimble.eu.org/examples/?example=piper-828bef8e5002c813)

```nim
import piper

proc double(x: int): int = x * 2
proc addOne(x: int): int = x + 1

let pipelines: seq[Fn[int, int]] =
  @[
    toFn(double >>> addOne),
    toFn(addOne >>> double),
    toFn(double >>> double),
  ]

for i, p in pipelines:
  echo "pipeline ", i, " on 5: ", (5 :> p)

# pipeline 0 on 5: 11
# pipeline 1 on 5: 12
# pipeline 2 on 5: 20
```

## [Example 39](https://nimble.eu.org/examples/?example=piper-2b6df37b62c23f71)

```nim
let mathify =
  double >>>
  addOne >>>
  square

echo 5 :> mathify
```

## [Example 40](https://nimble.eu.org/examples/?example=piper-e67e9e3e6ce2331d)

```nim
proc double(x: int): int = x * 2
proc addOne(x: int): int = x + 1

let direct =
  double >>>
  addOne
```

## [Example 41](https://nimble.eu.org/examples/?example=piper-0ce055531482796f)

```nim
let n = 10

let addN =
  proc(x: int): int =
    x + n

let pipeline =
  double >>>
  addN
```

## [Example 42](https://nimble.eu.org/examples/?example=piper-0c5c34e8b4bccd19-2)

```nim
5 :> double >>> addOne >>> square
```

## [Example 43](https://nimble.eu.org/examples/?example=piper-25f7b04fe5b4095f)

```nim
square(addOne(double(5)))
```

## [Example 44](https://nimble.eu.org/examples/?example=piper-ccba0ea34c7208e1)

```nim
a >>> b >>> c >>> d
```

## [Example 45](https://nimble.eu.org/examples/?example=piper-1f46579c4a3a6ec5)

```nim
let slugify =
  trim >>>
  lower >>>
  split >>>
  join

for s in inputs:
  echo s :> slugify
```

## [Example 46](https://nimble.eu.org/examples/?example=piper-0323a07766e95755)

```nim
let pipelines: seq[Fn[int, int]] =
  @[
    toFn(double >>> addOne),
    toFn(double >>> square),
    toFn(addOne >>> double),
  ]
```

## [Example 47](https://nimble.eu.org/examples/?example=piper-62a30f2eae1193af)

```nim
proc makeScaler(factor: int): Fn[int, int] =
  proc(x: int): int =
    x * factor

let triple =
  makeScaler(3)

let timesTen =
  makeScaler(10)

echo 5 :> triple                       # 15
echo 5 :> timesTen                     # 50
```

## [Example 48](https://nimble.eu.org/examples/?example=piper-9ad39327b12423ec)

```nim
let parse =
  trim >>>
  lower

let split =
  (s: string) =>
    s.splitWhitespace

let join =
  (xs: seq[string]) =>
    xs.join("-")

let slugify =
  parse >>>
  split >>>
  join
```

## [Example 49](https://nimble.eu.org/examples/?example=piper-1b7b33ed131c5327)

```nim
# All pipes — simplest
echo 5 :> double :> addOne :> square

# Piped into a named composition
echo 5 :> mathify

# Composition inline, piped
echo 5 :> double >>> addOne >>> square
```

## [Example 50](https://nimble.eu.org/examples/?example=piper-5454c3b0059670b9)

```nim
let b = 5
5 :> b         # ERROR: attempting to call routine: 'b'
```

## [Example 51](https://nimble.eu.org/examples/?example=piper-e857ce0111945335)

```nim
let c =
  5 :> double
```

## [Example 52](https://nimble.eu.org/examples/?example=piper-677ccb95c08cc3f2)

```nim
let p =
  double >>>
  addOne

# Nothing has run yet. p is a function.

echo p(5)                          # 11 — now it runs
```

## [Example 53](https://nimble.eu.org/examples/?example=piper-adb06196b7481bd8)

```nim
var c: int
5 :> c         # ERROR: 'c' is not callable
```

## [Example 54](https://nimble.eu.org/examples/?example=piper-7ba9bde35c2b7506)

```nim
var c: int
c =
  5 :> double
```

## [Example 55](https://nimble.eu.org/examples/?example=piper-513643c40f4b252e)

```nim
let pipeline =
  double >>>
  addOne
```

## [Example 56](https://nimble.eu.org/examples/?example=piper-846a9d1bf1ff37a7)

```nim
let pipeline: Fn[int, int] =
  toFn(
    double >>>
    addOne
  )
```

## [Example 57](https://nimble.eu.org/examples/?example=piper-b94ba42a077e3cc8)

```nim
# Elixir/F#/OCaml style:
# 5 |> double |> addOne

# Nim with piper:
5 :> double :> addOne
```

## [Example 58](https://nimble.eu.org/examples/?example=piper-47c84fa7338fb87c-2)

```nim
proc(a: A): B {.closure.}
```

## [Example 59](https://nimble.eu.org/examples/?example=piper-a9ae89d93b460fc3)

```nim
let mathify: Fn[int, int] =
  toFn(
    double >>>
    addOne >>>
    square
  )
```

## [Example 60](https://nimble.eu.org/examples/?example=piper-398fdae22d9f5f34)

```nim
let pipelines: seq[Fn[int, int]] =
  @[
    toFn(double >>> addOne),
    toFn(double >>> square),
  ]
```
