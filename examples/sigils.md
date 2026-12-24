# sigils examples

[sigils](https://nimble.eu.org/pkg/sigils.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/elcritch/sigils/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=sigils-1565f244442f53c2)

```nim
import sigils

type
  TypeA = ref object of Agent
    value: int

  TypeB = ref object of Agent
    value: int

# Declare a signal that TypeA emits.
proc valueChanged(self: TypeA, value: int) {.signal.}

# Declare a TypeB slot that receives the new value.
proc updateValue(self: TypeB, value: int) {.slot.} =
  self.value = value
  echo "TypeB received: ", value

# Update TypeA's value and emit the signal.
proc setValue(self: TypeA, value: int) =
  self.value = value
  emit self.valueChanged(value)

let a = TypeA()
let b = TypeB()

# Connect TypeA's signal to TypeB's slot.
connect(a, valueChanged, b, updateValue)

# Updating `a` updates `b` through the connection.
a.setValue(137)

doAssert a.value == 137
doAssert b.value == 137
```

## [Example 2](https://nimble.eu.org/examples/?example=sigils-b5801d155d45985f)

```nim
let c = TypeB()
connect(a, valueChanged, c, TypeB.updateValue)

a.setValue(42)

doAssert b.value == 42
doAssert c.value == 42
```

## [Example 3](https://nimble.eu.org/examples/?example=sigils-ec3855d2af2f6b1d)

```nim
doAssert SignalTypes.valueChanged(TypeA) is (int, )
doAssert SignalTypes.updateValue(TypeB) is (int, )
```

## [Example 4](https://nimble.eu.org/examples/?example=sigils-e1e967ba53ffd8c4)

```nim
import sigils
import sigils/threads

type
  App = ref object of Agent
    received: bool
    value: int
  Counter = ref object of AgentActor
    value: int

proc changeRequested(self: App, value: int) {.signal.}
proc updated(self: Counter, value: int) {.signal.}

proc setValue(self: Counter, value: int) {.slot.} =
  self.value = value
  emit self.updated(value)

proc record(self: App, value: int) {.slot.} =
  self.value = value
  self.received = true

startLocalThreadDefault()
let home = getCurrentSigilThread()
let worker = newSigilThread()
worker.start()

try:
  # This scope releases the proxy before we stop the worker.
  block:
    let app = App()
    var counter = Counter()
    let proxy = counter.moveToThread(worker)

    connectThreaded(app, changeRequested, proxy, setValue)
    connectThreaded(proxy, updated, app, App.record())

    emit app.changeRequested(42)

    # Wait for the reply, running local callbacks as they arrive.
    while not app.received:
      discard home.poll()
    doAssert app.value == 42
finally:
  worker.setRunning(false)
  worker.join()
```

## [Example 5](https://nimble.eu.org/examples/?example=sigils-d0ffcf4059104917)

```nim
import sigils
import siwin

let globals = newSiwinGlobals()
let window = globals.newSoftwareRenderingWindow(title = "Sigils + Siwin")
let sigilThread = installSiwinEventLoopWaker(globals)

while not window.closed:
  globals.waitEvents()
  discard sigilThread.pollAll()
  window.serviceWindow()
```

## [Example 6](https://nimble.eu.org/examples/?example=sigils-d3e0daf447ed8805)

```nim
protocol Calculator:
  ## Declares the calculator operation exposed over IPC.
  method addNumbers(left, right: int): int ## Returns the sum of two integers.

protocol CalculatorService of Calculator:
  ## Implements calculator requests on the server.
  method addNumbers(self: DynamicAgent, left, right: int): int =
    left + right

let calculator = DynamicAgent().withProtocol(CalculatorService)
let router = newIpcRouter()
router.registerSelector("calculator", calculator, addNumbers)
```

## [Example 7](https://nimble.eu.org/examples/?example=sigils-d984bf3faa4eb4c5)

```nim
type
  Counter* = ref object of Agent

test "callback creation":
  var
    a = Counter()
    b = Counter(value: 100)

  let
    clsAgent =
      connectTo(a, valueChanged) do (val: int):
        b.value = val
  
  emit a.valueChanged(42)
  check b.value == 42 # callback modifies base
                      # beware capturing values like this
                      # it causes headaches, but can be handy
  check clsAgent.typeof() is ClosureAgent[(int,)]
```

## [Example 8](https://nimble.eu.org/examples/?example=sigils-e1c92e98ac75fedd)

```nim
type CounterWithDestroy* = ref object of Agent

proc `=destroy`*(x: var typeof(CounterWithDestroy()[])) =
  echo "CounterWithDestroy:destroy: ", x.debugName
  destroyAgent(x)
```

## [Example 9](https://nimble.eu.org/examples/?example=sigils-10736898809ec1cf)

```nim
proc valueChanged*(tp: Counter, val: int) {.signal.}

proc someAction*(self: Counter) {.slot.} =
  echo "action"

connect(a, valueChanged, c, someAction, acceptVoidSlot = true)
emit a.valueChange(42)
```

## [Example 10](https://nimble.eu.org/examples/?example=sigils-900fef5d079ef722)

```nim
import sigils, sigils/threads

type
  Trigger = ref object of AgentActor
  Worker = ref object of AgentActor
    value: int
  Collector = ref object of AgentActor
    a: int
    b: int

proc valueChanged(tp: Trigger, val: int) {.signal.}
proc updated(tp: Worker, final: int) {.signal.}

proc setValue(self: Worker, value: int) {.slot.} =
  self.value = value
  echo "worker:setValue: ", value, " (th: ", getThreadId(), ")"
  emit self.updated(self.value)

proc gotA(self: Collector, final: int) {.slot.} =
  echo "collector: gotA: ", final, " (th: ", getThreadId(), ")"
  self.a = final

proc gotB(self: Collector, final: int) {.slot.} =
  echo "collector: gotB: ", final, " (th: ", getThreadId(), ")"
  self.b = final

let trigger = Trigger()
let collector = Collector()

let threadA = newSigilThread()
let threadB = newSigilThread()
threadA.start()
threadB.start()
startLocalThreadDefault()

var wA = Worker()
var wB = Worker()

let workerA: AgentProxy[Worker] = wA.moveToThread(threadA)
let workerB: AgentProxy[Worker] = wB.moveToThread(threadB)

connectThreaded(trigger, valueChanged, workerA, setValue)
connectThreaded(trigger, valueChanged, workerB, setValue)
connectThreaded(workerA, updated, collector, Collector.gotA())
connectThreaded(workerB, updated, collector, Collector.gotB())

emit trigger.valueChanged(42)

let ct = getCurrentSigilThread()
discard ct.poll() # workerA result
discard ct.poll() # workerB result
doAssert collector.a == 42
doAssert collector.b == 42

setRunning(threadA, false)
setRunning(threadB, false)
threadA.join()
threadB.join()
```

## [Example 11](https://nimble.eu.org/examples/?example=sigils-469bb43710ebb9e9)

```nim
import sigils, sigils/http

let worker = newDownloadThread()
worker.start()
var queue: DownloadQueue = newDownloadQueue(maxActive = 4, maxBody = 8 * 1024 * 1024)
let downloads = queue.moveToThread(worker)

connectThreaded(app, startDownload, downloads, enqueueDownload)
connectThreaded(downloads, downloadHeaders, app, App.onHeaders())
connectThreaded(downloads, downloadData, app, App.onChunk())
connectThreaded(downloads, downloadFinished, app, App.onFinished())
emit app.startDownload(1, "https://example.com/file")
```
