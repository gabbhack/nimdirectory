# arraymancer/tensor/einsum — arraymancer 0.7.32

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.32/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/einsum.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## macro einsum

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/tensor/einsum.nim#L595) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-d4d3baeb4856.html#s-355d06ae7f37)

```nim
macro einsum(tensors: varargs[typed], stmt: untyped): untyped
```

```text
Performs Einstein summation of the given `tensors` defined by the `stmt`.
See the top of the module for an explanation on Einstein summation.

Let `a`, `b` some 2D tensors (matrices), then the usage to perform
matrix multiplication of the two might look like:
   .. code:: nim
      # implicit Einstein summation
      let c = einsum(a, b):
        a[i,j] * b[j,k]
      # explicit Einstein summation. Note that identifier `d` in statement
      # is arbitrary and need not match what will be assigned to.
      let d = einsum(a, b):
        d[i,k] = a[i,j] * b[j,k] # explicit Einstein summation
```
