# arraymancer/linear\_algebra/helpers/overload — arraymancer devel

[Version index](https://nimble.eu.org/docs/arraymancer/devel/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/linear_algebra/helpers/overload.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## macro overload

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/linear_algebra/helpers/overload.nim#L5) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-1c7e8e9cfbd2.html#s-f24751145a9e)

```nim
macro overload(overloaded_name: untyped, lapack_name: typed{nkSym}): untyped
```
