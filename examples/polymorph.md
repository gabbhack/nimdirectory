# polymorph examples

[polymorph](https://nimble.eu.org/pkg/polymorph.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/rlipsc/polymorph/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=polymorph-580292d4d6dd6bd0)

```nim
import polymorph

# Create some component data types.
register defaultCompOpts:
  type
    Pos = object
      x, y: int
    Vel = object
      x, y: int

# Define some logic for when Pos and Vel are together.
makeSystem "move", [Pos, Vel]:
  all:
    pos.x += vel.x
    pos.y += vel.y

# Generate the ECS for use.
makeEcsCommit "runSystems"

# Compose Pos and Vel to trigger "move".
let
  moving = newEntityWith(
    Pos(x: 0, y: 0),
    Vel(x: 1, y: 1)
  )

# Run the "move" system a number of times.
for i in 0 ..< 4:
  runSystems()

# Confirm the updated Pos value.
let pos = moving.fetch Pos
assert pos.x == 4 and pos.y == 4
```

## [Example 2](https://nimble.eu.org/examples/?example=polymorph-22d039fe40c0c03b)

```nim
import polymorph

# Design stage.
register defaultCompOpts:
  type MyComponent = object
makeSystem "mySystem", [MyComponent]: discard

# Seal the design and generate the ECS and system code.
makeEcsCommit "runSystems"

# ECS can now be used.
let e = newEntityWith(MyComponent())
runSystems()
```

## [Example 3](https://nimble.eu.org/examples/?example=polymorph-10294db13fbd5c3c)

```nim
import polymorph

# Create components with the default options.
registerComponents defaultCompOpts:
  type
    A = object

    B = object
      text: string

    C = object
      value: int
```

## [Example 4](https://nimble.eu.org/examples/?example=polymorph-a93ff2a173f74cc2)

```nim
registerComponents defaultCompOpts:
  type
    SubData {.notComponent.} = object
      contents: seq[int]

    Data = object
      value: SubData
```

## [Example 5](https://nimble.eu.org/examples/?example=polymorph-be21eaf808a1824f)

```nim
type
  ExternalType = object

register defaultCompOpts:
  ExternalType
```

## [Example 6](https://nimble.eu.org/examples/?example=polymorph-415792eb8f138cbd)

```nim
import polymorph

registerComponents defaultCompOpts:
  type
    Foo = object
      text: string
      value: int
    Bar = object
      value: float

makeEcs()

# Create an entity with both components.
let
  entity = newEntityWith(
    Foo(text: "Hello!", value: 123),
    Bar(value: 12.34))

# Get instances for the components.
let
  foo = entity.fetch Foo
  bar = entity.fetch Bar

# Act on component fields through instances.
foo.text = "Hello"
foo.value = 17
assert foo.value == 17
bar.value = 5.5

# This is transformed into something like:
storageFoo[foo.int].text = "Hello"
storageFoo[foo.int].value = 17
assert storageFoo[foo.int].value == 17
storageBar[bar.int].value = 5.5
```

## [Example 7](https://nimble.eu.org/examples/?example=polymorph-dcd41ccf2cff72d9)

```nim
  let copyFoo = foo.access
  # Translates to something like this:
  let copyFoo = storageFoo[foo.int]
```

## [Example 8](https://nimble.eu.org/examples/?example=polymorph-5dc4b6297406bce7)

```nim
foo.update Foo(text: "Hey there", value: 18)
```

## [Example 9](https://nimble.eu.org/examples/?example=polymorph-a1c21611480ec6e0)

```nim
let foo = entity.fetch Foo
if not foo.valid:
  echo "Cannot find Foo on this entity"
```

## [Example 10](https://nimble.eu.org/examples/?example=polymorph-3667d556d14f1df5)

```nim
# Parse and generate instance types.
registerComponents defaultCompOpts:
  type
    A = object
      b: BInstance
    B = object
      a: AInstance

# Outputs something like:
type
  AInstance = distinct int
  BInstance = distinct int

  A = object
    b: BInstance
  B = object
    a: AInstance
```

## [Example 11](https://nimble.eu.org/examples/?example=polymorph-64651165db3a3126)

```nim
import polymorph

registerComponents defaultCompOpts:
  type Comp1 = object

makeEcs()

let
  compList = cl(Comp1())

caseComponent compList[0].typeId:
  echo "Component type is ", componentName
```

## [Example 12](https://nimble.eu.org/examples/?example=polymorph-b9399a85d6203963)

```nim
import polymorph

registerComponents defaultCompOpts:
  type
    Comp1 = object
    Comp2 = object

# Define a system.
defineSystem "mySystem1", [Comp1]

# Define a system and pass compile options to it.
defineSystem "mySystem2", [Comp1, Comp2], defaultSysOpts

# Define a system and code body at the same time.
makeSystem "mySystem3", [Comp1, Comp2]:
  echo "Hello from system ", sys.name

# Once the ECS is sealed, new systems can't be defined using these components.
# By default, system types are created and instantiated here.
makeEcs()

# Access the instantiated system.
assert sysMySystem1.count == 0

# Define a code body for a previously defined system.
makeSystemBody "mySystem1":
  echo "Hello from system ", sys.name

# Define a code body for a previously defined system with makeSystem.
# Options are retrieved from the system's defineSystem.
makeSystem "mySystem2", [Comp1, Comp2]:
  echo "Hello from system ", sys.name

# Output systems with bodies defined so far.
commitSystems "runSystems"

runSystems()
```

## [Example 13](https://nimble.eu.org/examples/?example=polymorph-11a614baa09149a5)

```nim
import polymorph, random

registerComponents defaultCompOpts:
  type DemoBlocks = object

makeSystem "allTheBlocks", [DemoBlocks]:
  init:
    echo "Init: first run for ", sys.name
    randomize()

  start:
    echo "Start: system entities: ", sys.count
  
  echo "System running..."

  template entId: string = "entity " & $item.entity.entityId.int
  let srStr = "(rate: " & $sys.streamRate & ")"

  all:
    echo "  All: ", entId

  stream:
    echo "  Stream: ", srStr," ", entId

  let itemCount = 3
  stream itemCount:
    echo "  Stream up to ", itemCount, ": ", entId

  stream multipass 4:
    echo "  Stream multipass 4: ", entId

  stream stochastic 2:
    echo "  Stream stochastic 2: ", entId

  stream stochastic:
    echo "  Stream stochastic ", srStr, ": ", entId

  echo "System completed."

  start:
    sys.streamRate = 1
    echo "Start: set stream rate to ", sys.streamRate

  finish:
    echo "Finish: finished execution for ", sys.name
  
makeEcs()
commitSystems "run"
for i in 0 ..< 3:
  discard newEntityWith(DemoBlocks())
run()
```

## [Example 14](https://nimble.eu.org/examples/?example=polymorph-aecd7d803af48b43)

```nim
makeSystem "displayItem", [Comp1]:
  all:
    echo "Current entity: ", item.entity
    echo "Comp1: ", item.comp1
    assert entity == item.entity
    echo entity.fetch(SomeOtherComponent)
```

## [Example 15](https://nimble.eu.org/examples/?example=polymorph-1cf94d5fa1136a36)

```nim
makeSystem "displayItem2", [Comp1]:
  all:
    echo "Comp1: ", comp1 # Equivalent to item.comp1.
```

## [Example 16](https://nimble.eu.org/examples/?example=polymorph-a45f8b6b8eda1d01)

```nim
makeSystem "displayItem2", [c1: Comp1]:
  all:
    echo "Comp1: ", c1 # Equivalent to item.comp1.
```

## [Example 17](https://nimble.eu.org/examples/?example=polymorph-0d56db2539a230c2)

```nim
template systemUsingComp(userComponent: typedesc) {.dirty.} =
  makeSystem "use" & $userComponent, [uc: userComponent]:
    echo sys.name
    all:
      # 'userComponent' is a type.
      # To access it in the current row we have to know the ident in
      # lower case.
      
      # We could do this:
      echo userComponent.access
      
      # Aliasing makes things more clear:
      echo uc

register defaultCompOpts:
  type
    MyComp1 = object
      data: int
    MyComp2 = object
      data: int

# Create systems for MyComp1 and MyComp2.
systemUsingComp(MyComp1)
systemUsingComp(MyComp2)
```

## [Example 18](https://nimble.eu.org/examples/?example=polymorph-b574874cf8322ca8)

```nim
makeSystem "notB", [A, not B]:
  discard
```

## [Example 19](https://nimble.eu.org/examples/?example=polymorph-26bed2502b00fdb0)

```nim
makeSystem "noComponents":
  echo "Runs within the expect system order"
```

## [Example 20](https://nimble.eu.org/examples/?example=polymorph-b7816e7f37eee184)

```nim
# CommitSystems uses the string parameter to create a wrapper proc that
# runs the systems it outputs in order.
commitSystems "runMySystems"

# Run systems output by `commitSystems` above.
runMySystems()

# You can run systems individually using their `do` proc.
doMySystem()
```

## [Example 21](https://nimble.eu.org/examples/?example=polymorph-2c26563d0054523f)

```nim
# Module A
from localModule import foo
makeSystem "useImported": echo foo  # Can't find 'foo'!

# Module B
import moduleA
makeEcs()
commitSystems()  # <- "useImported" is emitted here, where 'foo' is not imported.
```

## [Example 22](https://nimble.eu.org/examples/?example=polymorph-9ce2257752726246)

```nim
# Module A
ecsImportFrom localModule, foo
makeSystem "useImported": echo foo  # 'foo' is found!

# Module B
import moduleA
makeEcs()       # <- 'from localModule import foo' emitted here.
commitSystems() # <- "useImported" can now see 'foo'.
```

## [Example 23](https://nimble.eu.org/examples/?example=polymorph-3b9c5c80950e2688)

```nim
import polymorph

var executionOrder: seq[string]

registerComponents defaultCompOpts:
  type Foo = object

# The order systems are defined sets the order they're run when output
# by `commitSystems`.
defineSystem "a", [Foo], EcsSysOptions(maxEntities: 1)
defineSystem "b", [Foo]

# Define the system "c" and also add a code body.
makeSystem "c", [Foo]:
  executionOrder.add sys.name

# Seal and generate the ECS.
makeEcs()

# Define the code body for "a".
makeSystemBody "a":
  executionOrder.add sys.name

# Both "c" and "a" have bodies waiting to be committed, but "b" doesn't
# have a code body yet and so is not included in the output of `commitSystems`.
#
# As systems are run in the order they're defined, the output proc will
# run "a" then "c".
commitSystems "runAC"

# Define the body for "b". This will be included in the next `commitSystems`.
makeSystemBody "b":
  executionOrder.add sys.name

# Only "b" has an uncommitted code body so the output will just run "b".
commitSystems "runB"

# Execute the two run procs.
runAC()
runB()

# Check the order of execution is as expected.
assert executionOrder == @["a", "c", "b"]
```

## [Example 24](https://nimble.eu.org/examples/?example=polymorph-1cc2f5b203c4c2db)

```nim
import polymorph, os, times

registerComponents defaultCompOpts:
  type Foo = object
    seen: int

makeSystemOpts "runEvery", [Foo], EcsSysOptions(timings: stRunEvery):
  all: foo.seen += 1

makeSystemOpts "sleepy", [Foo], EcsSysOptions(timings: stProfiling):
  all: sleep(10)

makeEcs()
commitSystems "run"

sysRunEvery.runEvery = 0.1

let entity = newEntityWith(Foo())

for i in 0 ..< 200:
  run()

echo "Last: ", sysSleepy.timePerRun
echo " Min: ", sysSleepy.minTimePerRun
echo " Max: ", sysSleepy.maxTimePerRun

let
  start = cpuTime()

while cpuTime() - start < 1.0:
  run()

echo "Seen: ", entity.fetch Foo
```

## [Example 25](https://nimble.eu.org/examples/?example=polymorph-4dc1c8df8c739d3d)

```nim
const sysOpts = EcsSysOptions()

defineSystem "mySystem", [Comp1], sysOpts:
  myFieldStr: string

sysMySystem.myFieldStr = "Foo"

makeSystemBody "mySystem":
  echo "myFieldStr = ", sys.myFieldStr
```

## [Example 26](https://nimble.eu.org/examples/?example=polymorph-188a5c7254d5d752)

```nim
defineSystem "mySystem", [Comp1], sysOpts:
  myFieldStr = "Foo"
```

## [Example 27](https://nimble.eu.org/examples/?example=polymorph-e167367bbf79e57d)

```nim
defineSystem "mySystem", [Comp1], sysOpts:
  myFieldStr -> string = "Foo"
```

## [Example 28](https://nimble.eu.org/examples/?example=polymorph-17ee05c84aeb082d)

```nim
makeSystem "mySystem", [Comp1]:
  fields:
    myFieldInt: int
  echo "This system has a custom field: ", sys.myFieldInt
```

## [Example 29](https://nimble.eu.org/examples/?example=polymorph-ce6f7fdcb6a806a0)

```nim
import polymorph

registerComponents defaultCompOpts:
  type Comp1 = object

makeSystem "g1a", [Comp1]: discard
makeSystem "g1b", [Comp1]: discard

# Gather previously defined systems into a group.
defineGroup "group1"

makeSystem "g2a", [Comp1]: discard
makeSystem "g2b", [Comp1]: discard

# Add specific systems to a group.
defineGroup "group2", ["g2a", "g2b"]

makeSystem "ungrouped", [Comp1]: discard

makeEcs()

commitGroup "group1", "runGroup1"
commitGroup "group2", "runGroup2"
# Commit the remaining "ungrouped" system.
commitSystems "runUngrouped"

runGroup1()
runGroup2()
runUngrouped()
```

## [Example 30](https://nimble.eu.org/examples/?example=polymorph-843026515ab1b9ea)

```nim
import polymorph

registerComponents defaultCompOpts:
  type DemoExecCtrl = object

makeSystem "fireOnce", [DemoExecCtrl]:
  finish: sys.paused = true

  echo "One time."

makeSystem "fireAlt", [DemoExecCtrl]:
  fields:
    ticks: int
  start:
    sys.paused = sys.ticks mod 3 == 0
    sys.ticks += 1

  echo "Alternating: ", sys.ticks

makeEcs()
commitSystems "run"

for i in 0 ..< 5: run()
```

## [Example 31](https://nimble.eu.org/examples/?example=polymorph-47819697a7f1b688)

```nim
makeSystem "processEntities", [SomeComponent]:
  all:
    # Removing a component used by the system will remove
    # the row and invalidates `item`.
    entity.remove SomeComponent
    # Accessing `item` here is a compile error as the row no longer exists.
    # We can, however, still access the original `entity`.
    entity.add SomeOtherComponent
```

## [Example 32](https://nimble.eu.org/examples/?example=polymorph-00fe273aee7686a5)

```nim
makeSystem "deleteEntities", [SomeComponent]:
  all:
    sys.deleteList.add entity
```

## [Example 33](https://nimble.eu.org/examples/?example=polymorph-d8412137273febaf)

```nim
mySystem.clear
```

## [Example 34](https://nimble.eu.org/examples/?example=polymorph-879689e61dbadf2e)

```nim
mySystem.remove Comp1, Comp2, Comp3
```

## [Example 35](https://nimble.eu.org/examples/?example=polymorph-968e6c1f244e60bd)

```nim
makeSystem "removeComp1", [Comp1]:
  finish: sys.remove Comp1
```

## [Example 36](https://nimble.eu.org/examples/?example=polymorph-2de4fbd5a27827da)

```nim
echo systemsUsed([MyComponent1, MyComponent2])
```

## [Example 37](https://nimble.eu.org/examples/?example=polymorph-cc2d9f241a1e10cc)

```nim
registerComponents defaultCompOpts:
  type
    Comp1 = object
      value: int
    Comp2 = object
      value: string
    Comp3 = object
      value: float

makeSystem "mySystem", [Comp1, Comp2]:
  all: discard

makeEcs()

let
  # An entity without any components.
  entity = newEntity()
  
  # Create an entity and include it in "mySystem".
  entWithComps = newEntityWith(
    Comp1(value: 123),
    Comp2(value: "Foo"))
```

## [Example 38](https://nimble.eu.org/examples/?example=polymorph-6c679fb5eedd17ef)

```nim
# `comps` is a named tuple with the instances of the components we've added.
let comps = entity.add(Comp1(value: 456), Comp2(value: "Bar")

echo "Comp1: ", comps.comp1, " Comp2: ", comps.comp2

# For single components, just the component being added is returned.
let comp3 = entity.add(Comp3(value: 0.123))

echo "Comp3: ", comp3
```

## [Example 39](https://nimble.eu.org/examples/?example=polymorph-431f937c05735540)

```nim
let comp1 = myEntity.fetch Comp1
if comp1.valid:
  echo "Comp1 was found: ", comp1
else:
  echo "Comp1 was not found."
```

## [Example 40](https://nimble.eu.org/examples/?example=polymorph-6cea865fbd327fa0)

```nim
if myEntity.has(Comp1):
  echo "Comp1 was found!"
else:
  echo "Comp1 was not found."
```

## [Example 41](https://nimble.eu.org/examples/?example=polymorph-952f99c25d5248be)

```nim
# Remove components from the entity and systems using Comp1 and/or Comp2.
entity.remove Comp1, Comp2
```

## [Example 42](https://nimble.eu.org/examples/?example=polymorph-d466b1713026f9d1)

```nim
# Remove the entity and delete associated component and/or system storage.
entity.delete
```

## [Example 43](https://nimble.eu.org/examples/?example=polymorph-6ae4416e636f3706)

```nim
entity.expectSystems ["mySystem1", "mySystem2"]
```

## [Example 44](https://nimble.eu.org/examples/?example=polymorph-5926f48764de2346)

```nim
let mcContainer = MyComponent(data: 1234).makeContainer
```

## [Example 45](https://nimble.eu.org/examples/?example=polymorph-41959aaaef80a36e)

```nim
import polymorph

registerComponents defaultCompOpts:
  type
    Comp1 = object
      value: int
    Comp2 = object
      value: string

makeEcs()

let
  entityBlueprint = cl(Comp1(value: 1234), Comp2(value: "Foo"))
  entity = entityBlueprint.construct

let
  c1 = entity.fetch Comp1
  c2 = entity.fetch Comp2

assert c1.value == 1234
assert c2.value == "Foo"
```

## [Example 46](https://nimble.eu.org/examples/?example=polymorph-6b87dc67f532e976)

```nim
let
  myEntityBlueprints = @[
    cl(Comp1(value: 1234), Comp2(value: "Foo")),
    cl(Comp2(value: "Bar")),
  ]
  myEntities = myEntityBlueprints.construct

echo myEntities[0], myEntities[1]
```

## [Example 47](https://nimble.eu.org/examples/?example=polymorph-5e40885695dc0da8)

```nim
let myClose = myEntity.clone
```

## [Example 48](https://nimble.eu.org/examples/?example=polymorph-438f0805c2d4f294)

```nim
import polymorph

registerComponents defaultCompOpts:
  type
    A = object
      value: int
    B = object
      value: int
    C = object
      value: string
    D = object
      value: string

makeEcs(defaultEntOpts)

let
  compsAB = cl(A(value: 456), B(value: 789))
  compsAD = cl(A(value: 999), D(value: "Bar"))
  
  entity = newEntityWith(A(value: 123), C(value: "Foo"))

entity.transition(compsAB, compsAD)
# A is overwritten with the A in `compsAC` and D is added.
# There's no B to remove yet and C is unaffected.
# Entity is now: A(value: 999), C(value: "Foo"), D(value: "Bar")

entity.transition(compsAD, compsAB)
# A is overwritten with the A in `compsAB`, D is removed, and B is added.
# C is unaffected.
# Entity is now (A(value: 456), C(value: "Foo"), B(value: 789))
```

## [Example 49](https://nimble.eu.org/examples/?example=polymorph-3ed4d41fdba9a697)

```nim
entity.update cl(
    A(value: 765),
    B(value: 825)
  )
```

## [Example 50](https://nimble.eu.org/examples/?example=polymorph-0d9be8a376623202)

```nim
onEntityChange:
  echo "Change: ", entity.entityId.int, ": ", state, ": ", types
```

## [Example 51](https://nimble.eu.org/examples/?example=polymorph-f920c2dedc7166ae)

```nim
registerComponents defaultCompOpts:
  type Counter = object
    value: int

onEcsBuilt:
  # This code is inserted after makeEcs has completed.
  echo "makeEcs has finished!"

  # This procedure uses the ECS.
  proc inc(entity: EntityRef) =
    let counter = entity.fetch Counter
    if counter.valid:
      counter.value.inc

makeEcs()
# Outputs "makeEcs has finished!" to the console, and the `inc` proc is
# included.

let ent = newEntityWith(Counter(value: 1))

# Use the previously defined proc.
ent.inc

assert ent.fetch(Counter).value == 2
```

## [Example 52](https://nimble.eu.org/examples/?example=polymorph-fa3ba2181de62269)

```nim
proc (entity: EntityRef, component: Component, context: EntityRef): seq[Component]
```

## [Example 53](https://nimble.eu.org/examples/?example=polymorph-307368c454b822b8)

```nim
registerComponents defaultCompOpts:
  type
    Original = object
      data: int
    Replaced = object
      data: int

makeEcs()

# This event will replace the `Original` component type with `Replaced`
# during construction.
proc replaceOriginal(entity: EntityRef, component: Component, context: EntityRef): seq[Component] =
  let original = OriginalRef(component).value
  result.add Replaced(data: original.data)

registerConstructor Original, replaceOriginal

# Build an entity from a component list using the `Original` type.
let entity = Original(data: 1234).cl.construct

# Confirm the replaced component.
assert not entity.has(Original)
assert entity.has(Replaced)
assert entity.fetch(Replaced).data == 1234
```

## [Example 54](https://nimble.eu.org/examples/?example=polymorph-5ed566aaa5db5e7e)

```nim
proc (entity: EntityRef, component: ComponentRef, entities: var Entities)
```

## [Example 55](https://nimble.eu.org/examples/?example=polymorph-803c9dde5659100b)

```nim
proc countEntities(entity: EntityRef, component: ComponentRef, entities: var Entities) =
  echo "I counted: ", entities.len

registerPostConstructor MyOtherComponent, countEntities
```

## [Example 56](https://nimble.eu.org/examples/?example=polymorph-dbeaa25e1dc974b9)

```nim
proc (entity: EntityRef, component: ComponentRef): seq[Component]
```

## [Example 57](https://nimble.eu.org/examples/?example=polymorph-f39b06a27a11b008)

```nim
proc displayCloning(entity: EntityRef, component: ComponentRef): seq[Component] =
  let instance = MyOtherComponentInstance(component.index)
  echo "We're cloning MyOtherComponent: ", instance
  # Create a copy of the original component.
  result.add instance.makeContainer

registerCloneConstructor MyOtherComponent, displayCloning
```

## [Example 58](https://nimble.eu.org/examples/?example=polymorph-062e2fe56483d21b)

```nim
# Module writingcomponentlibs1
import polymorph

template defineSay*(compOpts: EcsCompOptions, sysOpts: EcsSysOptions) {.dirty.} =
  # The {.dirty.} pragma passes the code through for outside access.

  registerComponents compOpts:
    type Say* = object
      text*: string

  makeSystemOpts "sayer", [Say], sysOpts:
    all: echo sayOnTick.say.text
    finish: sys.remove Say
```

## [Example 59](https://nimble.eu.org/examples/?example=polymorph-a35d596baeb3c14b)

```nim
import polymorph, writingcomponentlibs1

const
  compOpts = defaultCompOpts
  sysOpts = defaultSysOpts

# Include the `Say` component and system.
defineSay(compOpts, sysOpts)

# Add our own component and system.

registerComponents compOpts:
  type
    SayOnTick = object
      current, ticks: Natural

makeSystemOpts "sayTicks", [SayOnTick], sysOpts:
  all:
    if sayOnTick.current mod sayOnTick.ticks == 0:
      entity.add Say(text: $sayOnTick.current)
    sayOnTick.current += 1

# Seal and generate.

makeEcs()
commitSystems "run"

# Try out the ECS.

let entity = newEntityWith(SayOnTick(ticks: 25))
for i in 0 ..< 100: run()
```

## [Example 60](https://nimble.eu.org/examples/?example=polymorph-94c32aceac0b019f)

```nim
# Consider this abstract representation of the memory locations that a
# system is accessing as it's iterating:
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
# This is an optimal access pattern, lending itself to good cache utilisation.

# Suppose components are now removed and readded many times, we could
# end up with something like this:
[9, 1, 7, 2, 8, 3, 6, 0, 5, 4]
# As this system iterates, it's skipping about in memory and the cache
# can't be as effectively used.
```

## [Example 61](https://nimble.eu.org/examples/?example=polymorph-85ceb2fbf6f78ecb)

```nim
import polymorph, random

registerComponents defaultCompOpts:
  type Comp1 = object

makeSystem "frag", [Comp1]:
  all: discard

makeEcs()

let num = 100
var ents = newSeqOfCap[EntityRef](num)

for i in 0 ..< num:
  # Appending to the "frag" system and creating the component leads to
  # "frag" accessing Comp1 in sequentially.
  ents.add newEntityWith(Comp1())

for i in 0 ..< num:
  ents[i].remove Comp1
  ents[i].add Comp1()

# Display fragmentation analysis.
echo sysFrag.analyseSystem()
```

## [Example 62](https://nimble.eu.org/examples/?example=polymorph-e33cb27aa5b1b970)

```nim
for i in 0 ..< num:
  let index = rand(num - 1)
  ents[index].remove Comp1
  ents[index].add Comp1()

echo sysFrag.analyseSystem()
```

## [Example 63](https://nimble.eu.org/examples/?example=polymorph-42236b74f83aa186)

```nim
registerComponents defaultCompOpts:
  type
    A = object
    B = object
    C = object

# This system uses components A, B, and C, and owns the storage for
# components A and C.
defineSystemOwner "owns", [A, B, C], [A, C], defaultSysOpts
```

## [Example 64](https://nimble.eu.org/examples/?example=polymorph-e7da9bb27f1de613)

```nim
makeSystemBody "owns":
  all:
    # Component instances used for non-owned components have reference
    # semantics; copies of the instance will refer to the same memory
    # location.
    #
    # Within an owned system the source type is used directly.
    # As the `A` component is defined above as an object, it uses
    # value semantics and by default Nim will copy values on
    # assignment.
    let aCopy = item.a
```

## [Example 65](https://nimble.eu.org/examples/?example=polymorph-02a5cb872c00f971)

```nim
import polymorph

registerComponents defaultCompOpts:
  type
    A = object
    B = object
    C = object

defineSystemOwner "fullyOwned", [A, B, C], [A, B, C], defaultSysOpts

makeEcs()

# Error: Owned component(s) [A] need their owner systems completed with component(s): [B, C]
let e1 = newEntityWith(A())

let e2 = newEntity()
# Error: Cannot add A, missing required owned component C
discard e2.add(A(), B())
```

## [Example 66](https://nimble.eu.org/examples/?example=polymorph-f598c3e688c3f829)

```nim
# The "fullyOwned" system holds the storage for A, B, C, and D.
defineSystemOwner "fullyOwned", [A, B, C, D], [A, B, C, D], sysOpts

# Both these systems rely on `fullyOwned` to exist as they use its components.
defineSystem "refToOwned1", [A, B, C, D], sysOpts
defineSystem "refToOwned2", [A, B], sysOpts

# This system requires owned components C, and D from `fullyOwned` and
# also has its own owned components, E and F.
defineSystemOwner "partiallyOwned", [C, D, E, F], [E, F], sysOpts

makeEcs()

let e = newEntityWith(A(), B(), C(), D(), E(), F())

e.remove D

assert e.componentCount == 0

# Removing the owned component `D` invalidates the storage
# row in the owner system `sysFullyOwned`, and so components
# A, B, and C are also invalid and removed.
#
# The system `sysPartiallyOwned` owns E and F but also relies on
# indirections to C and D which are now invalid, invalidating
# this system too, and removing E and F.
#
# This leaves the entity with no components.
```

## [Example 67](https://nimble.eu.org/examples/?example=polymorph-458e406dbad684b1)

```nim
# Module multipleecs1

import polymorph

var someData*: int

registerComponents defaultCompOpts:
  type Comp1* = object
    value: int

makeSystem "test1", [Comp1]:
  all: item.comp1.value += 1

makeEcs()
commitSystems("run")

let e = newEntityWith(Comp1(value: 2))

run()
someData = e.fetch(Comp1).value
```

## [Example 68](https://nimble.eu.org/examples/?example=polymorph-b7f17d0393b5c23e)

```nim
# Module multipleecs2

import polymorph

var someData*: int

registerComponents defaultCompOpts:
  type Comp2 = object
    value: int

makeSystem "test2", [Comp2]:
  all: item.comp2.value += 2

makeEcs()
commitSystems("run")

let e = newEntityWith(Comp2(value: 2))

run()
someData = e.fetch(Comp2).value


```

## [Example 69](https://nimble.eu.org/examples/?example=polymorph-0c67db194bc08926)

```nim
import multipleecs1, multipleecs2

# Both ECS are generated and run.

# Note that as both ECS export their types, operations would require
# disambiguation internally to use in this module, which is not possible.

assert multipleecs1.someData == 3
assert multipleecs2.someData == 4
```

## [Example 70](https://nimble.eu.org/examples/?example=polymorph-026a5c59cee1a6ef)

```nim
import polymorph

static: defaultIdentity.setPrivate true

let result =
  block:
    registerComponents defaultCompOpts:
      type Calc = object
        data: int
    
    makeSystem "calc", [Calc]:
      fields: value: int
      all: sys.value += item.calc.data
    
    makeEcs()
    commitSystems "run"

    for i in 0 ..< 10:
      discard newEntityWith(Calc(data: 123 * i))

    run()

    sysCalc.value

echo result
```

## [Example 71](https://nimble.eu.org/examples/?example=polymorph-e591c09408e663d0)

```nim
import polymorph

const myId = newEcsIdentity "myId"

myId.registerComponents defaultCompOpts:
  type Comp1 = object

myId.makeSystem "test1", [Comp1]: discard

myId.makeEcs defaultEntOpts
```
