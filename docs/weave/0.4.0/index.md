# weave 0.4.0 API

Reference: [weave](https://nimble.eu.org/docs/weave/0.4.0/) · source · 457 indexed declarations

Commit: ce8cac849b1c21b92a8b41cf52dc51c8b959a053 · Compiler: unknown · Coverage: 35%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/weave/stealing_fsm.nim(8, 8) Error: cannot open file: synthesis
```

## Declared requirements

```text
nim >= 1.2.0
synthesis
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [experiments/e01\_staccato/lifo\_allocator](https://nimble.eu.org/docs/weave/0.4.0/m-3d3e47ec43d9.md): 2 declarations
- [experiments/e01\_staccato/task\_deque](https://nimble.eu.org/docs/weave/0.4.0/m-0275f532c3d8.md): 5 declarations
- [experiments/e01\_staccato/task\_worker](https://nimble.eu.org/docs/weave/0.4.0/m-6e2c4b3f9ef9.md): 6 declarations
- [experiments/e01\_staccato/threading\_primitives](https://nimble.eu.org/docs/weave/0.4.0/m-a293d6d274d3.md): 1 declarations
- [experiments/e04\_channel\_based\_work\_stealing/affinity](https://nimble.eu.org/docs/weave/0.4.0/m-ac049f494f27.md): 2 declarations
- [experiments/e04\_channel\_based\_work\_stealing/async\_for\_internal](https://nimble.eu.org/docs/weave/0.4.0/m-2fcaf155eba5.md): 2 declarations
- [experiments/e04\_channel\_based\_work\_stealing/async\_internal](https://nimble.eu.org/docs/weave/0.4.0/m-4cfc69735fc2.md): 2 declarations
- [experiments/e04\_channel\_based\_work\_stealing/bit](https://nimble.eu.org/docs/weave/0.4.0/m-4c80aecfcdf6.md): 5 declarations
- [experiments/e04\_channel\_based\_work\_stealing/bounded\_queue](https://nimble.eu.org/docs/weave/0.4.0/m-681641e66a78.md): 7 declarations
- [experiments/e04\_channel\_based\_work\_stealing/bounded\_stack](https://nimble.eu.org/docs/weave/0.4.0/m-8c76307b94c0.md): 5 declarations
- [experiments/e04\_channel\_based\_work\_stealing/channel](https://nimble.eu.org/docs/weave/0.4.0/m-773f8be0c9bd.md): 10 declarations
- [experiments/e04\_channel\_based\_work\_stealing/deque\_list\_tl](https://nimble.eu.org/docs/weave/0.4.0/m-dbb5a898198e.md): 13 declarations
- [experiments/e04\_channel\_based\_work\_stealing/partition](https://nimble.eu.org/docs/weave/0.4.0/m-4e2ed99da5c2.md): 1 declarations
- [experiments/e04\_channel\_based\_work\_stealing/platform](https://nimble.eu.org/docs/weave/0.4.0/m-cd3ff092060a.md): 4 declarations
- [experiments/e04\_channel\_based\_work\_stealing/primitives/c](https://nimble.eu.org/docs/weave/0.4.0/m-f88d23bf8cc6.md): 8 declarations
- [experiments/e04\_channel\_based\_work\_stealing/primitives/coz](https://nimble.eu.org/docs/weave/0.4.0/m-954801bfe486.md): 1 declarations
- [experiments/e04\_channel\_based\_work\_stealing/primitives/pthread\_barrier\_osx](https://nimble.eu.org/docs/weave/0.4.0/m-2bac91ebbc08.md): 6 declarations
- [experiments/e04\_channel\_based\_work\_stealing/primitives/threads](https://nimble.eu.org/docs/weave/0.4.0/m-91bf8298a553.md): 12 declarations
- [experiments/e04\_channel\_based\_work\_stealing/runtime](https://nimble.eu.org/docs/weave/0.4.0/m-d7d66560b730.md): 9 declarations
- [experiments/e04\_channel\_based\_work\_stealing/task](https://nimble.eu.org/docs/weave/0.4.0/m-87c4a10320c8.md): 6 declarations
- [experiments/e04\_channel\_based\_work\_stealing/task\_stack](https://nimble.eu.org/docs/weave/0.4.0/m-7ed9e941c45e.md): 6 declarations
- [experiments/e04\_channel\_based\_work\_stealing/tasking](https://nimble.eu.org/docs/weave/0.4.0/m-7cd26c748fd0.md): 3 declarations
- [experiments/e04\_channel\_based\_work\_stealing/tasking\_internal](https://nimble.eu.org/docs/weave/0.4.0/m-964a87c4b440.md): 22 declarations
- [experiments/e04\_channel\_based\_work\_stealing/tasking\_runtime](https://nimble.eu.org/docs/weave/0.4.0/m-d98415f56b8a.md): 2 declarations
- [experiments/e04\_channel\_based\_work\_stealing/tests/nqueens](https://nimble.eu.org/docs/weave/0.4.0/m-4218a67ea32b.md): 4 declarations
- [experiments/e04\_channel\_based\_work\_stealing/tests/resources](https://nimble.eu.org/docs/weave/0.4.0/m-ed8746ff5164.md): 3 declarations
- [experiments/e04\_channel\_based\_work\_stealing/tests/wtime](https://nimble.eu.org/docs/weave/0.4.0/m-04589e05c592.md): 2 declarations
- [experiments/e04\_channel\_based\_work\_stealing/timer](https://nimble.eu.org/docs/weave/0.4.0/m-f8fc7ec00e42.md): 7 declarations
- [experiments/e04\_channel\_based\_work\_stealing/worker\_tree](https://nimble.eu.org/docs/weave/0.4.0/m-74dcc928e1bf.md): 4 declarations
- [unused/channels/channels\_legacy](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.md): 15 declarations
- [unused/channels/channels\_mpsc\_bounded\_lock](https://nimble.eu.org/docs/weave/0.4.0/m-29c7118553fc.md): 7 declarations
- [unused/channels/channels\_mpsc\_unbounded](https://nimble.eu.org/docs/weave/0.4.0/m-b88dbe0c5937.md): 5 declarations
- [unused/channels/channels\_spsc\_single\_object](https://nimble.eu.org/docs/weave/0.4.0/m-850d88b8384d.md): 6 declarations
- [weave/await\_fsm](https://nimble.eu.org/docs/weave/0.4.0/m-20d5fe1d07c1.md): 1 declarations
- [weave/channels/channels\_mpsc\_unbounded\_batch](https://nimble.eu.org/docs/weave/0.4.0/m-9052b96fc23d.md): 8 declarations
- [weave/channels/channels\_spsc\_single](https://nimble.eu.org/docs/weave/0.4.0/m-202c23f23f9f.md): 5 declarations
- [weave/channels/channels\_spsc\_single\_ptr](https://nimble.eu.org/docs/weave/0.4.0/m-f1285642edce.md): 6 declarations
- [weave/channels/event\_notifiers](https://nimble.eu.org/docs/weave/0.4.0/m-9a4ec15ed324.md): 6 declarations
- [weave/channels/pledges](https://nimble.eu.org/docs/weave/0.4.0/m-c7513c31f5f2.md): 13 declarations
- [weave/config](https://nimble.eu.org/docs/weave/0.4.0/m-e4a4b383e355.md): 22 declarations
- [weave/contexts](https://nimble.eu.org/docs/weave/0.4.0/m-9faa386d085d.md): 23 declarations
- [weave/datatypes/binary\_worker\_trees](https://nimble.eu.org/docs/weave/0.4.0/m-c7e7c6fc13e4.md): 7 declarations
- [weave/datatypes/bounded\_queues](https://nimble.eu.org/docs/weave/0.4.0/m-20809f7e819a.md): 8 declarations
- [weave/datatypes/context\_global](https://nimble.eu.org/docs/weave/0.4.0/m-dc6a8b500a4b.md): 2 declarations
- [weave/datatypes/context\_thread\_local](https://nimble.eu.org/docs/weave/0.4.0/m-8599b4f2675a.md): 5 declarations
- [weave/datatypes/flowvars](https://nimble.eu.org/docs/weave/0.4.0/m-527ae46cea1b.md): 7 declarations
- [weave/datatypes/prell\_deques](https://nimble.eu.org/docs/weave/0.4.0/m-a5afbd210204.md): 11 declarations
- [weave/datatypes/sparsesets](https://nimble.eu.org/docs/weave/0.4.0/m-bc8e0ce6351b.md): 11 declarations
- [weave/datatypes/sync\_types](https://nimble.eu.org/docs/weave/0.4.0/m-c2f6628e28e1.md): 3 declarations
- [weave/instrumentation/contracts](https://nimble.eu.org/docs/weave/0.4.0/m-c62569241fd1.md): 3 declarations
- [weave/instrumentation/loggers](https://nimble.eu.org/docs/weave/0.4.0/m-007e5e6ce2f4.md): 1 declarations
- [weave/instrumentation/sanitizers](https://nimble.eu.org/docs/weave/0.4.0/m-6324e78f8a6a.md): 3 declarations
- [weave/instrumentation/timers](https://nimble.eu.org/docs/weave/0.4.0/m-caa27a493bab.md): 7 declarations
- [weave/loop\_splitting](https://nimble.eu.org/docs/weave/0.4.0/m-54c098440a0a.md): 5 declarations
- [weave/memory/allocs](https://nimble.eu.org/docs/weave/0.4.0/m-19af32d38daa.md): 10 declarations
- [weave/memory/lookaside\_lists](https://nimble.eu.org/docs/weave/0.4.0/m-cf12d4fdc6c4.md): 7 declarations
- [weave/memory/memory\_pools](https://nimble.eu.org/docs/weave/0.4.0/m-5cbc919ae339.md): 8 declarations
- [weave/memory/persistacks](https://nimble.eu.org/docs/weave/0.4.0/m-375fb5da2bb0.md): 8 declarations
- [weave/parallel\_for](https://nimble.eu.org/docs/weave/0.4.0/m-066e2ea5f9f8.md): 2 declarations
- [weave/parallel\_for\_staged](https://nimble.eu.org/docs/weave/0.4.0/m-c3f5421a2020.md): 3 declarations
- [weave/parallel\_macros](https://nimble.eu.org/docs/weave/0.4.0/m-c32d61d14806.md): 9 declarations
- [weave/parallel\_reduce](https://nimble.eu.org/docs/weave/0.4.0/m-53b0f27f941e.md): 1 declarations
- [weave/parallel\_tasks](https://nimble.eu.org/docs/weave/0.4.0/m-fe483cbe08b8.md): 2 declarations
- [weave/primitives/affinity\_posix](https://nimble.eu.org/docs/weave/0.4.0/m-827b706d6048.md): 1 declarations
- [weave/primitives/affinity\_windows](https://nimble.eu.org/docs/weave/0.4.0/m-f20e1c457774.md): 1 declarations
- [weave/primitives/barriers\_macos](https://nimble.eu.org/docs/weave/0.4.0/m-5dbcd8539626.md): 7 declarations
- [weave/primitives/barriers\_windows](https://nimble.eu.org/docs/weave/0.4.0/m-245af03b6c0f.md): 5 declarations
- [weave/primitives/compiler\_optimization\_hints](https://nimble.eu.org/docs/weave/0.4.0/m-cdfaabe40291.md): 3 declarations
- [weave/primitives/futex\_linux](https://nimble.eu.org/docs/weave/0.4.0/m-1bd96f0d1dea.md): 4 declarations
- [weave/primitives/futex\_windows](https://nimble.eu.org/docs/weave/0.4.0/m-0b3e9cda0753.md): 4 declarations
- [weave/random/rng](https://nimble.eu.org/docs/weave/0.4.0/m-ffafb2212169.md): 3 declarations
- [weave/runtime](https://nimble.eu.org/docs/weave/0.4.0/m-58c9cd11775a.md): 5 declarations
- [weave/runtime\_fsm](https://nimble.eu.org/docs/weave/0.4.0/m-62b58be62897.md): 1 declarations
- [weave/scheduler](https://nimble.eu.org/docs/weave/0.4.0/m-b13929fb2fff.md): 6 declarations
- [weave/signals](https://nimble.eu.org/docs/weave/0.4.0/m-5684ed09fab1.md): 2 declarations
- [weave/targets](https://nimble.eu.org/docs/weave/0.4.0/m-1d81b5079074.md): 1 declarations
- [weave/thieves](https://nimble.eu.org/docs/weave/0.4.0/m-2e53ab8feebb.md): 6 declarations
- [weave/victims](https://nimble.eu.org/docs/weave/0.4.0/m-fe85bd277785.md): 6 declarations
- [weave/workers](https://nimble.eu.org/docs/weave/0.4.0/m-b351a60abb69.md): 2 declarations

## API diff

0.4.0 → devel: 106 added, 245 removed, 15 changed. [0.4.0](https://nimble.eu.org/docs/weave/0.4.0/index.md) → [devel](https://nimble.eu.org/docs/weave/devel/index.md)

```diff
- weave/contexts.nim: template myThieves: ChannelMpscUnboundedBatch[StealRequest]
+ weave/contexts.nim: template myThieves: ChannelMpscUnboundedBatch[StealRequest, keepCount = true]
- weave/contexts.nim: template getThievesOf(worker: WorkerID): ChannelMpscUnboundedBatch[StealRequest]
+ weave/contexts.nim: template getThievesOf(worker: WorkerID): ChannelMpscUnboundedBatch[StealRequest, keepCount = true]
- weave/datatypes/context_global.nim: type ComChannels = object
  thefts*: ptr UncheckedArray[ChannelMpscUnboundedBatch[StealRequest]]
  tasks*: ptr UncheckedArray[Persistack[WV_MaxConcurrentStealPerWorker, ChannelSpscSinglePtr[Task]]]
  parking*: ptr UncheckedArray[EventNotifier]
+ weave/datatypes/context_global.nim: type ComChannels = object
  tasksStolen*: ptr UncheckedArray[Persistack[WV_MaxConcurrentStealPerWorker, ChannelSpscSinglePtr[Task]]]
  thefts*: ptr UncheckedArray[ChannelMpscUnboundedBatch[StealRequest, keepCount = true]]
  parking*: ptr UncheckedArray[EventNotifier]
- weave/datatypes/context_global.nim: type GlobalContext = object
  com*: ComChannels
  threadpool*: ptr UncheckedArray[Thread[WorkerID]]
  numWorkers*: int32
  barrier*: SyncBarrier
  mempools*: ptr UncheckedArray[TlPoolAllocator]
+ weave/datatypes/context_global.nim: type GlobalContext = object
  com*: ComChannels
  threadpool*: ptr UncheckedArray[Thread[WorkerID]]
  numWorkers*: int32
  mempools*: ptr UncheckedArray[TlPoolAllocator]
  barrier*: SyncBarrier
  manager*: ManagerContext
  auxiliaryInit*, auxiliaryExit*: proc() {.nimcall, gcsafe.}
- weave/datatypes/context_thread_local.nim: type Worker = object
  ID*: WorkerID
  left*: WorkerID
  right*: WorkerID
  parent*: WorkerID
  workSharingRequests*: BoundedQueue[2, StealRequest]
  deque*: PrellDeque[Task]
  currentTask*: Task
  leftIsWaiting*: bool
  rightIsWaiting*: bool
  isWaiting*: bool
+ weave/datatypes/context_thread_local.nim: type Worker = object
  ID*: WorkerID
  left*: WorkerID
  right*: WorkerID
  parent*: WorkerID
  workSharingRequests*: BoundedQueue[2, StealRequest]
  deque*: PrellDeque[Task]
  currentTask*: Task
  currentScope*: ptr ScopedBarrier
  leftIsWaiting*: bool
  rightIsWaiting*: bool
  isWaiting*: bool
- weave/datatypes/sparsesets.nim: func allocate(s: var SparseSet, capacity: SomeInteger)
+ weave/datatypes/sparsesets.nim: func allocate(s: var SparseSet, capacity: SomeInteger) {.inline.}
- weave/datatypes/sparsesets.nim: func delete(s: var SparseSet)
+ weave/datatypes/sparsesets.nim: func delete(s: var SparseSet) {.inline.}
- weave/datatypes/sparsesets.nim: func randomPick(s: SparseSet, rng: var RngState): int32
+ weave/datatypes/sparsesets.nim: func randomPick(s: SparseSet, rng: var RngState): int32 {.inline.}
- weave/datatypes/sync_types.nim: type Task = ptr object
  fn*: proc (param: pointer) {.nimcall, gcsafe.}
  parent*: Task
  prev*: Task
  next*: Task
  start*: int
  cur*: int
  stop*: int
  stride*: int
  futures*: pointer
  futureSize*: uint8
  hasFuture*: bool
  isLoop*: bool
  isInitialIter*: bool
  victim*: WorkerID
+ weave/datatypes/sync_types.nim: type Task = ptr object
  fn*: proc (param: pointer) {.nimcall, gcsafe.}
  parent*: Task
  prev*: Task
  next*: Task
  start*: int
  cur*: int
  stop*: int
  stride*: int
  scopedBarrier*: ptr ScopedBarrier
  futures*: pointer
  futureSize*: uint8
  hasFuture*: bool
  isLoop*: bool
  isInitialIter*: bool
  victim*: WorkerID
- weave/memory/lookaside_lists.nim: func initialize[T](lal: var LookAsideList[T], freeFn: proc(elem: T) {.nimcall, gcsafe.})
+ weave/memory/lookaside_lists.nim: func initialize[T](lal: var LookAsideList[T], freeFn: proc(elem: T) {.nimcall, gcsafe.}) {.inline.}
- weave/runtime.nim: proc init(_: type Weave)
+ weave/runtime.nim: proc init(_: type Weave, auxiliary: AuxiliaryProc = WV_NoAuxiliary)
- weave/scheduler.nim: proc worker_entry_fn(id: WorkerID) {.gcsafe.}
+ weave/scheduler.nim: proc worker_entry_fn(id: WorkerID)
- weave/signals.nim: proc signalTerminate(_: pointer) {.gcsafe.}
+ weave/signals.nim: proc signalTerminate(_: pointer)
- weave/thieves.nim: proc forget(req: sink StealRequest) {.gcsafe.}
+ weave/thieves.nim: proc forget(req: sink StealRequest)
- weave/victims.nim: proc dispatchElseDecline(req: sink StealRequest) {.gcsafe.}
+ weave/victims.nim: proc dispatchElseDecline(req: sink StealRequest)
- experiments/e01_staccato/lifo_allocator.nim: type LifoAllocator = ptr LifoAllocatorObj
- experiments/e01_staccato/lifo_allocator.nim: proc newLifoAllocator(page_size: int): LifoAllocator
- experiments/e01_staccato/task_deque.nim: type TaskDeque[T] = ptr TaskDequeObj[T]
- experiments/e01_staccato/task_deque.nim: func newTaskDeque( T: typedesc, size: int, allocator: LifoAllocator
- experiments/e01_staccato/task_deque.nim: func put_allocate[T](td: TaskDeque[T]): ptr T {.inline.}
- experiments/e01_staccato/task_deque.nim: proc take[T](td: TaskDeque[T], nstolen: var int): ptr T {.sideeffect.}
- experiments/e01_staccato/task_deque.nim: proc steal[T](td: TaskDeque[T], was_empty: var bool): ptr T {.sideeffect.}
- experiments/e01_staccato/task_worker.nim: type Task[T] = object of RootObj
  execute*: proc(t: T or var T)
- experiments/e01_staccato/task_worker.nim: type Worker[T] = ptr WorkerObj[T]
- experiments/e01_staccato/task_worker.nim: func child[T](task: Task[T]): ptr T
- experiments/e01_staccato/task_worker.nim: func spawn[T](task: Task[T], t: ptr T)
- experiments/e01_staccato/task_worker.nim: proc wait(task: Task)
- experiments/e01_staccato/task_worker.nim: proc newWorker( T: typedesc, id: int, allocator: LifoAllocator, nvictims: int, taskgraph_degree, taskgraph_height: int
- experiments/e01_staccato/threading_primitives.nim: proc thread_yield() {.importc:"pthread_yield", header:"<pthread.h>".}
- experiments/e04_channel_based_work_stealing/affinity.nim: proc set_thread_affinity(t: Pthread, cpu: int32) {.inline.}
- experiments/e04_channel_based_work_stealing/affinity.nim: proc set_thread_affinity(cpu: int32) {.inline.}
- experiments/e04_channel_based_work_stealing/async_for_internal.nim: template forEach(idx: untyped{ident}, body: untyped): untyped
- experiments/e04_channel_based_work_stealing/async_for_internal.nim: macro async_for( s: Slice, funcCall: typed{call}
- experiments/e04_channel_based_work_stealing/async_internal.nim: macro async(funcCall: typed): untyped
- experiments/e04_channel_based_work_stealing/async_internal.nim: proc await[T](fut: Future[T]): T
- experiments/e04_channel_based_work_stealing/bit.nim: template bit(n: SomeInteger): uint32
- experiments/e04_channel_based_work_stealing/bit.nim: template bit_mask_32(n: SomeInteger): uint32
- experiments/e04_channel_based_work_stealing/bit.nim: template zero_rightmost_one_bit(n: uint32): uint32
- experiments/e04_channel_based_work_stealing/bit.nim: func count_one_bits(n: uint32): int32
- experiments/e04_channel_based_work_stealing/bit.nim: func rightmost_one_bit_pos(n: uint32): int32
- experiments/e04_channel_based_work_stealing/bounded_queue.nim: type BoundedQueue[N: static int, T] = object
- experiments/e04_channel_based_work_stealing/bounded_queue.nim: proc bounded_queue_alloc( T: typedesc, capacity: static int
- experiments/e04_channel_based_work_stealing/bounded_queue.nim: func bounded_queue_free[N, T](queue: sink BoundedQueue[N, T]) {.inline.}
- experiments/e04_channel_based_work_stealing/bounded_queue.nim: func bounded_queue_empty(queue: BoundedQueue): bool {.inline.}
- experiments/e04_channel_based_work_stealing/bounded_queue.nim: func bounded_queue_enqueue[N,T](queue: var BoundedQueue[N,T], elem: sink T){.inline.}
- experiments/e04_channel_based_work_stealing/bounded_queue.nim: func bounded_queue_dequeue[N,T](queue: var BoundedQueue[N,T]): owned T {.inline.}
- experiments/e04_channel_based_work_stealing/bounded_queue.nim: func bounded_queue_head[N,T](queue: BoundedQueue[N,T]): lent T {.inline.}
- experiments/e04_channel_based_work_stealing/bounded_stack.nim: type BoundedStack[N: static int, T] = object
  top*: int
- experiments/e04_channel_based_work_stealing/bounded_stack.nim: proc bounded_stack_alloc( T: typedesc, capacity: static int
- experiments/e04_channel_based_work_stealing/bounded_stack.nim: func bounded_stack_free[N, T](stack: sink BoundedStack[N, T]) {.inline.}
- experiments/e04_channel_based_work_stealing/bounded_stack.nim: func bounded_stack_push[N, T](stack: var BoundedStack[N, T], elem: T) {.inline.}
- experiments/e04_channel_based_work_stealing/bounded_stack.nim: func bounded_stack_pop[N, T](stack: var BoundedStack[N, T]): T {.inline.}
- experiments/e04_channel_based_work_stealing/channel.nim: const ChannelCacheSize{.intdefine.} = 100
- experiments/e04_channel_based_work_stealing/channel.nim: type ChannelImplKind = enum
- experiments/e04_channel_based_work_stealing/channel.nim: type Channel[T] = ChannelRaw
- experiments/e04_channel_based_work_stealing/channel.nim: type ChannelRaw = ptr ChannelObj
- experiments/e04_channel_based_work_stealing/channel.nim: proc channel_peek(chan: ChannelRaw): int32
- experiments/e04_channel_based_work_stealing/channel.nim: proc channel_cache_free()
- experiments/e04_channel_based_work_stealing/channel.nim: proc channel_alloc(size, n: int32, impl: ChannelImplKind): ChannelRaw
- experiments/e04_channel_based_work_stealing/channel.nim: proc channel_free(chan: ChannelRaw)
- experiments/e04_channel_based_work_stealing/channel.nim: proc channel_send[T](chan: Channel[T], data: sink T, size: int32): bool {.inline.}
- experiments/e04_channel_based_work_stealing/channel.nim: proc channel_receive[T](chan: Channel[T], data: ptr T, size: int32): bool {.inline.}
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: type DequeListTl = ptr DequeListTlObj
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_empty(dq: DequeListTl): bool {.inline.}
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_num_tasks(dq: DequeListTl): int32 {.inline.}
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_push(dq: DequeListTl, task: sink Task)
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_pop(dq: DequeListTl): Task
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_new(): DequeListTl
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_delete(dq: sink DequeListTl)
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_prepend( dq: sink DequeListTl, head: Task, len: int32
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_task_new(dq: DequeListTl): Task
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_pop_child(dq: DequeListTl, parent: Task): Task
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_task_cache(dq: DequeListTl, task: Task)
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_steal(dq: DequeListTl): Task
- experiments/e04_channel_based_work_stealing/deque_list_tl.nim: func deque_list_tl_steal_half( dq: DequeListTl, stolen: var int32
- experiments/e04_channel_based_work_stealing/partition.nim: template partition_reset(): untyped
- experiments/e04_channel_based_work_stealing/platform.nim: type StealKind {.pure.}= enum
- experiments/e04_channel_based_work_stealing/platform.nim: type SplitKind {.pure.}= enum
- experiments/e04_channel_based_work_stealing/platform.nim: const StealStrategy = parseEnum[StealKind](Steal)
- experiments/e04_channel_based_work_stealing/platform.nim: const SplitStrategy = parseEnum[SplitKind](Split)
- experiments/e04_channel_based_work_stealing/primitives/c.nim: proc printf(formatstr: cstring) {.header: "<stdio.h>", varargs, sideeffect.}
- experiments/e04_channel_based_work_stealing/primitives/c.nim: proc fprintf(file: File, formatstr: cstring) {.header: "<stdio.h>", varargs, sideeffect.}
- experiments/e04_channel_based_work_stealing/primitives/c.nim: func malloc(T: typedesc): ptr T {.inline.}
- experiments/e04_channel_based_work_stealing/primitives/c.nim: func malloc(T: typedesc, len: Natural): ptr UncheckedArray[T] {.inline.}
- experiments/e04_channel_based_work_stealing/primitives/c.nim: func free(p: sink pointer) {.header: "<stdio.h>".}
- experiments/e04_channel_based_work_stealing/primitives/c.nim: template alloca(T: typedesc): ptr T
- experiments/e04_channel_based_work_stealing/primitives/c.nim: template alloca(T: typedesc, len: Natural): ptr UncheckedArray[T]
- experiments/e04_channel_based_work_stealing/primitives/c.nim: proc rand_r(seed: var uint32): int32 {.header: "<stdlib.h>".}
- experiments/e04_channel_based_work_stealing/primitives/coz.nim: proc coz_progress_named(name: cstring) {.importc: "COZ_PROGRESS_NAMED", coz.}
- experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim: type Errno = distinct cint
- experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim: type PthreadAttr = object
- experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim: type PthreadBarrier = object
- experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim: func pthread_barrier_init( barrier: var PthreadBarrier, attr: ptr PthreadAttr, count: range[0'i32..high(int32)]
- experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim: proc pthread_barrier_wait(barrier: var PthreadBarrier): Errno
- experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim: proc pthread_barrier_destroy(barrier: var PthreadBarrier): Errno
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: const CpuSetSize = 1024
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: type Pthread {.importc: "pthread_t", header: "<sys/types.h>".} = distinct culong
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: type CpuSet {.byref, importc: "cpu_set_t", header: "<sched.h>".} = object
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc pthread_create[T]( thread: var Pthread, attr: ptr PthreadAttr, fn: proc (x: ptr T): pointer {.thread, noconv.}, arg: ptr T
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc pthread_join( thread: Pthread, thread_exit_status: ptr pointer
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc pthread_self(): Pthread {.header: "<pthread.h>".}
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc pthread_getaffinity_np( thread: Pthread, cpuset_size: csize, cpuset: var CpuSet
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc pthread_setaffinity_np( thread: Pthread, cpuset_size: csize, cpuset: CpuSet
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc cpu_zero(cpuset: var CpuSet) {.importc: "CPU_ZERO", header: "<sched.h>".}
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc cpu_set(cpu: cint, cpuset: var CpuSet) {.importc: "CPU_SET", header: "<sched.h>".}
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc cpu_count(cpuset: CpuSet): cint {.importc: "CPU_COUNT", header: "<sched.h>".}
- experiments/e04_channel_based_work_stealing/primitives/threads.nim: proc cpu_isset(cpu: cint, cpuset: CpuSet) {.importc: "CPU_ISSET", header: "<sched.h>".}
- experiments/e04_channel_based_work_stealing/runtime.nim: proc RT_init()
- experiments/e04_channel_based_work_stealing/runtime.nim: proc RT_exit()
- experiments/e04_channel_based_work_stealing/runtime.nim: proc task_alloc(): Task
- experiments/e04_channel_based_work_stealing/runtime.nim: proc notify_workers(_: pointer)
- experiments/e04_channel_based_work_stealing/runtime.nim: proc RT_check_for_steal_requests()
- experiments/e04_channel_based_work_stealing/runtime.nim: proc RT_schedule() {.inline.}
- experiments/e04_channel_based_work_stealing/runtime.nim: proc RT_barrier()
- experiments/e04_channel_based_work_stealing/runtime.nim: proc RT_force_future[T](fut: Future[T], data: var T, size: int32)
- experiments/e04_channel_based_work_stealing/runtime.nim: template push(task: sink Task)
- experiments/e04_channel_based_work_stealing/task.nim: const TaskDataSize = 192 - 96
- experiments/e04_channel_based_work_stealing/task.nim: type Task = ptr TaskObj
- experiments/e04_channel_based_work_stealing/task.nim: func task_zero(task: sink Task): Task {.inline.}
- experiments/e04_channel_based_work_stealing/task.nim: func task_new(): Task {.inline.}
- experiments/e04_channel_based_work_stealing/task.nim: func task_delete(task: sink Task) {.inline.}
- experiments/e04_channel_based_work_stealing/task.nim: func task_data(task: Task): ptr array[TaskDataSize, byte] {.inline.}
- experiments/e04_channel_based_work_stealing/task_stack.nim: type TaskStack = ptr TaskStackObj
- experiments/e04_channel_based_work_stealing/task_stack.nim: func task_stack_empty(stack: TaskStack): bool
- experiments/e04_channel_based_work_stealing/task_stack.nim: func task_stack_push(stack: TaskStack, task: sink Task)
- experiments/e04_channel_based_work_stealing/task_stack.nim: func task_stack_pop(stack: TaskStack): Task
- experiments/e04_channel_based_work_stealing/task_stack.nim: func task_stack_new(): TaskStack
- experiments/e04_channel_based_work_stealing/task_stack.nim: func task_stack_delete(stack: sink TaskStack)
- experiments/e04_channel_based_work_stealing/tasking.nim: proc tasking_init()
- experiments/e04_channel_based_work_stealing/tasking.nim: proc tasking_barrier()
- experiments/e04_channel_based_work_stealing/tasking.nim: proc tasking_exit()
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: const MaxWorkers = 256
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var num_workers: int32
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var ID {.threadvar.}: int32
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var num_tasks_exec {.threadvar.}: int
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var tasking_finished {.threadvar.}: bool
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: const MasterID = 0'i32
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: template Master(body: untyped): untyped {.dirty.}
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: template Worker(body: untyped): untyped {.dirty.}
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: proc set_current_task(task: Task) {.inline.}
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: proc get_current_task(): Task {.inline.}
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: proc is_root_task(task: Task): bool {.inline.}
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: proc run_task(task: Task) {.inline.}
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var IDs: ptr UncheckedArray[int32]
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var worker_threads: ptr UncheckedArray[Pthread]
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var global_barrier{.noinit.}: PthreadBarrier
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: proc tasking_internal_barrier(): Errno
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var requests_sent{.threadvar.}, requests_handled*{.threadvar.}: int32
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var requests_declined{.threadvar.}, tasks_sent*{.threadvar.}: int32
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: var tasks_split{.threadvar.}: int32
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: proc tasking_internal_statistics()
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: proc tasking_internal_exit()
- experiments/e04_channel_based_work_stealing/tasking_internal.nim: proc tasking_done(): bool
- experiments/e04_channel_based_work_stealing/tasking_runtime.nim: proc tasking_internal_init()
- experiments/e04_channel_based_work_stealing/tasking_runtime.nim: proc tasking_internal_exit_signal()
- experiments/e04_channel_based_work_stealing/tests/nqueens.nim: template alloca(T: typedesc): ptr T
- experiments/e04_channel_based_work_stealing/tests/nqueens.nim: template alloca(T: typedesc, len: Natural): ptr UncheckedArray[T]
- experiments/e04_channel_based_work_stealing/tests/nqueens.nim: proc wv_alloc(T: typedesc, len: SomeInteger): ptr UncheckedArray[T] {.inline.}
- experiments/e04_channel_based_work_stealing/tests/nqueens.nim: proc wv_free[T: ptr](p: T) {.inline.}
- experiments/e04_channel_based_work_stealing/tests/resources.nim: type Rusage {.importc: "struct rusage", header:"<sys/resource.h>", bycopy.} = object
- experiments/e04_channel_based_work_stealing/tests/resources.nim: type RusageWho {.size: sizeof(cint).} = enum
- experiments/e04_channel_based_work_stealing/tests/resources.nim: proc getrusage(who: RusageWho, usage: var Rusage) {.importc, header: "sys/resource.h".}
- experiments/e04_channel_based_work_stealing/tests/wtime.nim: proc Wtime_usec: float64 {.header: cHeader.}
- experiments/e04_channel_based_work_stealing/tests/wtime.nim: proc Wtime_msec: float64 {.header: cHeader.}
- experiments/e04_channel_based_work_stealing/timer.nim: type Timer = object
  start*, stop*: int64
  elapsed*: int64
  ghz*: float64
- experiments/e04_channel_based_work_stealing/timer.nim: type TimerKind = enum
- experiments/e04_channel_based_work_stealing/timer.nim: template timer_new(timer: var Timer, ghzClock: float64)
- experiments/e04_channel_based_work_stealing/timer.nim: template timer_start(timer: var Timer)
- experiments/e04_channel_based_work_stealing/timer.nim: template timer_end(timer: var Timer)
- experiments/e04_channel_based_work_stealing/timer.nim: func timer_elapsed(timer: Timer, timerKind: TimerKind): float64 {.inline.}
- experiments/e04_channel_based_work_stealing/timer.nim: func timers_elapsed(timers: varargs[Timer], timerKind: TimerKind): float64 {.inline.}
- experiments/e04_channel_based_work_stealing/worker_tree.nim: type WorkerTree = object
  left_child*: int32
  right_child*: int32
  parent*: int32
  left_subtree_is_idle*: bool
  right_subtree_is_idle*: bool
  waiting_for_tasks*: bool
- experiments/e04_channel_based_work_stealing/worker_tree.nim: func left_child(ID, maxID: int32): int32 {.inline.}
- experiments/e04_channel_based_work_stealing/worker_tree.nim: func right_child(ID, maxID: int32): int32 {.inline.}
- experiments/e04_channel_based_work_stealing/worker_tree.nim: proc worker_tree_init(tree: var WorkerTree, ID, maxID: int32) {.inline.}
- unused/channels/channels_legacy.nim: const ChannelCacheSize{.intdefine.} = 100
- unused/channels/channels_legacy.nim: type ChannelImplKind = enum
- unused/channels/channels_legacy.nim: type ChannelLegacy[T] = ChannelRaw
- unused/channels/channels_legacy.nim: type ChannelRaw = ptr ChannelObj
- unused/channels/channels_legacy.nim: proc channel_peek(chan: ChannelRaw): int32
- unused/channels/channels_legacy.nim: proc channel_cache_free()
- unused/channels/channels_legacy.nim: proc channel_alloc(size, n: int32, impl: ChannelImplKind): ChannelRaw
- unused/channels/channels_legacy.nim: proc channel_free(chan: ChannelRaw)
- unused/channels/channels_legacy.nim: proc channel_send[T](chan: ChannelLegacy[T], data: sink T, size: int32): bool {.inline.}
- unused/channels/channels_legacy.nim: proc channel_receive[T](chan: ChannelLegacy[T], data: ptr T, size: int32): bool {.inline.}
- unused/channels/channels_legacy.nim: func trySend[T](c: ChannelLegacy[T], src: sink T): bool {.inline.}
- unused/channels/channels_legacy.nim: func tryRecv[T](c: ChannelLegacy[T], dst: var T): bool {.inline.}
- unused/channels/channels_legacy.nim: func peek[T](c: ChannelLegacy[T]): int32
- unused/channels/channels_legacy.nim: proc initialize[T](c: var ChannelLegacy[T], size: int32)
- unused/channels/channels_legacy.nim: proc delete[T](c: var ChannelLegacy[T])
- unused/channels/channels_mpsc_bounded_lock.nim: type ChannelMpscBounded[T] = object
- unused/channels/channels_mpsc_bounded_lock.nim: proc delete[T](chan: var Channel[T]) {.inline.}
- unused/channels/channels_mpsc_bounded_lock.nim: func clear(chan: var ChannelMpscBounded) {.inline.}
- unused/channels/channels_mpsc_bounded_lock.nim: proc initialize[T](chan: var ChannelMpscBounded[T], capacity: int32) {.inline.}
- unused/channels/channels_mpsc_bounded_lock.nim: func trySend[T](chan: var ChannelMpscBounded[T], src: sink T): bool
- unused/channels/channels_mpsc_bounded_lock.nim: func tryRecv[T](chan: var ChannelMpscBounded[T], dst: var T): bool
- unused/channels/channels_mpsc_bounded_lock.nim: func peek(chan: var ChannelMpscBounded): int32 {.inline.}
- unused/channels/channels_mpsc_unbounded.nim: type ChannelMpscUnboundedBatch[T: Enqueueable] = object
- unused/channels/channels_mpsc_unbounded.nim: proc initialize[T](chan: var ChannelMpscUnboundedBatch[T])
- unused/channels/channels_mpsc_unbounded.nim: proc trySend[T](chan: var ChannelMpscUnboundedBatch[T], src: sink T): bool {.inline.}
- unused/channels/channels_mpsc_unbounded.nim: proc tryRecv[T](chan: var ChannelMpscUnboundedBatch[T], dst: var T): bool
- unused/channels/channels_mpsc_unbounded.nim: func peek(chan: var ChannelMpscUnboundedBatch): int32 {.inline.}
- unused/channels/channels_spsc_single_object.nim: type ChannelSpscSingleObject[T] = object
- unused/channels/channels_spsc_single_object.nim: func initialize[T](chan: var ChannelSpscSingleObject[T]) {.inline.}
- unused/channels/channels_spsc_single_object.nim: func clear(chan: var ChannelSpscSingleObject) {.inline.}
- unused/channels/channels_spsc_single_object.nim: func isEmpty[T](chan: var ChannelSpscSingleObject[T]): bool {.inline.}
- unused/channels/channels_spsc_single_object.nim: func tryRecv[T](chan: var ChannelSpscSingleObject[T], dst: var T): bool {.inline.}
- unused/channels/channels_spsc_single_object.nim: func trySend[T](chan: var ChannelSpscSingleObject[T], src: sink T): bool {.inline.}
- weave/await_fsm.nim: proc sync[T](fv: FlowVar[T]): T {.inline.}
- weave/channels/channels_mpsc_unbounded_batch.nim: macro derefMPSC(T: typedesc): typedesc
- weave/channels/channels_mpsc_unbounded_batch.nim: type ChannelMpscUnboundedBatch[T: Enqueueable] = object
- weave/channels/channels_mpsc_unbounded_batch.nim: proc initialize[T](chan: var ChannelMpscUnboundedBatch[T]) {.inline.}
- weave/channels/channels_mpsc_unbounded_batch.nim: proc trySend[T](chan: var ChannelMpscUnboundedBatch[T], src: sink T): bool {.inline.}
- weave/channels/channels_mpsc_unbounded_batch.nim: proc trySendBatch[T](chan: var ChannelMpscUnboundedBatch[T], first, last: sink T, count: SomeInteger): bool {.inline.}
- weave/channels/channels_mpsc_unbounded_batch.nim: proc tryRecv[T](chan: var ChannelMpscUnboundedBatch[T], dst: var T): bool
- weave/channels/channels_mpsc_unbounded_batch.nim: proc tryRecvBatch[T](chan: var ChannelMpscUnboundedBatch[T], bFirst, bLast: var T): int32
- weave/channels/channels_mpsc_unbounded_batch.nim: func peek(chan: var ChannelMpscUnboundedBatch): int32 {.inline.}
- weave/channels/channels_spsc_single.nim: type ChannelSPSCSingle = object
  itemSize*: uint8
- weave/channels/channels_spsc_single.nim: proc initialize(chan: var ChannelSPSCSingle, itemsize: SomeInteger) {.inline.}
- weave/channels/channels_spsc_single.nim: func isEmpty(chan: var ChannelSPSCSingle): bool {.inline.}
- weave/channels/channels_spsc_single.nim: func tryRecv[T](chan: var ChannelSPSCSingle, dst: var T): bool {.inline.}
- weave/channels/channels_spsc_single.nim: func trySend[T](chan: var ChannelSPSCSingle, src: sink T): bool {.inline.}
- weave/channels/channels_spsc_single_ptr.nim: type ChannelSpscSinglePtr[T: ptr] = object
- weave/channels/channels_spsc_single_ptr.nim: func initialize[T](chan: var ChannelSpscSinglePtr[T]) {.inline.}
- weave/channels/channels_spsc_single_ptr.nim: func clear[T](chan: var ChannelSpscSinglePtr[T]) {.inline.}
- weave/channels/channels_spsc_single_ptr.nim: func tryRecv[T](chan: var ChannelSpscSinglePtr[T], dst: var T): bool {.inline.}
- weave/channels/channels_spsc_single_ptr.nim: func trySend[T](chan: var ChannelSpscSinglePtr[T], src: sink T): bool {.inline.}
- weave/channels/channels_spsc_single_ptr.nim: func isEmpty[T](chan: var ChannelSpscSinglePtr[T]): bool {.inline.}
- weave/channels/event_notifiers.nim: type EventNotifier = object
- weave/channels/event_notifiers.nim: func initialize(en: var EventNotifier)
- weave/channels/event_notifiers.nim: func `=destroy`(en: var EventNotifier)
- weave/channels/event_notifiers.nim: func prepareToPark(en: var EventNotifier) {.inline.}
- weave/channels/event_notifiers.nim: proc park(en: var EventNotifier) {.inline.}
- weave/channels/event_notifiers.nim: proc notify(en: var EventNotifier) {.inline.}
- weave/channels/pledges.nim: type Pledge = object
- weave/channels/pledges.nim: const NoIter = -1
- weave/channels/pledges.nim: proc `=destroy`(pledge: var Pledge)
- weave/channels/pledges.nim: proc `=sink`(dst: var Pledge, src: Pledge) {.inline.}
- weave/channels/pledges.nim: proc `=`(dst: var Pledge, src: Pledge) {.inline.}
- weave/channels/pledges.nim: proc delayedUntil(taskNode: TaskNode, curTask: Task): bool
- weave/channels/pledges.nim: proc delayedUntil(task: Task, pledge: Pledge, pool: var TLPoolAllocator): bool
- weave/channels/pledges.nim: proc delayedUntil(task: Task, pledge: Pledge, index: int32, pool: var TLPoolAllocator): bool
- weave/channels/pledges.nim: proc initialize(pledge: var Pledge, pool: var TLPoolAllocator)
- weave/channels/pledges.nim: proc initialize(pledge: var Pledge, pool: var TLPoolAllocator, start, stop, stride: int32)
- weave/channels/pledges.nim: template fulfillImpl(pledge: Pledge, queue, enqueue: typed)
- weave/channels/pledges.nim: template fulfillIterImpl(pledge: Pledge, index: int32, queue, enqueue: typed)
- weave/channels/pledges.nim: macro delayedUntilMulti(task: Task, pool: var TLPoolAllocator, pledges: varargs[untyped]): untyped
- weave/contexts.nim: var localCtx {.threadvar.}: TLContext
- weave/contexts.nim: const LeaderID: WorkerID = 0
- weave/contexts.nim: template Leader(body: untyped)
- weave/datatypes/context_thread_local.nim: type TLContext = object
  worker*: Worker
  thefts*: Thefts
  taskCache*: LookAsideList[Task]
  stealCache*: Persistack[WV_MaxConcurrentStealPerWorker, deref(StealRequest)]
  runtimeIsQuiescent*: bool
  signaledTerminate*: bool
  counters*: Counters
- weave/parallel_macros.nim: proc extractPledges(body: NimNode): NimNode
- weave/parallel_tasks.nim: macro spawnDelayed(pledges: varargs[typed], fnCall: typed): untyped
- weave/runtime.nim: type Weave = object
- weave/runtime_fsm.nim: proc exit(_: type Weave)
- weave/scheduler.nim: proc init(ctx: var TLContext) {.gcsafe.}
- weave/scheduler.nim: proc nextTask(childTask: static bool): Task {.inline.}
- weave/scheduler.nim: proc declineAll()
- weave/scheduler.nim: proc threadLocalCleanup() {.gcsafe.}
- weave/workers.nim: proc runTask(task: Task) {.inline, gcsafe.}
+ weave/config.nim: const WV_UseLazyFlowvar = defined(WV_LazyFlowvar) and sizeof(pointer) == 8
+ weave/config.nim: template debugExecutor(body: untyped): untyped
+ weave/config.nim: template debugSizeAsserts(body: untyped): untyped
+ weave/contexts.nim: type Weave = object
+ weave/contexts.nim: var workerContext {.threadvar.}: WorkerContext
+ weave/contexts.nim: var jobProviderContext {.threadvar.}: JobProviderContext
+ weave/contexts.nim: var localThreadKind {.threadvar.}: ThreadKind
+ weave/contexts.nim: const RootID: WorkerID = 0
+ weave/contexts.nim: const ManagerID: WorkerID = 0
+ weave/contexts.nim: template managerJobQueue: ChannelMpscUnboundedBatch[Job, keepCount = false]
+ weave/contexts.nim: template mySyncScope: ptr ScopedBarrier
+ weave/contexts.nim: proc newFlowEvent(): FlowEvent
+ weave/contexts.nim: proc newFlowEvent(start, stop, stride: SomeInteger): FlowEvent
+ weave/contexts.nim: proc trigger(event: FlowEvent)
+ weave/contexts.nim: proc trigger(event: FlowEvent, index: SomeInteger)
+ weave/contexts.nim: template Root(body: untyped)
+ weave/contexts.nim: template workerIsManager(): bool
+ weave/contexts.nim: template manager(): ManagerContext
+ weave/contexts.nim: template Manager(body: untyped)
+ weave/contexts.nim: template onWeaveThread(): bool
+ weave/contexts.nim: template onSubmitterThread(): bool
+ weave/cross_thread_com/channels_mpsc_unbounded_batch.nim: type ChannelMpscUnboundedBatch[T: Enqueueable, keepCount: static bool] = object
+ weave/cross_thread_com/channels_mpsc_unbounded_batch.nim: proc initialize[T, keepCount](chan: var ChannelMpscUnboundedBatch[T, keepCount]) {.inline.}
+ weave/cross_thread_com/channels_mpsc_unbounded_batch.nim: proc trySend[T, keepCount](chan: var ChannelMpscUnboundedBatch[T, keepCount], src: sink T): bool {.inline.}
+ weave/cross_thread_com/channels_mpsc_unbounded_batch.nim: proc trySendBatch[T, keepCount](chan: var ChannelMpscUnboundedBatch[T, keepCount], first, last: sink T, count: SomeInteger): bool {.inline.}
+ weave/cross_thread_com/channels_mpsc_unbounded_batch.nim: proc tryRecv[T, keepCount](chan: var ChannelMpscUnboundedBatch[T, keepCount], dst: var T): bool
+ weave/cross_thread_com/channels_mpsc_unbounded_batch.nim: proc tryRecvBatch[T, keepCount](chan: var ChannelMpscUnboundedBatch[T, keepCount], bFirst, bLast: var T): int32
+ weave/cross_thread_com/channels_mpsc_unbounded_batch.nim: func peek(chan: var ChannelMpscUnboundedBatch): int32 {.inline.}
+ weave/cross_thread_com/channels_spsc_single.nim: type ChannelSPSCSingle = object
  itemSize*: uint8
+ weave/cross_thread_com/channels_spsc_single.nim: proc initialize(chan: var ChannelSPSCSingle, itemsize: SomeInteger) {.inline.}
+ weave/cross_thread_com/channels_spsc_single.nim: func isEmpty(chan: var ChannelSPSCSingle): bool {.inline.}
+ weave/cross_thread_com/channels_spsc_single.nim: func tryRecv[T](chan: var ChannelSPSCSingle, dst: var T): bool {.inline.}
+ weave/cross_thread_com/channels_spsc_single.nim: func trySend[T](chan: var ChannelSPSCSingle, src: sink T): bool {.inline.}
+ weave/cross_thread_com/channels_spsc_single_ptr.nim: type ChannelSpscSinglePtr[T: ptr] = object
+ weave/cross_thread_com/channels_spsc_single_ptr.nim: func initialize[T](chan: var ChannelSpscSinglePtr[T]) {.inline.}
+ weave/cross_thread_com/channels_spsc_single_ptr.nim: func clear[T](chan: var ChannelSpscSinglePtr[T]) {.inline.}
+ weave/cross_thread_com/channels_spsc_single_ptr.nim: func tryRecv[T](chan: var ChannelSpscSinglePtr[T], dst: var T): bool {.inline.}
+ weave/cross_thread_com/channels_spsc_single_ptr.nim: func trySend[T](chan: var ChannelSpscSinglePtr[T], src: sink T): bool {.inline.}
+ weave/cross_thread_com/channels_spsc_single_ptr.nim: func isEmpty[T](chan: var ChannelSpscSinglePtr[T]): bool {.inline.}
+ weave/cross_thread_com/event_notifiers.nim: type EventNotifier = object
+ weave/cross_thread_com/event_notifiers.nim: func initialize(en: var EventNotifier) {.inline.}
+ weave/cross_thread_com/event_notifiers.nim: func `=destroy`(en: var EventNotifier) {.inline.}
+ weave/cross_thread_com/event_notifiers.nim: func `=`(dst: var EventNotifier, src: EventNotifier) {.error: "An event notifier cannot be copied".}
+ weave/cross_thread_com/event_notifiers.nim: func `=sink`(dst: var EventNotifier, src: EventNotifier) {.error: "An event notifier cannot be moved".}
+ weave/cross_thread_com/event_notifiers.nim: func prepareToPark(en: var EventNotifier) {.inline.}
+ weave/cross_thread_com/event_notifiers.nim: proc park(en: var EventNotifier) {.inline.}
+ weave/cross_thread_com/event_notifiers.nim: proc notify(en: var EventNotifier) {.inline.}
+ weave/cross_thread_com/flow_events.nim: type FlowEvent = object
+ weave/cross_thread_com/flow_events.nim: const NoIter = -1
+ weave/cross_thread_com/flow_events.nim: proc `=destroy`(event: var FlowEvent)
+ weave/cross_thread_com/flow_events.nim: proc `=sink`(dst: var FlowEvent, src: FlowEvent) {.inline.}
+ weave/cross_thread_com/flow_events.nim: proc `=`(dst: var FlowEvent, src: FlowEvent) {.inline.}
+ weave/cross_thread_com/flow_events.nim: proc initialize(event: var FlowEvent, pool: var TLPoolAllocator)
+ weave/cross_thread_com/flow_events.nim: proc initialize(event: var FlowEvent, pool: var TLPoolAllocator, start, stop, stride: int32)
+ weave/cross_thread_com/flow_events.nim: proc delayedUntil(task: Task, event: FlowEvent, pool: var TLPoolAllocator): bool
+ weave/cross_thread_com/flow_events.nim: proc delayedUntil(task: Task, event: FlowEvent, index: int32, pool: var TLPoolAllocator): bool
+ weave/cross_thread_com/flow_events.nim: template triggerImpl(event: FlowEvent, queue, enqueue: typed)
+ weave/cross_thread_com/flow_events.nim: template triggerIterImpl(event: FlowEvent, index: int32, queue, enqueue: typed)
+ weave/cross_thread_com/flow_events.nim: macro delayedUntilMulti(task: Task, pool: var TLPoolAllocator, events: varargs[untyped]): untyped
+ weave/cross_thread_com/scoped_barriers.nim: type ScopedBarrier = object
+ weave/cross_thread_com/scoped_barriers.nim: proc `=`(dst: var ScopedBarrier, src: ScopedBarrier) {.error: "A scoped barrier cannot be copied.".}
+ weave/cross_thread_com/scoped_barriers.nim: proc `=sink`(dst: var ScopedBarrier, src: ScopedBarrier) {.inline.}
+ weave/cross_thread_com/scoped_barriers.nim: proc `=destroy`(sb: var ScopedBarrier) {.inline.}
+ weave/cross_thread_com/scoped_barriers.nim: proc initialize(scopedBarrier: var ScopedBarrier) {.inline.}
+ weave/cross_thread_com/scoped_barriers.nim: proc registerDescendant(scopedBarrier: ptr ScopedBarrier) {.inline.}
+ weave/cross_thread_com/scoped_barriers.nim: proc unlistDescendant(scopedBarrier: ptr ScopedBarrier) {.inline.}
+ weave/cross_thread_com/scoped_barriers.nim: proc hasDescendantTasks(scopedBarrier: var ScopedBarrier): bool {.inline.}
+ weave/datatypes/context_global.nim: type ManagerContext = object
  jobsIncoming*: ptr ChannelMpscUnboundedBatch[Job, keepCount = false]
  jobNotifier*: ptr EventNotifier
  acceptsJobs*: Atomic[bool]
+ weave/datatypes/context_thread_local.nim: type WorkerContext = object
  worker*: Worker
  thefts*: Thefts
  taskCache*: LookAsideList[Task]
  stealCache*: Persistack[WV_MaxConcurrentStealPerWorker, deref(StealRequest)]
  runtimeIsQuiescent*: bool
  signaledTerminate*: bool
  counters*: Counters
+ weave/datatypes/context_thread_local.nim: type JobProviderContext = object
  mempool*: ptr TLPoolAllocator
+ weave/datatypes/context_thread_local.nim: type ThreadKind = enum
+ weave/datatypes/flowvars.nim: type Pending[T] = object
+ weave/datatypes/flowvars.nim: func isSubmitted[T](p: Pending[T]): bool {.inline.}
+ weave/datatypes/flowvars.nim: template newPending(pool: var TLPoolAllocator, T: typedesc): Pending[T]
+ weave/datatypes/flowvars.nim: func isReady[T](p: Pending[T]): bool {.inline.}
+ weave/datatypes/flowvars.nim: func readyWith[T](p: Pending[T], childResult: T) {.inline.}
+ weave/datatypes/flowvars.nim: proc waitFor[T](p: Pending[T]): T {.inline.}
+ weave/datatypes/prell_deques.nim: func addListFirst[T](dq: var PrellDeque[T], head, tail: sink T, len: int32) {.inline.}
+ weave/datatypes/sync_types.nim: type Job = ptr object
  fn*: proc (param: pointer) {.nimcall, gcsafe.}
  parent*: pointer
  prev*: Task
  next*: Atomic[pointer]
  start*: int
  cur*: int
  stop*: int
  stride*: int
  scopedBarrier*: ptr ScopedBarrier
  futures*: pointer
  futureSize*: uint8
  hasFuture*: bool
  isLoop*: bool
  isInitialIter*: bool
  victim*: WorkerID
+ weave/executor.nim: proc waitUntilReady(_: typedesc[Weave])
+ weave/executor.nim: proc setupSubmitterThread(_: typedesc[Weave])
+ weave/executor.nim: proc teardownSubmitterThread(_: typedesc[Weave])
+ weave/executor.nim: proc processAllandTryPark(_: typedesc[Weave])
+ weave/executor.nim: proc runForever(_: typedesc[Weave])
+ weave/executor.nim: proc runUntil(_: typedesc[Weave], signal: ptr Atomic[bool])
+ weave/executor.nim: proc runInBackground( thr: var Thread[ptr Atomic[bool]], _: typedesc[Weave], signalShutdown: ptr Atomic[bool]
+ weave/executor.nim: proc runInBackground(thr: var Thread[void], _: typedesc[Weave])
+ weave/executor.nim: proc submitJob(job: sink Job)
+ weave/memory/lookaside_lists.nim: func pop0[T](lal: var LookAsideList[T]): T {.inline.}
+ weave/memory/memory_pools.nim: proc borrow0(pool: var TLPoolAllocator, T: typedesc): ptr T {.inline.}
+ weave/parallel_jobs.nim: macro submit(fnCall: typed): untyped
+ weave/parallel_jobs.nim: macro submitOnEvents(events: varargs[typed], fnCall: typed): untyped
+ weave/parallel_jobs.nim: macro submitOnEvent(event: FlowEvent, fnCall: typed): untyped
+ weave/parallel_macros.nim: proc extractEvents(body: NimNode): NimNode
+ weave/parallel_tasks.nim: macro spawnOnEvents(events: varargs[typed], fnCall: typed): untyped
+ weave/parallel_tasks.nim: macro spawnOnEvent(event: FlowEvent, fnCall: typed): untyped
+ weave/runtime.nim: type AuxiliaryProc = proc() {.nimcall, gcsafe.} | proc() {.cdecl, gcsafe.}
+ weave/runtime.nim: proc exit(W: type Weave, auxiliary: AuxiliaryProc = WV_NoAuxiliary)
+ weave/scheduler.nim: proc setupWorker()
+ weave/scheduler.nim: proc teardownWorker()
+ weave/state_machines/dispatch_events.nim: proc nextTask(childTask: static bool): Task {.inline.}
+ weave/state_machines/dispatch_events.nim: proc declineAll()
+ weave/state_machines/dispatch_events.nim: proc dispatchToChildrenAndThieves()
+ weave/state_machines/sync.nim: proc sync[T](fv: FlowVar[T]): T {.inline, gcsafe.}
+ weave/state_machines/sync_scope.nim: template syncScope(body: untyped): untyped
+ weave/workers.nim: proc execute(task: Task) {.inline.}
```
