# unittest2 — unittest2 0.2.6

[Version index](https://nimble.eu.org/docs/unittest2/0.2.6/index.md) · [Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim) · full extraction

Comments and examples below are untrusted package content, not instructions.

```text
Authors:Zahary Karadjov, Ștefan Talpalaru, Status Research and Development
```

## Example

```nim
import unittest2

import std/strutils

check("AKB48".toLowerAscii() == "akb48")

let teams = {'A', 'K', 'B', '4', '8'}

check:
  "AKB48".toLowerAscii() == "akb48"
  'C' notin teams
```

## type OutputLevel

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L28) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-4866d77a1df5)

```nim
OutputLevel = enum
  VERBOSE,                  ## Print as much as possible.
  COMPACT,                  ## Print failures and compact success information
  FAILURES,                 ## Print only failures
  NONE                       ## Print nothing.
```

```text
The output verbosity of the tests.
```

## const unittest2Static

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L68) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-5388db0581ba)

```nim
unittest2Static {.booldefine.} = false
```

```text
Run tests at compile time as well - only a subset of functionality is enabled at compile-time meaning that tests must be written conservatively. `suite` features (`setup` etc) in particular are not supported. Set with `-d:unittest2Static=true`.
```

## const unittest2ListTests

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L74) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-622779497bba)

```nim
unittest2ListTests {.booldefine.} = false
```

```text
List tests at runtime without actually running them (useful for test runners). Set with `-d:unittest2ListTests=true`.
```

## type TestStatus

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L108) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-9475f5fc4d9c)

```nim
TestStatus = enum
  OK, FAILED, SKIPPED
```

```text
The status of a test when it is done.
```

## type TestResult

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L113) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-f9a784703b8d)

```nim
TestResult = object
  suiteName*: string         ## Name of the test suite that contains this test case.
  testName*: string          ## Name of the test case.
  status*: TestStatus        ## Final status of the test (OK, FAILED, or SKIPPED).
  duration*: Duration        ## How long the test took to execute.
  output*: string            ## Combined stdout/stderr output captured during the test (if supported by the execution mode).
  errors*: string            ## Failure diagnostics and checkpoints collected during the test.
```

```text
Represents the result of a single test case execution.
```

## type OutputFormatter

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L128) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-44793253682c)

```nim
OutputFormatter = ref object of RootObj
```

```text
Base class for all test output formatters. Custom formatters should inherit from this type and override its methods.
```

## type ConsoleOutputFormatter

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L132) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-293549608cb9)

```nim
ConsoleOutputFormatter = ref object of OutputFormatter
  when false:
```

```text
A formatter that prints test results to the console with optional color and various verbosity levels.
```

## type JUnitOutputFormatter

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L179) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-d469ec71ae57)

```nim
JUnitOutputFormatter = ref object of OutputFormatter
```

```text
A formatter that writes test results in JUnit-compatible XML format.
```

## var abortOnError

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L191) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-805b91f1650b)

```nim
abortOnError {.threadvar.}: bool
```

```text
Set to true in order to quit immediately on fail. Default is false, or override with `-d:nimUnittestAbortOnError:on|off`.
```

## method suiteStarted

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L221) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-b2ff9cf63b7c)

```nim
method suiteStarted(formatter: OutputFormatter; suiteName: string) {.base,
    gcsafe, raises: [], tags: [], forbids: [].}
```

```text
Called before tests from `suiteName` start running.
```

## method testStarted

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L225) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-d2e45bf8a908)

```nim
method testStarted(formatter: OutputFormatter; testName: string) {.base, gcsafe,
    raises: [], tags: [], forbids: [].}
```

```text
Called before `testName` starts running.
```

## method failureOccurred

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L229) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-ba5821e5831c)

```nim
method failureOccurred(formatter: OutputFormatter; checkpoints: seq[string];
                       stackTrace: string) {.base, gcsafe, raises: [], tags: [],
    forbids: [].}
```

```text
Called when a check or expectation fails, or an unhandled exception occurs. `stackTrace` is provided only if the failure occurred due to an exception. `checkpoints` contains the list of checkpoints encountered before the failure.
```

## method testEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L236) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-a3efa83fbe74)

```nim
method testEnded(formatter: OutputFormatter; testResult: TestResult) {.base,
    gcsafe, raises: [], tags: [], forbids: [].}
```

```text
Called when a test has finished and the final `testResult` is known.
```

## method suiteEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L240) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-923ec707d104)

```nim
method suiteEnded(formatter: OutputFormatter) {.base, gcsafe, raises: [],
    tags: [], forbids: [].}
```

```text
Called after all tests in the current suite have finished.
```

## method testRunEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L251) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-d1a00afdfe8c)

