# std/osproc — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ProcessOption

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L41) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-0e2e3aaf0903)

```nim
type ProcessOption = enum
```

```text
Options that can be passed to `startProcess proc
<#startProcess,string,string,openArray[string],StringTableRef,set[ProcessOption]>`_.
```

## type Process

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L73) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-5ce98e3cb8f2)

```nim
type Process = ref ProcessObj
```

```text
Represents an operating system process.
```

## proc execProcess

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L76) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-03ee763e797c)

```nim
proc execProcess(command: string, workingDir: string = "", args: openArray[string] = [], env: StringTableRef = nil, options: set[ProcessOption] = {poStdErrToStdOut, poUsePath, poEvalCommand}):
```

## proc execCmd

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L101) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-cce30bb9bbfa)

```nim
proc execCmd(command: string): int {.rtl, extern: "nosp$1", tags: [ExecIOEffect, ReadIOEffect, RootEffect].}
```

````text
Executes ``command`` and returns its error code.

Standard input, output, error streams are inherited from the calling process.
This operation is also often called `system`:idx:.

See also:
* `execCmdEx proc <#execCmdEx,string,set[ProcessOption],StringTableRef,string,string>`_
* `startProcess proc
  <#startProcess,string,string,openArray[string],StringTableRef,set[ProcessOption]>`_
* `execProcess proc
  <#execProcess,string,string,openArray[string],StringTableRef,set[ProcessOption]>`_

Example:
  ```Nim
  let errC = execCmd("nim c -r mytestfile.nim")
  ```
````

## proc startProcess

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L120) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-ec7020f444e5)

```nim
proc startProcess(command: string, workingDir: string = "", args: openArray[string] = [], env: StringTableRef = nil, options: set[ProcessOption] = {poStdErrToStdOut}):
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L160) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-671436a80829)

```nim
proc close(p: Process) {.rtl, extern: "nosp$1", raises: [IOError, OSError], tags: [WriteIOEffect].}
```

```text
When the process has finished executing, cleanup related handles.

.. warning:: If the process has not finished executing, this will forcibly
  terminate the process. Doing so may result in zombie processes and
  `pty leaks <https://stackoverflow.com/questions/27021641/how-to-fix-request-failed-on-channel-0>`_.
```

## proc suspend

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L167) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-a2590072a96d)

```nim
proc suspend(p: Process) {.rtl, extern: "nosp$1", tags: [].}
```

```text
Suspends the process `p`.

See also:
* `resume proc <#resume,Process>`_
* `terminate proc <#terminate,Process>`_
* `kill proc <#kill,Process>`_
```

## proc resume

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L176) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-07ebb5704b20)

```nim
proc resume(p: Process) {.rtl, extern: "nosp$1", tags: [].}
```

```text
Resumes the process `p`.

See also:
* `suspend proc <#suspend,Process>`_
* `terminate proc <#terminate,Process>`_
* `kill proc <#kill,Process>`_
```

## proc terminate

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L184) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-5776bdcbdb96)

```nim
proc terminate(p: Process) {.rtl, extern: "nosp$1", tags: [].}
```

```text
Stop the process `p`.

On Posix OSes the procedure sends ``SIGTERM`` to the process.
On Windows the Win32 API function ``TerminateProcess()``
is called to stop the process.

See also:
* `suspend proc <#suspend,Process>`_
* `resume proc <#resume,Process>`_
* `kill proc <#kill,Process>`_
* `posix_utils.sendSignal(pid: Pid, signal: int) <posix_utils.html#sendSignal,Pid,int>`_
```

## proc kill

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L197) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-84b133a324dc)

```nim
proc kill(p: Process) {.rtl, extern: "nosp$1", tags: [].}
```

```text
Kill the process `p`.

On Posix OSes the procedure sends ``SIGKILL`` to the process.
On Windows ``kill`` is simply an alias for `terminate() <#terminate,Process>`_.

