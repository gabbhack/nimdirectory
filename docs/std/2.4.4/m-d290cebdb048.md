# std/files — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc getFilePermissions

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L17) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-0eaa0c466e0c)

```nim
proc getFilePermissions(filename: Path): set[FilePermission] {.inline, tags: [ReadDirEffect].}
```

```text
Retrieves file permissions for `filename`.

`OSError` is raised in case of an error.
On Windows, only the ``readonly`` flag is checked, every other
permission is available in any case.

See also:
* `setFilePermissions proc`_
```

## proc setFilePermissions

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L28) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-b8264f05eb5e)

```nim
proc setFilePermissions(filename: Path, permissions: set[FilePermission], followSymlinks = true)
```

## proc fileExists

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L47) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-95d1c57a52fe)

```nim
proc fileExists(filename: Path): bool {.inline, tags: [ReadDirEffect], sideEffect.}
```

```text
Returns true if `filename` exists and is a regular file or symlink.

Directories, device files, named pipes and sockets return false.
```

## proc tryRemoveFile

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L53) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-fce07cf872c4)

```nim
proc tryRemoveFile(file: Path): bool {.inline, tags: [WriteDirEffect].}
```

```text
Removes the `file`.

If this fails, returns `false`. This does not fail
if the file never existed in the first place.

On Windows, ignores the read-only attribute.

See also:
* `removeFile proc`_
```

## proc removeFile

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L65) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-974f4923c303)

```nim
proc removeFile(file: Path) {.inline, tags: [WriteDirEffect].}
```

```text
Removes the `file`.

If this fails, `OSError` is raised. This does not fail
if the file never existed in the first place.

On Windows, ignores the read-only attribute.

See also:
* `removeDir proc <dirs.html#removeDir>`_
* `moveFile proc`_
* `tryRemoveFile proc`_
```

## proc moveFile

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L79) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-c0f6fd788987)

```nim
proc moveFile(source, dest: Path) {.inline, tags: [ReadDirEffect, ReadIOEffect, WriteIOEffect].}
```

```text
Moves a file from `source` to `dest`.

Symlinks are not followed: if `source` is a symlink, it is itself moved,
not its target.

If this fails, `OSError` is raised.
If `dest` already exists, it will be overwritten.

Can be used to `rename files`:idx:.

See also:
* `moveDir proc <dirs.html#moveDir>`_
* `removeFile proc`_
```

## proc copyFile

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L96) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-91f66cc53627)

```nim
proc copyFile(source, dest: Path; options = cfSymlinkFollow; bufferSize = 16_384) {.inline, tags: [ReadDirEffect, ReadIOEffect, WriteIOEffect].}
```

```text
Copies a file from `source` to `dest`, where `dest.parentDir` must exist.

On non-Windows OSes, `options` specify the way file is copied; by default,
if `source` is a symlink, copies the file symlink points to. `options` is
ignored on Windows: symlinks are skipped.

If this fails, `OSError` is raised.

On the Windows platform this proc will
copy the source file's attributes into dest.

On other platforms you need
to use `getFilePermissions`_ and
`setFilePermissions`_
procs
to copy them by hand (or use the convenience `copyFileWithPermissions
proc`_),
otherwise `dest` will inherit the default permissions of a newly
created file for the user.

If `dest` already exists, the file attributes
will be preserved and the content overwritten.

On OSX, `copyfile` C api will be used (available since OSX 10.5) unless
`-d:nimLegacyCopyFile` is used.

`copyFile` allows to specify `bufferSize` to improve I/O performance.

See also:
* `copyFileWithPermissions proc`_
```

## proc copyFileWithPermissions

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L129) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-b92f23a5128b)

```nim
proc copyFileWithPermissions(source, dest: Path; ignorePermissionErrors = true, options = cfSymlinkFollow) {.inline.}
```

```text
Copies a file from `source` to `dest` preserving file permissions.

On non-Windows OSes, `options` specify the way file is copied; by default,
if `source` is a symlink, copies the file symlink points to. `options` is
ignored on Windows: symlinks are skipped.

This is a wrapper proc around `copyFile`_,
`getFilePermissions`_ and `setFilePermissions`_
procs on non-Windows platforms.

On Windows this proc is just a wrapper for `copyFile proc`_ since
that proc already copies attributes.

On non-Windows systems permissions are copied after the file itself has
been copied, which won't happen atomically and could lead to a race
condition. If `ignorePermissionErrors` is true (default), errors while
reading/setting file attributes will be ignored, otherwise will raise
`OSError`.

See also:
* `copyFile proc`_
```

## proc copyFileToDir

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/std/files.nim#L156) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-d290cebdb048.html#s-c630871f44e0)

```nim
proc copyFileToDir(source, dir: Path, options = cfSymlinkFollow; bufferSize = 16_384) {.inline.}
```

```text
Copies a file `source` into directory `dir`, which must exist.

On non-Windows OSes, `options` specify the way file is copied; by default,
if `source` is a symlink, copies the file symlink points to. `options` is
ignored on Windows: symlinks are skipped.

`copyFileToDir` allows to specify `bufferSize` to improve I/O performance.
```
