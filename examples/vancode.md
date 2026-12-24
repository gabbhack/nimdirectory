# vancode examples

[vancode](https://nimble.eu.org/pkg/vancode.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/openpeeps/vancode/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=vancode-106cd8acaa3d1af6)

```nim
import std/options
import ../src/vancode/frontend/[ast, script, symbols]
import ../src/vancode/abi/value
import ../src/vancode/ffi/loader

# 1. Build the AST for: 1 + 2 * 3 wrapped in a call to `echo`
let astExpr =
  ast.newCall(
    ast.newIdent("echo"),
    ast.newTree(nkInfix,
      ast.newIdent("+"),
      ast.newIntLit(1),
      ast.newTree(nkInfix,
        ast.newIdent("*"),
        ast.newIntLit(2),
        ast.newIntLit(3)
      )
    )
  )

# 2. Wrap in a script AST node
let astScript = Ast(
  sourcePath: "calculator",
  nodes: @[astExpr]
)

# 3. Prepare the script and module, with a type system to resolve against
let script = newScript()
let module = newModule("calculator", some("calculator"))
module.initSystemTypes()

# Adding FFI procs for `echo`, overloaded for int and float: the same
# name registered twice, dispatched by the runtime argument kind.
script.addProc(module, "echo", @[paramDef("x", ttyInt)], ttyVoid,
  proc (rt: Runtime, args: StackView, argc: int): Value =
    echo args[0].intVal)

script.addProc(module, "echo", @[paramDef("x", ttyFloat)], ttyVoid,
  proc (rt: Runtime, args: StackView, argc: int): Value =
    echo args[0].floatVal)

# 4. Generate bytecode from AST
let gen = initCompiler(script, module)
gen.genScript(astScript)

# 5. Run it (fresh runtime per call; raises CatchableError on failure)
discard interpret(script)
```

## [Example 2](https://nimble.eu.org/examples/?example=vancode-83cb545348efe1b3)

```nim
import vancode/frontend/[symbols, script]
import vancode/abi/value
import vancode/ffi/client   # stringVal accessors

proc initStrings(script: Script, module: Module) =
  script.addProc(module, "contains",
    @[p("s", ttyString), p("sub", ttyString)], ttyBool,
    proc (rt: Runtime, args: StackView, argc: int): Value =
      initValue(args[0].stringVal.contains(args[1].stringVal)))

  script.addProc(module, "find",
    @[p("s", ttyString), p("sub", ttyString),
      p("start", ttyInt)], ttyInt,
    proc (rt: Runtime, args: StackView, argc: int): Value =
      initValue(int64(args[0].stringVal.find(
        args[1].stringVal, args[2].intVal.int))))
```
