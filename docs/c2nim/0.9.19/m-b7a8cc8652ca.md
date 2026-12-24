# testsuite/results/nestedanonymousstruct — c2nim 0.9.19

[Version index](https://nimble.eu.org/docs/c2nim/0.9.19/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/nestedanonymousstruct.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type INNER\_C\_STRUCT\_nestedanonymousstruct\_3

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/nestedanonymousstruct.nim#L2) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-b7a8cc8652ca.html#s-bc5a6d13e91c)

```nim
type INNER_C_STRUCT_nestedanonymousstruct_3 {.bycopy.} = object
  a*: cint
```

## type INNER\_C\_STRUCT\_nestedanonymousstruct\_2

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/nestedanonymousstruct.nim#L5) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-b7a8cc8652ca.html#s-5d677e44f642)

```nim
type INNER_C_STRUCT_nestedanonymousstruct_2 {.bycopy.} = object
  meow*: INNER_C_STRUCT_nestedanonymousstruct_3
```

## type miauz

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/testsuite/results/nestedanonymousstruct.nim#L8) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-b7a8cc8652ca.html#s-fbbf0f0ab88e)

```nim
type miauz {.bycopy.} = object
  meow2*: INNER_C_STRUCT_nestedanonymousstruct_2
```
