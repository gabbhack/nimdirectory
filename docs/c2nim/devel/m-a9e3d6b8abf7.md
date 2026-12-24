# testsuite/results/message\_type\_support\_struct — c2nim devel

[Version index](https://nimble.eu.org/docs/c2nim/devel/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/message_type_support_struct.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type rosidl\_message\_typesupport\_handle\_function

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/message_type_support_struct.nim#L3) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-a9e3d6b8abf7.html#s-a0f313f0664e)

```nim
type rosidl_message_typesupport_handle_function = proc ( a1: ptr rosidl_message_type_support_t; a2: cstring): ptr rosidl_message_type_support_t
```

```text
Copyright 2015-2016 Open Source Robotics Foundation, Inc.

 Licensed under the Apache License, Version 2.0 (the "License");
 you may not use this file except in compliance with the License.
 You may obtain a copy of the License at

     http://www.apache.org/licenses/LICENSE-2.0

 Unless required by applicable law or agreed to in writing, software
 distributed under the License is distributed on an "AS IS" BASIS,
 WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 See the License for the specific language governing permissions and
 limitations under the License.
```

## type rosidl\_message\_type\_support\_t

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/message_type_support_struct.nim#L19) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-a9e3d6b8abf7.html#s-b98ffd81af1c)

```nim
type rosidl_message_type_support_t {.importc: "rosidl_message_type_support_t", header: "message_type_support_struct.h", bycopy.} = object
```

```text
Contains rosidl message type support data
```
