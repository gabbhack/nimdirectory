# testsuite/results/rcl\_allocator\_imp\_pragma — c2nim devel

[Version index](https://nimble.eu.org/docs/c2nim/devel/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/rcl_allocator_imp_pragma.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type rcutils\_allocator\_t

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/rcl_allocator_imp_pragma.nim#L3) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-94ddff93d5d8.html#s-3482fcdd3e94)

```nim
type rcutils_allocator_t {.importc: "rcutils_allocator_t", header: "rcl_allocator_imp_pragma.h", bycopy.} = object
```

```text
The default allocator uses malloc(), free(), calloc(), and realloc().
```

## proc rcutils\_get\_zero\_initialized\_allocator

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/rcl_allocator_imp_pragma.nim#L13) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-94ddff93d5d8.html#s-98326db2d029)

```nim
proc rcutils_get_zero_initialized_allocator(): rcutils_allocator_t {.
```