See also:
* `suspend proc <#suspend,Process>`_
* `resume proc <#resume,Process>`_
* `terminate proc <#terminate,Process>`_
* `posix_utils.sendSignal(pid: Pid, signal: int) <posix_utils.html#sendSignal,Pid,int>`_
```

## proc running

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L209) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-f4c667471071)

```nim
proc running(p: Process): bool {.rtl, extern: "nosp$1", raises: [OSError], tags: [].}
```

```text
Returns true if the process `p` is still running. Returns immediately.
```

## proc processID

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L212) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-ac543b2f4fed)

```nim
proc processID(p: Process): int {.rtl, extern: "nosp$1".}
```

```text
Returns `p`'s process ID.

See also:
* `os.getCurrentProcessId proc <os.html#getCurrentProcessId>`_
```

## proc waitForExit

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L219) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-3b14a0c589a6)

```nim
proc waitForExit(p: Process, timeout: int = -1): int {.rtl, extern: "nosp$1", raises: [OSError, ValueError], tags: [TimeEffect].}
```

```text
Waits for the process to finish and returns `p`'s error code.

.. warning:: Be careful when using `waitForExit` for processes created without
  `poParentStreams` because they may fill output buffers, causing deadlock.

On posix, if the process has exited because of a signal, 128 + signal
number will be returned.

.. warning:: When working with `timeout` parameters, remember that the value is
  typically expressed in milliseconds, and ensure that the correct unit of time
  is used to avoid unexpected behavior.
```

## proc peekExitCode

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L233) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-c23283cccc9b)

```nim
proc peekExitCode(p: Process): int {.rtl, extern: "nosp$1", raises: [OSError], tags: [].}
```

```text
Return `-1` if the process is still running. Otherwise the process' exit code.

On posix, if the process has exited because of a signal, 128 + signal
number will be returned.
```

## proc inputStream

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L239) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-29c9a1dc1517)

```nim
proc inputStream(p: Process): Stream {.rtl, extern: "nosp$1", tags: [].}
```

```text
Returns ``p``'s input stream for writing to.

.. warning:: The returned `Stream` should not be closed manually as it
  is closed when closing the Process ``p``.

See also:
* `outputStream proc <#outputStream,Process>`_
* `errorStream proc <#errorStream,Process>`_
```

## proc outputStream

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L249) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-03ea5118a19e)

```nim
proc outputStream(p: Process): Stream {.rtl, extern: "nosp$1", raises: [IOError, OSError], tags: [].}
```

```text
Returns ``p``'s output stream for reading from.

You cannot perform peek/write/setOption operations to this stream.
Use `peekableOutputStream proc <#peekableOutputStream,Process>`_
if you need to peek stream.

.. warning:: The returned `Stream` should not be closed manually as it
  is closed when closing the Process ``p``.

See also:
* `inputStream proc <#inputStream,Process>`_
* `errorStream proc <#errorStream,Process>`_
```

## proc errorStream

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L263) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-226ad8290359)

```nim
proc errorStream(p: Process): Stream {.rtl, extern: "nosp$1", tags: [].}
```

```text
Returns ``p``'s error stream for reading from.

You cannot perform peek/write/setOption operations to this stream.
Use `peekableErrorStream proc <#peekableErrorStream,Process>`_
if you need to peek stream.

.. warning:: The returned `Stream` should not be closed manually as it
  is closed when closing the Process ``p``.

See also:
* `inputStream proc <#inputStream,Process>`_
* `outputStream proc <#outputStream,Process>`_
```

## proc peekableOutputStream

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L277) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-569d3ba92a3e)

```nim
proc peekableOutputStream(p: Process): Stream {.rtl, extern: "nosp$1", tags: [], since: (1, 3).}
```

```text
Returns ``p``'s output stream for reading from.

You can peek returned stream.

.. warning:: The returned `Stream` should not be closed manually as it
  is closed when closing the Process ``p``.

See also:
* `outputStream proc <#outputStream,Process>`_
* `peekableErrorStream proc <#peekableErrorStream,Process>`_
```

## proc peekableErrorStream

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L289) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-6fea3c06cd82)

```nim
proc peekableErrorStream(p: Process): Stream {.rtl, extern: "nosp$1", tags: [], since: (1, 3).}
```

```text
Returns ``p``'s error stream for reading from.

You can run peek operation to returned stream.

