# nimcls examples

[nimcls](https://nimble.eu.org/pkg/nimcls.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/YaDev/NimCLS/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimcls-d506022cfe87d02b)

```nim
import nimcls

Class MyClass:
    var number: int = 12
    var config: string
    method call(self: MyClass) : string {.base.} =
        return "Class"
```

## [Example 2](https://nimble.eu.org/examples/?example=nimcls-8684043c53d8a797)

```nim

let myClassObj = MyClass()
addSingleton(myClassObj)


```

## [Example 3](https://nimble.eu.org/examples/?example=nimcls-2ffa1fefcaf888a7)

```nim

proc run(obj : MyClass = inject(MyClass)) =
    obj.call


```

## [Example 4](https://nimble.eu.org/examples/?example=nimcls-36f3934388d64884)

```nim
import nimcls

Class Parent:
    var value: int = 10
    proc getValue(self: Parent): int =
        return self.value
    method hello(self: Parent) {.base.} =
        echo "Hello!! Parent"

Class Child(Parent):
    proc getNewValue(self: Child): int =
        return self.value + 10
    method hello(self: Child)  =
        echo "Hello!! Child"

proc callHello(classObject: Parent = inject(Parent)) =
    classObject.hello

let createChild = proc(): Child = Child()
addInjector(Parent, createChild)

## prints "Hello!! Child"
callHello()


```

## [Example 5](https://nimble.eu.org/examples/?example=nimcls-b33ca84a59df2ceb)

```nim
import nimcls

# ClassObj is RootObj
Class MyClass ## type MyClass = ref object of ClassObj
Class static NextClass ## type NextClass = object of ClassObj
Class OtherClass(MyClass) ## type MyClass = ref object of MyClass
Class static OtherNextClass(NextClass) ## type OtherNextClass = object of NextClass
Class TryGeneric[K,V] ## type TryGeneric[K,V] = ref object of ClassObj


Class GenericClass[T]:
    var value: T
##
## Translated to:
## type GenericClass[T] 
##    = ref object of ClassObj
##        value: T
```

## [Example 6](https://nimble.eu.org/examples/?example=nimcls-675c7d7be97a5fb6)

```nim
import nimcls

Class Person:
    var name: string
    method hello(self: Person) {.base.} =
        echo "Hello!! my name is " & self.name

let person = Person()
person.name = "Nim Dev"
```

## [Example 7](https://nimble.eu.org/examples/?example=nimcls-cf8ac72920ad4bd2)

```nim
import nimcls

Class static Person:
    var name: string = ""
    proc hello(self: Person) =
        echo "Hello!! my name is " & self.name

let person = Person(name: "Other Name")
# Error: properties cannot be updated
# person.name = "Nim Dev"
```

## [Example 8](https://nimble.eu.org/examples/?example=nimcls-a59254897919c35c)

```nim
import nimcls

# When statement example
Class TryGeneric[T]:
    var value: T
    when T is string:
        var length: int
        var user: string
    when T is int:
        discard
    else:
        var name: string
        

# Case statement example
Class Next:
    var input: string
    switch myChar: char :
    of 'A':
        var aVal: int
    of 'Z':
        var zVal: string
    else:
        var val: float


```

## [Example 9](https://nimble.eu.org/examples/?example=nimcls-d2819b9d8f7f9356)

```nim
import nimcls

Interface IRunner:
    method run(self: IRunner)
    method getFilePath(self: IRunner): string
    method isRunning(self: IRunner): bool
```

## [Example 10](https://nimble.eu.org/examples/?example=nimcls-09313a40c57643f1)

```nim
import nimcls
# Example 1
Class myFinalClass {.final.}

# Example 2
Class NextClass {.requiresInit, borrow: `.`.} :
    var
        name: string
        id: int


```

## [Example 11](https://nimble.eu.org/examples/?example=nimcls-92a4c3eb83629049)

```nim
## only this instance of the class "MyClass" will be used.
let myClassObj = MyClass()
addSingleton(myClassObj)
```

## [Example 12](https://nimble.eu.org/examples/?example=nimcls-921a9b3f3714f932)

```nim
## only this instance of the class "ChildClass" will be used
## but it will be registered as "ParentClass".
## "ChildClass" must be a subclass of  "ParentClass".
let myClassObj = MyClass()
addSingleton(ParentClass, myClassObj)
```

## [Example 13](https://nimble.eu.org/examples/?example=nimcls-6569504de423b466)

```nim
## A procedure that builds an instance of "ChildClass"
proc createChild() : ChildClass =
    let child = ChildClass()
    child.init("configurations")
    return child
## Each time "ChildClass" is injected, "createChild" will be called
## and a new instance will be created
addInjector(createChild)
```

## [Example 14](https://nimble.eu.org/examples/?example=nimcls-6c027d49bf95d6b8)

```nim
## A procedure that builds an instance of "ChildClass"
proc createChild() : ChildClass =
    let child = ChildClass()
    child.init("configuration")
    return child
## Each time "ParentClass" is injected, "createChild" will be called
## and a new instance will be created
## "ChildClass" must be a subclass of  "ParentClass".
addInjector(ParentClass , createChild)
```

## [Example 15](https://nimble.eu.org/examples/?example=nimcls-e2e834188d9dd172)

```nim
## A procedure that has a parameter of type "ChildClass" 
proc runChild(child: ChildClass = inject(ChildClass) ) =
    child.run


```

## [Example 16](https://nimble.eu.org/examples/?example=nimcls-9be9368489ed1ed4)

```nim
Class static User:
    var tools : Tools

let user = User(tools: inject(Tools))
```

## [Example 17](https://nimble.eu.org/examples/?example=nimcls-a43d082490cb6fa5)

```nim
## A procedure that makes inject call
proc runChild() =
    let child = inject(ChildClass)
    child.run


```

## [Example 18](https://nimble.eu.org/examples/?example=nimcls-2e317ab4561912f9)

```nim
# causes a syntax error !?!? 
Class MyClass*:
   var me: string
```

## [Example 19](https://nimble.eu.org/examples/?example=nimcls-8d6a68fd2d54fb39)

```nim
# Exported and Runs!
Class *MyClass:
  var me: string
```

## [Example 20](https://nimble.eu.org/examples/?example=nimcls-dba6e8ccdc57f6c7)

```nim
# All classes are subclasses of "ClassObj"
Class MyClass*(ClassObj):
   var me: string
```

## [Example 21](https://nimble.eu.org/examples/?example=nimcls-2b7ee994667e864e)

```nim
# Not working, it will call the child object 'init' method 
child.super.init

# Works, it will call the super class method
procCall child.super.init
```
