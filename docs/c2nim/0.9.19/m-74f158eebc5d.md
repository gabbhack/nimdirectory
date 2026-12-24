# testsuite/results/rcl\_allocator — c2nim 0.9.19

[Version index](https://nimble.eu.org/docs/c2nim/0.9.19/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/rcl_allocator.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type rcutils\_allocator\_t

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/rcl_allocator.nim#L2) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-74f158eebc5d.html#s-cfe47c738658)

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

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/rcl_allocator.nim#L30) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-74f158eebc5d.html#s-d7af3bbe3cc8)

```nim
proc rcutils_get_zero_initialized_allocator(): rcutils_allocator_t {.
```
