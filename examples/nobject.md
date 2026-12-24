# nobject examples

[nobject](https://nimble.eu.org/pkg/nobject.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/carpall/nobject/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nobject-68478606f706ebc4)

```nim
# Stack allocation

var s: Object = "Hello"      # new object of type string
echo s                       # Hello, calling $
echo s.getType()             # ocString, where oc means ObjectCode
let x: Object = s of string  # true
s = x                        # changing type at runtime
if x:
  echo "Implicit conversion to bool"
```

## [Example 2](https://nimble.eu.org/examples/?example=nobject-bef9597f79314aa0)

```nim
type
  Person = object
    name: string
    age: uint8

var tmp = Person()
var me: Object = newObject(tmp)

var other = me
other.name = "?"

echo "Recovering name: ", (me as Person).name
assert me != other
```

## [Example 3](https://nimble.eu.org/examples/?example=nobject-3c9eee87a724e621)

```nim
type
  Node = object
    kind: uint8
    value: Object                 # Allowing Node recursion, normally illegal
  DynamicType = object
    node: Object

var dyn = DynamicType(node: null) # null = newObject(ocNull), declared in the module
var node = Node(value: null)
dyn.node = Node(value: newObject(node)) # type recursion
```
