# arraymancer/laser/private/align\_unroller — arraymancer devel

[Version index](https://nimble.eu.org/docs/arraymancer/devel/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/laser/private/align_unroller.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## func round\_step\_down

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/laser/private/align_unroller.nim#L6) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-ccfacc8b5be1.html#s-201e6ec75bd2)

```nim
func round_step_down(x: Natural, step: static Natural): int {.inline.}
```

```text
Round the input to the previous multiple of "step"
```

## func round\_step\_up

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/laser/private/align_unroller.nim#L14) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-ccfacc8b5be1.html#s-bd34ef33aa8b)

```nim
func round_step_up(x: Natural, step: static Natural): int {.inline.}
```

```text
Round the input to the next multiple of "step"
```
