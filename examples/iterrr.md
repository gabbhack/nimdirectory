# iterrr examples

[iterrr](https://nimble.eu.org/pkg/iterrr.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/hamidb80/iterrr/blob/HEAD/readme.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=iterrr-63120277f245597a)

```nim
"hello".pairs |> 
  filter((i, _) => i  > 1)
  .map((_, ch) => ch)
  .strjoin() ## llo
```

## [Example 2](https://nimble.eu.org/examples/?example=iterrr-3fa5f7f8ca8799b8)

```nim
block:
  template iterrrFn3(_; ch): untyped {.dirty.} =
    ch

  template iterrrFn4(i; _): untyped {.dirty.} =
    i > 1

  var iterrrAcc2 = strjoinInit[typeof(iterrrFn3(
      default(typeof("hello".pairs))[0], default(typeof("hello".pairs))[1]))]()
  block mainLoop:
    for li1 in "hello".pairs:
      if iterrrFn4(li1[0], li1[1]):
        block:
          let li1 = iterrrFn3(li1[0], li1[1])
          if not strjoinUpdate(iterrrAcc2, li1):
            break mainLoop
  strjoinFinalizer(iterrrAcc2)
```

## [Example 3](https://nimble.eu.org/examples/?example=iterrr-6351826b5a182080)

```nim
# predefined reducer
iterable |> entity1(_).entity2(_)...Reducer()

# custom reducer
iterable |> entity1(_).entity2(_)...reduce(loopIdents, accIdent = initial_value, [Finalizer]):
  # update accIdent

# custom code
iterable |> entity1(_).entity2(_)...each(...loopIdents):
  # do with loopIdents
```

## [Example 4](https://nimble.eu.org/examples/?example=iterrr-fdedcf6c61ed9b08)

```nim
let xmax = flatPoints.pairs |> filter(it[0] mod 2 == 0).map(it[1]).max()
# or
let xmax = countup(0, flatPoints.high, 2) |> map(flatPoints[it]).max()
```

## [Example 5](https://nimble.eu.org/examples/?example=iterrr-1aecca2d7c6670d7)

```nim
(1..10) |> map( _ ) # "it" is available inside the "map"
(1..10) |> map(n => _ )
(1..10) |> map((n) => _ )
(1..10) |> map((a1, a2, ...) => _ )
(1..10) |> reduce((a1, a2, ...), acc = 2)
(1..10) |> each(a1, a2)
```

## [Example 6](https://nimble.eu.org/examples/?example=iterrr-c3e7442130c8505c)

```nim
(1..10).items.iterrr:
  map: n => _
  # or map n => _
  ...
(1..10).items.iterrr:
  filter: (n, k) => _
  # or filter (n, k) => _
  ...
```

## [Example 7](https://nimble.eu.org/examples/?example=iterrr-804afb5812202755)

```nim
"hello".pairs |> filter((i, c) => i > 2).map((_, c) => ord c)
```

## [Example 8](https://nimble.eu.org/examples/?example=iterrr-67711a57d6bdbe2c)

```nim
let s = [1, 2, 3]
echo s |> map($it).toseq() # doesn't work
echo s.items |> map($it).toseq() # works fine
echo s.pairs |> map($it).toseq() # works fine
```

## [Example 9](https://nimble.eu.org/examples/?example=iterrr-23029d359f91e3ea)

```nim
ITER |> ...reduce(idents, acc = initial_value, [finalizer]): 
   update acc here 
```

## [Example 10](https://nimble.eu.org/examples/?example=iterrr-798bb4d88adca851)

```nim
let element = (1..10) |> reduce(it, answer = none int, answer.get):
  if your_condition(it):
    answer = some MyNumber
    break mainLoop
```

## [Example 11](https://nimble.eu.org/examples/?example=iterrr-2326cb70833a0811)

```nim
(1..10) |> filter(it in 3..5).each(num):
  echo num
  if num < 7:
    break mainLoop
```

## [Example 12](https://nimble.eu.org/examples/?example=iterrr-8fadcc4519902ebf)

```nim
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]
matrix.items |> flatten().map(-it).cycle(11).group(4).toseq()
```

## [Example 13](https://nimble.eu.org/examples/?example=iterrr-3937e63265c556b6)

```nim
@[
  @[-1, -2, -3, -4], 
  @[-5, -6, -7, -8], 
  @[-9, -1, -2] 
]
```

## [Example 14](https://nimble.eu.org/examples/?example=iterrr-b7700449e822b16d)

```nim
iterable.iterator.iterrr:
  filter(...)
  map(...)
  reducer(...)
  reduce(...)/each(...):
    # code ...
```

## [Example 15](https://nimble.eu.org/examples/?example=iterrr-7372123c1bf9f1dd)

```nim
let points = @[(1, 2), (-3, 4), (12, 3), (-1, -6), (5, -9)]

points.items.iterrr:
  map (x, y) => x # or map((x, y) => x)
  filter it > 0   # or filter(it > 0)
  each n:         # or each(n):
    echo n
```

## [Example 16](https://nimble.eu.org/examples/?example=iterrr-4053273acdbaf9ad)

```nim
matrix.pairs |> map((ia, a) => (
    a.pairs |> map((ib, _) => (ia, ib)).toseq()
  )).toseq()
```

## [Example 17](https://nimble.eu.org/examples/?example=iterrr-131787d9c3440cc0)

```nim
matrix.pairs.iterrr:
  map: (ia, a) => a.pairs.iterrr:
    map: (ib, _) => (ia, ib)
    toseq()
  toseq()
```