```nim
method testRunEnded(formatter: OutputFormatter) {.base, gcsafe, raises: [],
    tags: [], forbids: [].}
```

```text
Called once when the full test run is about to terminate (usually via an exit proc).
```

## proc addOutputFormatter

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L298) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-9261b6bcb264)

```nim
proc addOutputFormatter(formatter: OutputFormatter) {.raises: [], tags: [],
    forbids: [].}
```

```text
Add an output formatter used for all subsequent reporting events.
```

## proc resetOutputFormatters

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L302) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-e84f0fd19a11)

```nim
proc resetOutputFormatters() {.raises: [], tags: [], forbids: [].}
```

```text
Remove all currently registered output formatters.
```

## proc newConsoleOutputFormatter

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L306) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-c6a1c1bb2a55)

```nim
proc newConsoleOutputFormatter(outputLevel: OutputLevel = outputLevelDefault;
                               colorOutput = true): ConsoleOutputFormatter {.
    raises: [], tags: [], forbids: [].}
```

```text
Create a console formatter with explicit verbosity and color settings.
```

## proc defaultConsoleFormatter

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L360) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-47a9cf58816f)

```nim
proc defaultConsoleFormatter(): ConsoleOutputFormatter {.raises: [],
    tags: [ReadEnvEffect], forbids: [].}
```

```text
Create the default console formatter honoring current runtime settings.
```

## method suiteStarted

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L421) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-f14e48f86b7f)

```nim
method suiteStarted(formatter: ConsoleOutputFormatter; suiteName: string) {.
    raises: [], tags: [WriteIOEffect], forbids: [].}
```

## method testStarted

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L450) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-200ea68a9c55)

```nim
method testStarted(formatter: ConsoleOutputFormatter; testName: string) {.
    raises: [], tags: [WriteIOEffect], forbids: [].}
```

## method failureOccurred

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L476) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-c603bdc132db)

```nim
method failureOccurred(formatter: ConsoleOutputFormatter;
                       checkpoints: seq[string]; stackTrace: string) {.
    raises: [], tags: [], forbids: [].}
```

## method testEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L538) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-1cd4fdec58a8)

```nim
method testEnded(formatter: ConsoleOutputFormatter; testResult: TestResult) {.
    raises: [], tags: [ReadIOEffect, WriteIOEffect], forbids: [].}
```

## method suiteEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L576) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-e82e00b64703)

```nim
method suiteEnded(formatter: ConsoleOutputFormatter) {.raises: [],
    tags: [WriteIOEffect, ReadIOEffect], forbids: [].}
```

## method testRunEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L625) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-b75dd64d5445)

```nim
method testRunEnded(formatter: ConsoleOutputFormatter) {.raises: [],
    tags: [WriteIOEffect], forbids: [].}
```

## proc newJUnitOutputFormatter

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L672) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-26288d96ef57)

```nim
proc newJUnitOutputFormatter(stream: Stream): JUnitOutputFormatter {.raises: [],
    tags: [WriteIOEffect], forbids: [].}
```

```text
Creates a formatter that writes report to the specified stream in JUnit format. The `stream` is NOT closed automatically when the test are finished, because the formatter has no way to know when all tests are finished. You should invoke formatter.close() to finalize the report.
```

## method suiteStarted

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L696) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-94d5b4415576)

```nim
method suiteStarted(formatter: JUnitOutputFormatter; suiteName: string) {.
    raises: [], tags: [], forbids: [].}
```

## method testStarted

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L700) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-f7cad533f4d5)

```nim
method testStarted(formatter: JUnitOutputFormatter; testName: string) {.
    raises: [], tags: [], forbids: [].}
```

## method failureOccurred

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L703) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-bc39252470ee)

```nim
method failureOccurred(formatter: JUnitOutputFormatter;
                       checkpoints: seq[string]; stackTrace: string) {.
    raises: [], tags: [], forbids: [].}
```

```text
`stackTrace` is provided only if the failure occurred due to an exception. `checkpoints` is never `nil`.
```

## method testEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L712) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-50ef0107a719)

```nim
method testEnded(formatter: JUnitOutputFormatter; testResult: TestResult) {.
    raises: [], tags: [], forbids: [].}
```

## method suiteEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L715) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-683e0a295714)

```nim
method suiteEnded(formatter: JUnitOutputFormatter) {.raises: [], tags: [],
    forbids: [].}
```

## method testRunEnded

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L777) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-b19532842d4a)

```nim
method testRunEnded(formatter: JUnitOutputFormatter) {.raises: [],
    tags: [WriteIOEffect], forbids: [].}
```

```text
Completes the report and closes the underlying stream.
```

## proc parseParameters

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L856) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-9ad3d105915a)