.. warning:: The returned `Stream` should not be closed manually as it
  is closed when closing the Process ``p``.

See also:
* `errorStream proc <#errorStream,Process>`_
* `peekableOutputStream proc <#peekableOutputStream,Process>`_
```

## proc inputHandle

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L301) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-7a44720bf44e)

```nim
proc inputHandle(p: Process): FileHandle {.rtl, raises: [], extern: "nosp$1", tags: [].}
```

```text
Returns ``p``'s input file handle for writing to.

.. warning:: The returned `FileHandle` should not be closed manually as
  it is closed when closing the Process ``p``.

See also:
* `outputHandle proc <#outputHandle,Process>`_
* `errorHandle proc <#errorHandle,Process>`_
```

## proc outputHandle

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L313) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-04c51b823a11)

```nim
proc outputHandle(p: Process): FileHandle {.rtl, extern: "nosp$1", raises: [], tags: [].}
```

```text
Returns ``p``'s output file handle for reading from.

.. warning:: The returned `FileHandle` should not be closed manually as
  it is closed when closing the Process ``p``.

See also:
* `inputHandle proc <#inputHandle,Process>`_
* `errorHandle proc <#errorHandle,Process>`_
```

## proc errorHandle

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L325) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-dfef3ce8269f)

```nim
proc errorHandle(p: Process): FileHandle {.rtl, extern: "nosp$1", raises: [], tags: [].}
```

```text
Returns ``p``'s error file handle for reading from.

.. warning:: The returned `FileHandle` should not be closed manually as
  it is closed when closing the Process ``p``.

See also:
* `inputHandle proc <#inputHandle,Process>`_
* `outputHandle proc <#outputHandle,Process>`_
```

## proc countProcessors

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L337) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-687acc0e067b)

```nim
proc countProcessors(): int {.rtl, extern: "nosp$1", raises: [].}
```

```text
Returns the number of the processors/cores the machine has.
Returns 0 if it cannot be detected.
It is implemented just calling `cpuinfo.countProcessors`.
```

## proc execProcesses

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L346) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-228b3297ce9c)

```nim
proc execProcesses(cmds: openArray[string], options = {poStdErrToStdOut, poParentStreams}, n = countProcessors(), beforeRunEvent: proc(idx: int) = nil, afterRunEvent: proc(idx: int, p: Process) = nil):
```

## iterator lines

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L465) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-a99c83108949)

```nim
iterator lines(p: Process, keepNewLines = false): string {.since: (1, 3), raises: [OSError, IOError, ValueError], tags: [ReadIOEffect, TimeEffect].}
```

````text
Convenience iterator for working with `startProcess` to read data from a
background process.

See also:
* `readLines proc <#readLines,Process>`_

Example:
  ```Nim
  const opts = {poUsePath, poDaemon, poStdErrToStdOut}
  var ps: seq[Process]
  for prog in ["a", "b"]: # run 2 progs in parallel
    ps.add startProcess("nim", "", ["r", prog], nil, opts)
  for p in ps:
    var i = 0
    for line in p.lines:
      echo line
      i.inc
      if i > 100: break
    p.close
  ```
````

## proc readLines

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L494) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-d23025a4c329)

```nim
proc readLines(p: Process): (seq[string], int) {.since: (1, 3), raises: [OSError, IOError, ValueError], tags: [ReadIOEffect, TimeEffect].}
```

````text
Convenience function for working with `startProcess` to read data from a
background process.

See also:
* `lines iterator <#lines.i,Process>`_

Example:
  ```Nim
  const opts = {poUsePath, poDaemon, poStdErrToStdOut}
  var ps: seq[Process]
  for prog in ["a", "b"]: # run 2 progs in parallel
    ps.add startProcess("nim", "", ["r", prog], nil, opts)
  for p in ps:
    let (lines, exCode) = p.readLines
    if exCode != 0:
      for line in lines: echo line
    p.close
  ```
````

## proc execCmdEx

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/osproc.nim#L1547) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-c96b1ed9edac.html#s-717927cc0f7d)

```nim
proc execCmdEx(command: string, options: set[ProcessOption] = {
```
