# nimony\~nimcrates\~smallvec examples

[nimony\~nimcrates\~smallvec](https://nimble.eu.org/pkg/nimony~nimcrates~smallvec.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/nimcrates/smallvec/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimony~nimcrates~smallvec-023ab71b09951591)

```nim
import std/[syncio, assertions]
import smallvec

# A SmallVec[4, int] stores up to 4 elements inline - nothing is allocated:
var v = initSmallVec[4, int]()
assert v.isEmpty
assert v.len == 0
assert not v.spilled
assert v.capacity == 4

v.push(1)
v.push(2)
v.push(3)
assert v.len == 3
assert v[0] == 1 and v[1] == 2 and v[2] == 3
assert not v.spilled

# pop returns the last element and shrinks the length:
assert v.pop() == 3
assert v.len == 2

# Element access reads and writes, and toSeq copies out a plain seq:
v[0] = 10
assert v.toSeq == @[10, 2]

# Iteration yields the elements in order:
var total = 0
for x in v:
  total += x
assert total == 12

let asSeq = v.toSeq
echo "v = " & $asSeq
echo "basic example OK"
```

## [Example 2](https://nimble.eu.org/examples/?example=nimony~nimcrates~smallvec-1dc3f20ae1754124)

```nim
import std/[syncio, assertions]
import smallvec

# A SmallVec[2, int] holds two elements inline; the third push spills:
var w = initSmallVec[2, int]()
w.push(1)
w.push(2)
assert not w.spilled
w.push(3) # spills to the heap
assert w.spilled
assert w.len == 3
assert w.capacity >= 3
assert w.toSeq == @[1, 2, 3]
w.push(4)
w.push(5)
assert w.toSeq == @[1, 2, 3, 4, 5]

# reserve pre-spills with room to spare, without losing anything:
var rs = initSmallVec[2, string]()
rs.push("a")
rs.push("b")
rs.reserve(10)
assert rs.spilled
assert rs.toSeq == @["a", "b"]

# truncate keeps the first n elements:
w.truncate(2)
assert w.toSeq == @[1, 2]

# clear drops everything and releases the heap block (inline again):
w.clear()
assert w.len == 0 and not w.spilled

# shrinkToFit compacts the heap - or moves back inline when it fits:
var st = initSmallVec[2, int]()
st.extendFromSlice([1, 2, 3, 4, 5])
assert st.spilled
st.truncate(2)
st.shrinkToFit()
assert not st.spilled # moved back inline
assert st.toSeq == @[1, 2]
assert st.capacity == 2
echo "spill example OK"
```

## [Example 3](https://nimble.eu.org/examples/?example=nimony~nimcrates~smallvec-d1f4da5e5a29059d)

```nim
import std/[syncio, assertions]
import smallvec

# extendFromSlice appends a whole array in one call:
var e = initSmallVec[3, int]()
e.extendFromSlice([1, 2, 3])
assert e.toSeq == @[1, 2, 3]
assert not e.spilled
e.extendFromSlice([4, 5])
assert e.spilled
assert e.toSeq == @[1, 2, 3, 4, 5]

# insertFromSlice splices an array in at an index:
var iv = initSmallVec[4, int]()
iv.extendFromSlice([1, 2])
iv.insertFromSlice(0, [7])
assert iv.toSeq == @[7, 1, 2]

# fromSliceCopy builds a vector from any openArray:
let fs = fromSliceCopy[4, string](["x", "y", "z"])
assert fs.toSeq == @["x", "y", "z"]

# Copies are deep: mutations on the copy never alias the original,
# inline or spilled:
var a = initSmallVec[2, string]()
a.push("one")
a.push("two")
a.push("three") # spilled
var b = a
b[0] = "ONE"
assert a[0] == "one" and b[0] == "ONE"
assert b.toSeq == @["ONE", "two", "three"]

# remove shifts the tail (O(n)); swapRemove fills the hole with the
# last element (O(1)):
var r = initSmallVec[2, int]()
r.extendFromSlice([1, 2, 3])
assert r.remove(1) == 2
assert r.toSeq == @[1, 3]
assert r.swapRemove(0) == 1
assert r.toSeq == @[3]
echo "bulk/copy example OK"
```