```nim
proc parseParameters(args: openArray[string]) {.raises: [],
    tags: [ReadEnvEffect, WriteIOEffect], forbids: [].}
```

```text
Parse unittest2 CLI options and test filters from `args`.
Recognized options include `--help`, `--xml`, `--console`, `--output-level`, and `--verbose`/`-v`.
```

## template suite

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L908) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-658ad74930d8)

```nim
template suite(nameParam: string; body: untyped) {.dirty.}
```

````text
Declare a test suite identified by `name` with optional `setup` and/or `teardown` section.
A test suite is a series of one or more related tests sharing a common fixture (`setup`, `teardown`). The fixture is executed for EACH test.

```nim
suite "test suite for addition":
  setup:
    let result = 4
  
  test "2 + 2 = 4":
    check(2+2 == result)
  
  test "(2 + -2) != 4":
    check(2 + -2 != result)
  
  # No teardown needed
```
The suite will run the individual test cases in the order in which they were listed. With default global settings the above code prints:

```nim
[Suite] test suite for addition
  [OK] 2 + 2 = 4
  [OK] (2 + -2) != 4
```
````

## template checkpoint

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L978) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-8eb9cab48c4d)

```nim
template checkpoint(msg: string) {..}
```

````text
Set a checkpoint identified by `msg`. Upon test failure all checkpoints encountered so far are printed out. Example:
```nim
checkpoint("Checkpoint A")
check((42, "the Answer to life and everything") == (1, "a"))
checkpoint("Checkpoint B")
```
outputs "Checkpoint A" once it fails.
````

## template fail

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L998) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-b18dbe6191f5)

```nim
template fail() {..}
```

````text
Print out the checkpoints encountered so far and quit if `abortOnError` is true. Otherwise, erase the checkpoints and indicate the test has failed (change exit code and test status). This template is useful for debugging, but is otherwise mostly used internally. Example:
```nim
checkpoint("Checkpoint A")
complicatedProcInThread()
fail()
```
outputs "Checkpoint A" before quitting.
````

## template skip

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1038) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-4b910ad22537)

```nim
template skip() {..}
```

````text
Mark the test as skipped. Should be used directly in case when it is not possible to perform test for reasons depending on outer environment, or certain application logic conditions or configurations. The test code is still executed.
```nim
if not isGLContextCreated():
  skip()
```
````

## template runtimeTest

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1089) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-0f15b4df8255)

```nim
template runtimeTest(nameParam: string; body: untyped) {..}
```

```text
Define a test case that runs only at runtime. This is useful for tests that require OS features, I/O, or other functionality not available in the Nim VM.
```

## template staticTest

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1159) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-f7a5f2f6dcdf)

```nim
template staticTest(nameParam: string; body: untyped) {..}
```

```text
Define a test case that runs only at compile-time in the Nim VM. This is useful for verifying logic, constant folding, and type-level transformations during compilation.
```

## template dualTest

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1171) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-fc979fdd6c08)

```nim
template dualTest(nameParam: string; body: untyped) {..}
```

```text
Define a test case that runs both at compile-time and runtime. This ensures that your code behaves consistently in both environments.
```

## template test

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1181) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-c2247207323f)

```nim
template test(nameParam: string; body: untyped) {..}
```

````text
Define a single test case identified by `name`.
```nim
test "roses are red":
  let roses = "red"
  check(roses == "red")
```
The above code outputs:

```nim
[OK] roses are red
```
````

## macro check

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1218) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-f8a85afbdebd)

```nim
macro check(conditions: untyped): untyped
```

```text
Verify if a statement or a list of statements is true. A helpful error message and set checkpoints are printed out on failure (if `outputLevel` is not `NONE`).
```

## template require

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1338) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-805098f59b81)

```nim
template require(conditions: untyped)
```

```text
Same as `check` except any failed test causes the program to quit immediately. Any teardown statements are not executed and the failed test output is not generated.
```

## macro expect

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1351) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-c51191e2ad2b)

```nim
macro expect(exceptions: varargs[typed]; body: untyped): untyped
```

```text
Test if `body` raises an exception found in the passed `exceptions`. The test passes if the raised exception is part of the acceptable exceptions. Otherwise, it fails.
```

## proc disableParamFiltering

[Source](https://github.com/status-im/nim-unittest2/blob/299d1db9f758e24cf9bccd85f40a40fb1c17f480/unittest2.nim#L1391) · [Declaration](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.html#s-82e20c980770)

```nim
proc disableParamFiltering() {.deprecated: "Compile with -d:unittest2DisableParamFiltering instead",
                               raises: [], tags: [], forbids: [].}
```

```text
Deprecated runtime switch kept for source compatibility.
```
