# javascriptcore examples

[javascriptcore](https://nimble.eu.org/pkg/javascriptcore.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/nimbase/javascriptcore-nim/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=javascriptcore-2fc9eb21e3eba4f9)

```nim
import javascriptcore

withGlobalContext(ctx):
  var ex: JSValueRef = nil
  let res = evalScript(ctx, "1 + 2", exception = ex)
  assert ex == nil
  var numEx: JSValueRef = nil
  echo JSValueToNumber(ctx, res, addr numEx) # 3.0
```

## [Example 2](https://nimble.eu.org/examples/?example=javascriptcore-ff27e7f5de155819)

```nim
import javascriptcore

withGlobalContext(ctx):
  var ex: JSValueRef = nil
  let res = evalScript(ctx, "JSON.stringify({a: [1, 2]})", exception = ex)
  if ex != nil:
    var dumpEx: JSValueRef = nil
    let msg = JSValueToStringCopy(ctx, ex, addr dumpEx)
    echo "failed: ", $msg
    JSStringRelease(msg)
  else:
    var convEx: JSValueRef = nil
    let s = JSValueToStringCopy(ctx, res, addr convEx)
    echo $s # {"a":[1,2]}
    JSStringRelease(s)
```

## [Example 3](https://nimble.eu.org/examples/?example=javascriptcore-1d6963e4c5f47621)

```nim
import javascriptcore

proc addFn(ctx: JSContextRef; function, thisObject: JSObjectRef;
           argumentCount: csize_t; arguments: ptr JSValueRef;
           exception: ptr JSValueRef): JSValueRef {.cdecl.} =
  let args = cast[ptr UncheckedArray[JSValueRef]](arguments)
  var ex: JSValueRef = nil
  let sum = JSValueToNumber(ctx, args[0], addr ex) +
            JSValueToNumber(ctx, args[1], addr ex)
  if ex != nil:
    if exception != nil:
      exception[] = ex
    return nil
  JSValueMakeNumber(ctx, sum)

withGlobalContext(ctx):
  var ex: JSValueRef = nil
  let global = JSContextGetGlobalObject(ctx)
  let key = newJSString("add")
  defer: JSStringRelease(key)
  JSObjectSetProperty(ctx, global, key,
    JSObjectMakeFunctionWithCallback(ctx, key, addFn),
    kJSPropertyAttributeNone, addr ex)
  let res = evalScript(ctx, "add(20, 22)", exception = ex)
  var numEx: JSValueRef = nil
  echo JSValueToNumber(ctx, res, addr numEx) # 42.0
```

## [Example 4](https://nimble.eu.org/examples/?example=javascriptcore-a072bdb4e1ce4448)

```nim
import javascriptcore

withGlobalContext(ctx):
  var def = kJSClassDefinitionEmpty
  def.version = 0
  def.className = "Sentinel"
  let cls = JSClassCreate(addr def)
  defer: JSClassRelease(cls)
  let obj = JSObjectMake(ctx, cls, cast[pointer](0xBEEF))
  JSValueProtect(ctx, obj)
  defer: JSValueUnprotect(ctx, obj)
  assert JSObjectGetPrivate(obj) == cast[pointer](0xBEEF)
  assert JSValueIsObjectOfClass(ctx, obj, cls)
```
