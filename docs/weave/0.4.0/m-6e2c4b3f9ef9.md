# experiments/e01\_staccato/task\_worker — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e01_staccato/task_worker.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Task

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e01_staccato/task_worker.nim#L18) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-6e2c4b3f9ef9.html#s-3fbdc754f375)

```nim
type Task[T] = object of RootObj
  execute*: proc(t: T or var T)
```

```text
User tasks inherit from this.
Highly-experimental, inheritance from value types
might blow in your face.

Plus user task is recursive:
type ComputePiTask = object of Task[ComputePiTask]
```

## type Worker

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e01_staccato/task_worker.nim#L32) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-6e2c4b3f9ef9.html#s-56ade9058f7e)

```nim
type Worker[T] = ptr WorkerObj[T]
```

## func child

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e01_staccato/task_worker.nim#L56) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-6e2c4b3f9ef9.html#s-212468e8649f)

```nim
func child[T](task: Task[T]): ptr T
```

## func spawn

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e01_staccato/task_worker.nim#L59) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-6e2c4b3f9ef9.html#s-5199d234fb7f)

```nim
func spawn[T](task: Task[T], t: ptr T)
```

## proc wait

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e01_staccato/task_worker.nim#L63) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-6e2c4b3f9ef9.html#s-e4a3093979c5)

```nim
proc wait(task: Task)
```

## proc newWorker

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e01_staccato/task_worker.nim#L69) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-6e2c4b3f9ef9.html#s-0810762c8736)

```nim
proc newWorker( T: typedesc, id: int, allocator: LifoAllocator, nvictims: int, taskgraph_degree, taskgraph_height: int
```
