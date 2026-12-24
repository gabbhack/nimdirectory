# weave/cross\_thread\_com/scoped\_barriers — weave 0.4.10

[Version index](https://nimble.eu.org/docs/weave/0.4.10/index.md) · [Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ScopedBarrier

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim#L45) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-5ea8bcc2b085.html#s-65723e64e1c5)

```nim
type ScopedBarrier = object
```

```text
A scoped barrier allows detecting if there are child, grandchild or descendant tasks
still running so that a thread can wait for nested spawns.

ScopedBarriers can be nested and work like a stack.
Only one can be active for a given thread for a given code section.

They can be allocated on the stack given that a scoped barrier can not be exited
before all the descendant tasks exited and so the descendants cannot escape,
i.e. they have a pointer to their scope which is always valid.

This means that in case of nested scopes, only the inner scope needs to track its descendants.
```

## proc =

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim#L62) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-5ea8bcc2b085.html#s-a42b941d7bd7)

```nim
proc `=`(dst: var ScopedBarrier, src: ScopedBarrier) {.error: "A scoped barrier cannot be copied.".}
```

## proc =sink

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim#L64) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-5ea8bcc2b085.html#s-eadabdc97fe6)

```nim
proc `=sink`(dst: var ScopedBarrier, src: ScopedBarrier) {.inline.}
```

## proc =destroy

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim#L69) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-5ea8bcc2b085.html#s-62f76a88da75)

```nim
proc `=destroy`(sb: var ScopedBarrier) {.inline.}
```

## proc initialize

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim#L73) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-5ea8bcc2b085.html#s-5937b66d1742)

```nim
proc initialize(scopedBarrier: var ScopedBarrier) {.inline.}
```

```text
Initialize a scoped barrier
```

## proc registerDescendant

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim#L77) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-5ea8bcc2b085.html#s-c3332427b59d)

```nim
proc registerDescendant(scopedBarrier: ptr ScopedBarrier) {.inline.}
```

```text
Register a descendant task to the scoped barrier
Important: the thread creating the task must register the descendant
before handing them over to the runtime.
This way, if the end of scope is reached and we have 0 descendant it means that
- either no task was created in the scope
- tasks were created, but descendants increment/decrement cannot reach 0 before all descendants actually exited
```

## proc unlistDescendant

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim#L89) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-5ea8bcc2b085.html#s-dedbae1bf228)

```nim
proc unlistDescendant(scopedBarrier: ptr ScopedBarrier) {.inline.}
```

```text
Unlist a descendant task from the scoped barrier.
Important: if that task spawned new tasks, it is fine even if those grandchild tasks
are still running, however they must have been registered to the scoped barrier toa void race conditions.
```

## proc hasDescendantTasks

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/cross_thread_com/scoped_barriers.nim#L99) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-5ea8bcc2b085.html#s-445385d3b877)

```nim
proc hasDescendantTasks(scopedBarrier: var ScopedBarrier): bool {.inline.}
```

```text
Returns true if a scoped barrier has at least a descendant task.
This should only be called from the thread that created the scoped barrier.
```
