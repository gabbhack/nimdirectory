# weave/thieves — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/thieves.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc relaySteal

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/thieves.nim#L51) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2e53ab8feebb.html#s-08a7e2a886b5)

```nim
proc relaySteal(victimID: WorkerID, req: sink StealRequest) {.inline.}
```

## proc sendShare

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/thieves.nim#L68) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2e53ab8feebb.html#s-38ed3adb1bd5)

```nim
proc sendShare(req: sink StealRequest) {.inline.}
```

```text
Send a work sharing request to parent
```

## proc trySteal

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/thieves.nim#L117) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2e53ab8feebb.html#s-2c8da4cae8fe)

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

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/thieves.nim#L138) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2e53ab8feebb.html#s-bd850bb6df09)

```nim
proc forget(req: sink StealRequest) {.gcsafe.}
```

```text
Removes a steal request from circulation
Re-increment the worker quota
```

## proc drop

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/thieves.nim#L149) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2e53ab8feebb.html#s-9ba559305692)

```nim
proc drop(req: sink StealRequest)
```

```text
Removes a steal request from circulation
Worker quota stays as-is for termination detection
```

## proc stealEarly

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/thieves.nim#L167) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2e53ab8feebb.html#s-a031c149f914)

```nim
proc stealEarly(){.inline.}
```
