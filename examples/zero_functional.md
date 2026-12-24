# zero\_functional examples

[zero\_functional](https://nimble.eu.org/pkg/zero_functional.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/zero-functional/zero-functional/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=zero_functional-fea6fa4e9642e14d)

```nim
var n = zip(a, b) -->
            map(f(it[0], it[1])).
            filter(it mod 4 > 1).
            map(it * 2).
            all(it > 4)
```

## [Example 2](https://nimble.eu.org/examples/?example=zero_functional-516e8fce3e29e245)

```nim
(proc (): auto =
  var minHigh134598 = min([high(a), high(b)])
  var empty = true
  for z in low(a) .. minHigh134598:
    var it0 = (a[z], b[z])
    var it1 = f(it0[0], it0[1])
    if it1 mod 4 > 1:
      var it2 = it1
      var it3 = it2 * 2
      result = true
      if not(it3 > 4):
        return false)()
```

## [Example 3](https://nimble.eu.org/examples/?example=zero_functional-07b474c8f6d8903a)

```nim
import sequtils

var n = zip(a, b).
            mapIt(f(it[0], it[1])).
            filterIt(it mod 4 > 1).
            mapIt(it * 2).
            allIt(it > 4)
```

## [Example 4](https://nimble.eu.org/examples/?example=zero_functional-7a1041faee48e50f)

```nim
var m = min(a.len, b.len)
var result0: seq[(int, int)]
newSeq(result0, m)
for i in 0 .. <m:
  result0[i] = (m[i], m[i])
var result1: seq[int]
let t0 = result0
var i0 = 0
result1 = newSeq[int](result0.len)
for it in t0:
  result1[i0] = f(it[0], it[1])
  i0 += 1
var result2 = newSeq[int]()
for it in items(result1):
  if it mod 4 > 1:
    result.add(it)
var result3: seq[int]
let t1 = result1
var i1 = 0
result3 = newSeq[int](result2.len)
for it in t1:
  result3[i1] = it * 2
result = true
for it in items(result3):
  if not (it > 4):
    return false
```

## [Example 5](https://nimble.eu.org/examples/?example=zero_functional-ed81823951a3555e)

```nim
type
  FiniteIndexable[T] = concept a
    a.low is int
    a.high is int
    a[int] is T
```

## [Example 6](https://nimble.eu.org/examples/?example=zero_functional-e2e6caedcabe967a)

```nim
proc zfInit(a: MyType): MyType =
  MyType(...)
  # the `a` is not actually used but is needed for overloading.
```

## [Example 7](https://nimble.eu.org/examples/?example=zero_functional-a1968c9194382f63)

```nim
sequence --> map(..) --> all(..)
```

## [Example 8](https://nimble.eu.org/examples/?example=zero_functional-4e5efcf3be7fcf53)

```nim
zip(a, b, c) --> map(..).
                 all(..)
```

## [Example 9](https://nimble.eu.org/examples/?example=zero_functional-0060f1b9bf7fd4bb)

```nim
let res = sequence.zfun:
  map:
    f1(it)
    f2(it)
  all(...)
```

## [Example 10](https://nimble.eu.org/examples/?example=zero_functional-bb626467d0955fce)

```nim
connect(collection, map(..), all(..))
```

## [Example 11](https://nimble.eu.org/examples/?example=zero_functional-7f284d36e351151e)

```nim
collection --> map(op)
```

## [Example 12](https://nimble.eu.org/examples/?example=zero_functional-a236b72f03424ece)

```nim
let x = [1,2,3] --> map(it * 2)
check(x == [2,4,6])
```

## [Example 13](https://nimble.eu.org/examples/?example=zero_functional-009f602fa3660845)

```nim
let idx = rows --> map(row = it) --> index(row > someValue)
let posCoords = coords --> map((x,y) = it) --> filter(x > 0 and y > 0)
```

## [Example 14](https://nimble.eu.org/examples/?example=zero_functional-ceaf85c0cd44fd2d)

```nim
# a iterates on x
check(x --> (a) --> exists(y --> exists(a == it)))
# this is equivalent to
check(x --> map(a = it) --> exists(y --> exists(a == it)))
```

## [Example 15](https://nimble.eu.org/examples/?example=zero_functional-542eb122dc45b184)

```nim
let b = x.zfun(a):
  exists:
    z.zfun(b):
      exists(a == b)
check(not b)
```

## [Example 16](https://nimble.eu.org/examples/?example=zero_functional-6144229309330f07)

```nim
sequence --> filter(cond)
```

## [Example 17](https://nimble.eu.org/examples/?example=zero_functional-ae0e1bbe3d302a01)

```nim
let x = @[-1,2,-3] --> filter(it > 0)
check(x == @[2])
```

## [Example 18](https://nimble.eu.org/examples/?example=zero_functional-c165b18e3eadce87)

```nim
zip(a,b,c) <=>
a --> zip(b,c) <~>
let minHigh = min([a.high(), b.high(), c.high()])
a --> filter(idx <= minHigh) --> map(a[idx], b[idx], c[idx])
```

## [Example 19](https://nimble.eu.org/examples/?example=zero_functional-d56b7b2d077b81d5)

```nim
check([(1, "one"), (2, "two")] --> split() == (@[1,2], @["one","two"])
```

## [Example 20](https://nimble.eu.org/examples/?example=zero_functional-a7194cd403fdacc9)

```nim
sequence --> otherOperations(..) --> exists(cond): bool
```

## [Example 21](https://nimble.eu.org/examples/?example=zero_functional-ecb54021f36e9482)

```nim
sequence --> otherOperations(..) --> all(cond): bool
```

## [Example 22](https://nimble.eu.org/examples/?example=zero_functional-865e45bc1672c469)

```nim
sequence --> otherOperations(..) --> index(cond): int
```

## [Example 23](https://nimble.eu.org/examples/?example=zero_functional-842b3cc2cada052b)

```nim
var n = zip(a, b, c) -->
            indexedMap(f(it[0], it[1])).
            filter(it.idx < 10 and it.elem mod 4 > 1).
            map(it.elem * 2).
            all(it > 4)
```

## [Example 24](https://nimble.eu.org/examples/?example=zero_functional-947712f22354c1a5)

```nim
0..10 --> filter(it mod 2 == 0).enumerate().map(it.idx) == @[0, 1, 2, 3, 4, 5]
# enumerate vs indexedMap
(1..7 --> filter(it mod 2 == 0) --> enumerate())    == @[(0, 2), (1, 4), (2, 6)])
(1..7 --> filter(it mod 2 == 0) --> indexedMap(it)) == @[(1, 2), (3, 4), (5, 6)])
```

## [Example 25](https://nimble.eu.org/examples/?example=zero_functional-2338f9e99ca01883)

```nim
var n = zip(a, b) --> map(it[0] + it[1]) --> fold(0, a + it)
```

## [Example 26](https://nimble.eu.org/examples/?example=zero_functional-8d608677f60a2445)

```nim
var n = a --> reduce(it.accu + it.elem)
```

## [Example 27](https://nimble.eu.org/examples/?example=zero_functional-99ef815f6c0e28ca)

```nim
check(@[11,2,0,-2,1,3,-1] --> indexedMin() == (3,-2))
check(@[11,2,0,-2,1,3,-1] --> indexedMax() == (0,11))
```

## [Example 28](https://nimble.eu.org/examples/?example=zero_functional-25460645b41af45c)

```nim
@[1,2,3] -->
    foreach(echo($it))

var a = @[1,2,3]
a --> foreach(it = it * 2)
check (a == @[2,4,6]
```

## [Example 29](https://nimble.eu.org/examples/?example=zero_functional-6a7e5df8fbc90316)

```nim
check((1..10) --> sub(2,5) --> to(list) == @[2,3,4,5])
```

## [Example 30](https://nimble.eu.org/examples/?example=zero_functional-770aceb6661ca53d)

```nim
# in filter `idx` counts the iterated items
check(@[-1,2,-3,4,-5,6,-7,8] --> filter(it > 0) --> filter(idx >= 3) == @[4,6,8])
# sub increments its own index when `it > 0`
check(@[-1,2,-3,4,-5,6,-7,8] --> filter(it > 0) --> sub(3) == @[8])
```

## [Example 31](https://nimble.eu.org/examples/?example=zero_functional-a84adab23f4b94c5)

```nim
check(@[-1,2,-3,4,-5] --> dropWhile(it < 0) --> sum() == -2)
check(@[-1,2,-3,4,-5] --> filter(it >= 0)   --> sum() == 6)
```

## [Example 32](https://nimble.eu.org/examples/?example=zero_functional-fd24f3bc228ae364)

```nim
check(@[@[1,2],@[3],@[4,5,6]] --> flatten() == @[1,2,3,4,5,6])
```

## [Example 33](https://nimble.eu.org/examples/?example=zero_functional-43db73e02c4a33be)

```nim
check(@[@[1,2],@[3],@[4,5,6]] --> indexedFlatten()            == @[(0,1),(1,2),(0,3),(0,4),(1,5),(2,6)])
check(@[@[1,2],@[3],@[4,5,6]] --> flatten() --> map((idx,it)) == @[(0,1),(1,2),(2,3),(3,4),(4,5),(5,6)])
```

## [Example 34](https://nimble.eu.org/examples/?example=zero_functional-e2730e4bd5480d86)

```nim
# combine collection with itself results in unordered combinations - only different elements are combined
check(@[1,2,3] --> combinations() == @[[1,2],[1,3],[2,3])
# combine collection with the same collection again as a parameter results in comparing all elements in 
# all possible ordered combinations
check(@[1,2,3] --> combinations(@[1,2,3]) == @[[1,1],[1,2],[1,3],[2,1],[2,2],[2,3],[3,1],[3,2],[3,3]])

# combine all elements of first collection with elements of the second collections
check(@[1,2,3] --> combinations(@[4,5]) == @[[1,4],[1,5],[2,4],[2,5],[3,4],[3,5]])
```

## [Example 35](https://nimble.eu.org/examples/?example=zero_functional-eb40410dbfdffa02)

```nim
# find the indices of the elements in the collection, where the diff to the other element is 1
check(@[11,2,7,3,4] --> indexedCombinations() --> filter(abs(it.elem[1]-it.elem[0]) == 1) --> map(it.idx) == @[[1,3],[3,4]])
#          ^   ^ ^
```

## [Example 36](https://nimble.eu.org/examples/?example=zero_functional-4c3000428f5a0db3)

```nim
check(concat([1,2],[3,4]) --> to(seq) == @[1,2,3,4])
```

## [Example 37](https://nimble.eu.org/examples/?example=zero_functional-aa8a6525280147c7)

```nim
zf_concat(con, @[1], (2,3,4))
check(con() --> to(seq) == @[1,2,3,4])
```

## [Example 38](https://nimble.eu.org/examples/?example=zero_functional-b701eab2499c2405)

```nim
# taking the last character of the strings as key
let m = @[(1,"one"),(2,"two"),(3,"three")] --> group(it[1][^1])
check(m['e'] == @[(1, "one"), (3, "three")])
check(m['o'] == @[(2, "two")])
```

## [Example 39](https://nimble.eu.org/examples/?example=zero_functional-9f3124cddc6eb408)

```nim
proc isEven(i: int): bool = (i and 1) == 0
  let a = @[1,2,3,4,5,6]
let p = a --> partition(it.isEven())
check(p.yes == @[2,4,6])
check(p.no == @[1,3,5])
```

## [Example 40](https://nimble.eu.org/examples/?example=zero_functional-6203553699ae02de)

```nim
check([1,2,3]) --> to(seq) == @[1,2,3])
var l = @[1,2,3] --> map($it) --> to(list)
let l2: DoublyLinkedList[string] = l
echo(l2)
```

## [Example 41](https://nimble.eu.org/examples/?example=zero_functional-15b807058e506384)

```nim
# doing a complex conversion from `seq[seq[uint8]]` to `seq[seq[int]]`
check(@[@[1u8, 2u8], @[3u8]] --> map(it --> to(seq[int],true)) --> to(seq[seq[int]]) == @[@[1,2], @[3]])
```

## [Example 42](https://nimble.eu.org/examples/?example=zero_functional-22b0e7526b0264b9)

```nim
import zero_functional
import strutils
# filter all lines containing the word hint in the iterator
lines("nim.cfg") --> filter("hint" in it.string) --> createIter(errorLines)
errorLines() --> foreach(echo it)
```

## [Example 43](https://nimble.eu.org/examples/?example=zero_functional-847245bb1731d89e)

```nim
import macros # do not forget to import macros when extending zero_functional 

proc inlineFoo*(ext: ExtNimNode) {.compileTime.} =
  # do some parameter checks
  if ext.node.len > SOME_MAX:
    zfFail("too many arguments in \'$1\', got $2 but expected only $3" %
        [ext.node.repr, $(ext.node.len - 1), $SOME_MAX])
  # do some stuff
  # ...
  # the actual 'loop' section code
  ext.node = quote:
    # do something

# ....
# after the function declarations register the extensions during compile time for use with zero_functional
static:
  zfCreateExtension()
  
# use foo after the registration
```

## [Example 44](https://nimble.eu.org/examples/?example=zero_functional-8dee68e0cf9a967b)

```nim
import macros # do not forget to import macros when extending zero_functional

zfInline filterNot(condition: bool):
  loop:
    if not condition:
      yield it   

# ....
# after the function declarations register the extensions during compile time for use with zero_functional
static:
  zfCreateExtension()
  
# use foo after the registration
```

## [Example 45](https://nimble.eu.org/examples/?example=zero_functional-dffd075999802765)

```nim
zfInline map(f):
  loop:
    let it = f # create the next iterator in the loop setting it to the given parameter of the map function
```

## [Example 46](https://nimble.eu.org/examples/?example=zero_functional-4cd0c5cf8ed9f436)

```nim
proc inlineMap*(ext: ExtNimNode) {.compileTime.} =
  # do some parameter checks
  if ext.node.len - 1 > 1:
    zfFail("too many arguments in \'$1\', got $2 but expected only $3" %
        [ext.node.repr, $(ext.node.len - 1), $1])
  let f = 
    if ext.node.len > 1:
      adapt(ext, 1) # replace all occurences if internal iterator "it" with __it__0, __it__1, etc.
    else: # assert that the argument 'f' is supplied
      zfFail("missing argument \'$1\' for \'$2\'" % ["f", "map"])
      newIntLitNode(0)
  let nextIdent = ext.nextItNode() # create the next iterator
  # the actual 'loop' section
  ext.node = quote:
    let `nextIdent` = `f` # here the `it` is replaced by the next iterator
```

## [Example 47](https://nimble.eu.org/examples/?example=zero_functional-7e39690ba95aeb41)

```nim
zfInline index(cond: bool):
  init:
    result = -1 # index not found
  loop:
    if cond:
      return idx
```

## [Example 48](https://nimble.eu.org/examples/?example=zero_functional-56eeea973976f8fe)

```nim
# Register above extensions during compile time
static:
  zfCreateExtension()
```

## [Example 49](https://nimble.eu.org/examples/?example=zero_functional-8b53091563f96903)

```nim
zfInline count():
  init:
    result = 0
  loop:
    result += 1 # add one in each loop
```

## [Example 50](https://nimble.eu.org/examples/?example=zero_functional-e75b0f74644ef81e)

```nim
zfInline filter(cond: bool):
  loop:
    if cond:
      yield it # add the current iterator to the resulting collection
```

## [Example 51](https://nimble.eu.org/examples/?example=zero_functional-a00e770572bd9979)

```nim
proc inlineFoo*(ext: ExtNimNode) {.compileTime.} =
  if ext.isListType():
    # provide list implementation
    zfInlineCall foo(param):
      ... 
  else:
    # provide plain implementation (e.g. using [])
    zfInlineCall reduce(op):
      ...
```

## [Example 52](https://nimble.eu.org/examples/?example=zero_functional-46595ba93c13f159)

```nim
zfInline removeDoubles():
# remove double elements. 
  pre:
    # initialize variables in `ext` that are used below
    let listRef = ext.listRef
  delegate:
    # this actually only works only on the original list / iterator
    indexedCombinations(listRef) # combine with itself - all elements
    # this is the tricky one: remove later elements that already are in the list
    # this actually translates in the inner for loop of combinations as:
    # if idx[0] > idx[1] and it[0] == it[1]: break
    takeWhile(not(it.elem[0] == it.elem[1] and it.idx[0] > it.idx[1])) 
    # go back to the original elements
    filter(it.idx[0] == it.idx[1]) 
    map(it.elem[0])
```

## [Example 53](https://nimble.eu.org/examples/?example=zero_functional-574eda8904f2ccd1)

```nim
let a = [1,2,3]
a -->> foreach(echo(it))
```

## [Example 54](https://nimble.eu.org/examples/?example=zero_functional-b6fc0592abdab90a)

```nim
block:
  for it0 in a:
    echo(it0)
```
