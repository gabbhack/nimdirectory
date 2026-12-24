# testsuite/results/rcl\_allocator — c2nim devel

[Version index](https://nimble.eu.org/docs/c2nim/devel/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/rcl_allocator.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type rcutils\_allocator\_t

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/rcl_allocator.nim#L3) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-74f158eebc5d.html#s-15329d97f132)

```nim
type rcutils_allocator_t {.importc: "rcutils_allocator_t", header: "rcl_allocator.h", bycopy.} = object
```

```text
The default allocator uses malloc(), free(), calloc(), and realloc().
It can be obtained using rcutils_get_default_allocator().

The allocator should be trivially copyable.
Meaning that the struct should continue to work after being assignment
copied into a new struct.
Specifically the object pointed to by the state pointer should remain valid
until all uses of the allocator have been made.
Particular care should be taken when giving an allocator to functions like
rcutils_*_init() where it is stored within another object and used later.
Developers should note that, while the fields of a const-qualified allocator
struct cannot be modified, the state of the allocator can be modified.
```

## proc rcutils\_get\_zero\_initialized\_allocator

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/rcl_allocator.nim#L35) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-74f158eebc5d.html#s-dfe995369e98)

```nim
proc rcutils_get_zero_initialized_allocator(): rcutils_allocator_t {.
```
