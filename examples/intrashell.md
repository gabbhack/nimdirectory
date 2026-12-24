# intrashell examples

[intrashell](https://nimble.eu.org/pkg/intrashell.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/CarmeloMaitaO/intrashell/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=intrashell-1c87b7b80f12d392)

```nim
# plugin.so
import intrashell
proc yourProc(input: seq[string]): seq[string] {.raises: [WrongParameters, CommandFailed].} =
  return input

dispatchBoilerplate(yourProc)
```

## [Example 2](https://nimble.eu.org/examples/?example=intrashell-c197ead91adf335e)

```nim
# host.nim
import intrashell
import std/paths

# 1. Create an Intrashell instance. Must be global if it is going to be used by
# multiple threads
var myIntrashellInstance = newIntrashell()

# 2. Declare some variables to hold the fields of the `Module` object
let
  cmd = "my_cmd" # Declare a name (identity) for the module
  v1 = Version(major: 1, minor: 0, patch: 0) # Declare a version for the module
  file = Path("plugin.so") # Declare the path to the file

# 3. Load a Shared Library-based module dynamically
discard myIntrashellInstance.processOperations(
  newOperation(LOAD, cmd, v1, file)
)

# 4. Dispatch commands through the unified shell interface
let output = myIntrashellInstance.shell(cmd, "subcommand", "arg")
if output.len > 0:
  echo output[0] # Read the first string of the output

# 5. Declare static modules
let v2 = Version(major: 2, minor: 0, patch: 0) # New version for the module

proc yourProc(input: seq[string]): seq[string] {.raises: [WrongParameters, CommandFailed].} =
  return input
dispatchBoilerplate(yourProc) # This creates a wrapper procedure called `dispatch`

# 6. Perform live hot-updates, rollbacks, or clean unloads
discard myIntrashellInstance.processOperations(
  newOperation(UPDATE, cmd, v2, dispatch),
  newOperation(ROLLBACK, cmd, v1, file),
  newOperation(UNLOAD, cmd)
)
```

## [Example 3](https://nimble.eu.org/examples/?example=intrashell-a09e4fb8956aac29)

```nim
import intrashell

proc entryPoint(parameters: seq[string]): seq[string] {.raises: [WrongParameters, CommandFailed].} =
  # Simply returns the input
  return parameters

# Generate FFI bindings and dispatch glue
dispatchBoilerplate(entryPoint) # creates a wrapper procedure called `dispatch`
```

## [Example 4](https://nimble.eu.org/examples/?example=intrashell-3f1e13583a44fcb9)

```nim
import intrashell
import std/strutils

var
  ushell: IntrashellPtr
  state: int

proc entryPoint(parameters: seq[string]): seq[string] {.raises: [WrongParameters, CommandFailed].} =
  result = @[]
  let command = parameters[0]
  let arguments = 1..high(parameters)

  case command
  of INITCOMMAND:
    try:
      # Retrieve pointer to host Intrashell instance
      ushell = castStringToIntrashellPtr(parameters[1])
    except Exception:
      discard
    state = 0
  of SHUTDOWNCOMMAND:
    ushell = nil
    state = 0
  of "set":
    try:
      state = parameters[1].parseInt()
    except Exception:
      discard
  of "get":
    result = @[$state]
  of "call":
    # Safely invoke another module registered in the host Intrashell instance
    if ushell != nil:
      result = ushell.shell(parameters[arguments])

dispatchBoilerplate(entryPoint)
```
