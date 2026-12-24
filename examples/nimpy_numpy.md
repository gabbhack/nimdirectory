# nimpy\_numpy examples

[nimpy\_numpy](https://nimble.eu.org/pkg/nimpy_numpy.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/pietroppeter/nimpy-numpy/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimpy_numpy-227fd4e731749d7d)

```nim
import nimpy, nimpy_numpy

proc vander(x: NumpyArray[float64], n: int = -1): NumpyArray[float64] {.exportpy.} =
  ## Vandermonde matrix, as numpy.vander(x, N)
  let m = x.len
  let n = if n < 0: m else: n
  result = newNumpyArray[float64](m, n)
  for i in 0 ..< m:
    var p = 1.0
    for j in countdown(n - 1, 0):
      result[i, j] = p
      p *= x[i]
```

## [Example 2](https://nimble.eu.org/examples/?example=nimpy_numpy-9a06717ef5b0222b)

```nim
proc fillVander(v: var openArray[float64], x: openArray[float64], n: int, increasing: bool) =
  let (first, step) = if increasing: (0, 1) else: (n - 1, -1)
  for i, xi in x:
    var p = 1.0
    var k = i * n + first
    for j in 0 ..< n:
      v[k] = p
      p *= xi
      k += step

proc vander_fast(x: NumpyArray[float64], n: int = -1, increasing: bool = false): NumpyArray[float64] {.exportpy.} =
  let x = x.asContiguous    # a copy only if x is strided, e.g. x[::2]
  let n = if n < 0: x.len else: n
  result = newNumpyArray[float64](x.len, n)   # new arrays are always C-contiguous
  fillVander(result.toOpenArray, x.toOpenArray, n, increasing)
```
