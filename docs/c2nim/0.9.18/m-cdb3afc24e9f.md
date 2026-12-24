# testsuite/results/struct\_anonym — c2nim 0.9.18

[Version index](https://nimble.eu.org/docs/c2nim/0.9.18/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/struct_anonym.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type normal

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/struct_anonym.nim#L2) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cdb3afc24e9f.html#s-6a2e2be63656)

```nim
type normal {.bycopy.} = object
  a*: cint
  b*: cint
```

## type INNER\_C\_UNION\_struct\_anonym\_14

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/struct_anonym.nim#L6) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cdb3afc24e9f.html#s-bc997a904bcb)

```nim
type INNER_C_UNION_struct_anonym_14 {.bycopy, union.} = object
  b*: cint
```

## type INNER\_C\_STRUCT\_struct\_anonym\_13

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/struct_anonym.nim#L9) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cdb3afc24e9f.html#s-0538ede32ef6)

```nim
type INNER_C_STRUCT_struct_anonym_13 {.bycopy.} = object
  a_union_in_the_struct*: INNER_C_UNION_struct_anonym_14
  c*: cint
```

## type INNER\_C\_STRUCT\_struct\_anonym\_24

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/struct_anonym.nim#L13) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cdb3afc24e9f.html#s-1f23d0a95bae)

```nim
type INNER_C_STRUCT_struct_anonym_24 {.bycopy.} = object
  e*: cint
```

## type INNER\_C\_UNION\_struct\_anonym\_21

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/struct_anonym.nim#L16) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cdb3afc24e9f.html#s-a6f3ac6bfebf)

```nim
type INNER_C_UNION_struct_anonym_21 {.bycopy, union.} = object
  d*: cint
  a_struct_in_the_union*: INNER_C_STRUCT_struct_anonym_24
```

## type outerStruct

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/struct_anonym.nim#L20) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cdb3afc24e9f.html#s-5dff05a16050)

```nim
type outerStruct {.bycopy.} = object
  a_nomal_one*: normal
  a*: cint
  ano_struct_anonym_18*: INNER_C_STRUCT_struct_anonym_13
  a_union*: INNER_C_UNION_struct_anonym_21
```
