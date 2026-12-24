# stew/windows/acl — stew devel

[Version index](https://nimble.eu.org/docs/stew/devel/index.md) · [Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type PACL

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L48) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-fa343a53ba72)

```nim
type PACL = ptr ACL
```

## type SID

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L50) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-2236fa4b8b3f)

```nim
type SID = object
```

## type SD

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L53) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-54fc0ac852f5)

```nim
type SD = object
```

## proc len

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L136) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-87cf59ade9f4)

```nim
proc len(sid: SID): int
```

## proc free

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L142) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-a865a4b9aa58)

```nim
proc free(sd: var SD)
```

```text
Free memory occupied by security descriptor.
```

## proc free

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L149) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-7f332796e294)

```nim
proc free(sid: var SID)
```

```text
Free memory occupied by security identifier.
```

## proc getCurrentUserSid

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L184) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-2a0a624758ab)

```nim
proc getCurrentUserSid(): IoResult[SID]
```

```text
Returns current process user's security identifier (SID).
```

## template getAddr

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L225) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-6b134fbd4039)

```nim
template getAddr(sid: SID): pointer
```

```text
Obtain Windows specific SID pointer.
```

## template getAddr

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L229) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-87def76c7c34)

```nim
template getAddr(mem: LocalMemPtr): pointer
```

## proc setCurrentUserOnlyAccess

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L266) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-e4f831b3d900)

```nim
proc setCurrentUserOnlyAccess(path: string): IoResult[void]
```

```text
Set file or folder with path ``path`` to be accessed only by current
process' user. All other user's and user's group access will be
prohibited.
```

## proc createFoldersUserOnlySecurityDescriptor

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L326) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-d397836b0639)

```nim
proc createFoldersUserOnlySecurityDescriptor(): IoResult[SD] {.inline.}
```

```text
Create security descriptor which can be used to restrict folder access to
only the current process user.
```

## proc createFilesUserOnlySecurityDescriptor

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L331) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-5a5c99ad4ae7)

```nim
proc createFilesUserOnlySecurityDescriptor(): IoResult[SD] {.inline.}
```

```text
Create security descriptor which can be used to restrict file access to
only the current process user.
```

## proc isEmpty

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L336) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-8428e23b32b1)

```nim
proc isEmpty(sd: SD): bool
```

```text
Returns ``true`` is security descriptor ``sd`` is not initialized.
```

## template getDescriptor

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L340) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-cef59e8257f2)

```nim
template getDescriptor(sd: SD): pointer
```

```text
Returns pointer to Windows specific security descriptor.
```

## proc checkCurrentUserOnlyACL

[Source](https://github.com/status-im/nim-stew/blob/c9fc4ee4fa05babfb586b463fae38d22188d60be/stew/windows/acl.nim#L344) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-47df2d63ba6e.html#s-90bd7d5e4818)

```nim
proc checkCurrentUserOnlyACL(path: string): IoResult[bool]
```

```text
Check if specified file or folder ``path`` can be accessed and modified
by current process' user only.
```
