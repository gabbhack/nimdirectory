# weave/thieves — weave 0.4.10

[Version index](https://nimble.eu.org/docs/weave/0.4.10/index.md) · [Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/thieves.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc relaySteal

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/thieves.nim#L53) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-2e53ab8feebb.html#s-c6c9a8efb26f)

```nim
proc relaySteal(victimID: WorkerID, req: sink StealRequest) {.inline.}
```

## proc sendShare

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/thieves.nim#L70) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-2e53ab8feebb.html#s-03593042ea13)

```nim
proc sendShare(req: sink StealRequest) {.inline.}
```

```text
Send a work sharing request to parent
```

## proc trySteal

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/thieves.nim#L119) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-2e53ab8feebb.html#s-2afe2b6f0c7a)

```nim
proc trySteal(isOutOfTasks: bool)
```

```text
Try to send a steal request
Every worker can have at most MaxSteal pending steal requests.
A steal request with isOutOfTasks == false indicates that the
requesting worker is still busy working on some tasks.
A steal request with isOutOfTasks == true indicates that
the requesting worker has run out of tasks.
```

## proc forget

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/thieves.nim#L140) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-2e53ab8feebb.html#s-3b53b7fb047f)

```nim
proc forget(req: sink StealRequest)
```

```text
Removes a steal request from circulation
Re-increment the worker quota
```

## proc drop

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/thieves.nim#L151) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-2e53ab8feebb.html#s-9bfa5621a567)

```nim
proc drop(req: sink StealRequest)
```

```text
Removes a steal request from circulation
Worker quota stays as-is for termination detection
```

## proc stealEarly

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/thieves.nim#L169) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-2e53ab8feebb.html#s-164ebd676835)

```nim
proc stealEarly(){.inline.}
```
