# flysystem examples

[flysystem](https://nimble.eu.org/pkg/flysystem.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/openpeeps/flysystem/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=flysystem-dde98c5f762d4684)

```nim
import flysystem

# the root is resolved at runtime (env var, config key, ...)
let d = newLocalDriver(getCurrentDir() / "uploads")

d.write("hello.txt", "Hello, World!")
echo d.read("hello.txt")      # "Hello, World!"
echo d.exists("hello.txt")    # true
```

## [Example 2](https://nimble.eu.org/examples/?example=flysystem-7dfe9c059f5b9d67)

```nim
import flysystem

let d = newLocalDriver("/srv/storage")

# write / read
d.write("notes.txt", "buy milk")
echo d.read("notes.txt")      # "buy milk"

# move & copy
d.move("notes.txt", "archive/notes.txt")   # parent dirs are created
d.copy("archive/notes.txt", "notes.bak")

# delete
d.delete("notes.bak")
echo d.exists("notes.bak")    # false
```

## [Example 3](https://nimble.eu.org/examples/?example=flysystem-b8e9c65002781f95)

```nim
d.makeDir("assets/images")     # creates parent dirs too

d.copyDir("assets", "backup")  # recursive copy
d.moveDir("backup", "old")     # recursive move

# by default deleteDir refuses to remove non-empty directories
d.deleteDir("old")             # StorageError: Directory not empty
# pass force = true to remove recursively
d.deleteDir("old", force = true)

d.touch("empty.txt")           # create an empty file (or bump its mtime)
```

## [Example 4](https://nimble.eu.org/examples/?example=flysystem-c5904bfdf1bcba76)

```nim
# writes are private (0o600) by default
d.write("secret.txt", "top secret")

# ...or explicitly public (0o644)
d.write("public.txt", "hi", visPublic)

echo d.visibility("secret.txt")   # visPrivate
d.setVisibility("secret.txt", visPublic)

# POSIX-only direct permission/owner control
d.chmod("secret.txt", 0o600)      # set permission bits
# chown requires an `import std/posix` and appropriate privileges
d.chown("secret.txt", getuid().int, getgid().int) # set uid / gid
```

## [Example 5](https://nimble.eu.org/examples/?example=flysystem-13de3b1204732d0b)

```nim
let m = d.metadata("notes.txt")
echo m.path                        # "notes.txt" (root-relative)
echo m.size                        # 9
echo m.lastModified                # Time
echo m.isDir                       # false

echo d.size("notes.txt")           # 9 (int64, via metadata)
echo d.lastModified("notes.txt")   # Time (via metadata)
echo d.checksum("notes.txt")       # "e194f103..." (md5 hex)
echo d.mimeType("notes.txt")       # "text/plain"

# list the contents of a directory (recursively or not)
for item in d.list("assets", recursive = true):
  echo item.path
```

## [Example 6](https://nimble.eu.org/examples/?example=flysystem-b9297f8f23004b0f)

```nim
# append text
d.append("log.txt", "line1\n")
d.append("log.txt", "line2\n")

# stream the contents of an open file handle
var src = open("localfile.bin", fmRead)
d.writeStream("stored.bin", src)
src.close()

# append a stream to an existing file
src = open("localfile.bin", fmRead)
d.appendStream("log.bin", src)
src.close()

# read a file as a memory-mapped stream (great for large files)
var mf = d.readStream("stored.bin")
echo mf.size
defer: mf.close()

# ...or with std/streams instead of memfiles (compile with
# -d:features.flysystem.useStdStreams, e.g. nimble testStreams):
# var s = d.readStream("stored.bin")
# echo s.readAll()
# s.close()   # always required, even for empty files
```

## [Example 7](https://nimble.eu.org/examples/?example=flysystem-4ff8c2ae86e47ad8)

```nim
# readLines memory-maps the file and reuses a single buffer, so no
# allocations happen per line. The yielded string is only valid until
# the next iteration — copy it if you need to keep it.
for line in d.readLines("huge.log"):
  if "error" in line:
    echo line
```

## [Example 8](https://nimble.eu.org/examples/?example=flysystem-3e6627da64265093)

```nim
d.createSymlink("latest.txt", "releases/v1.0.txt")  # target must stay in the root
echo d.isSymlink("latest.txt")   # true
echo d.readLink("latest.txt")    # "releases/v1.0.txt"
```

## [Example 9](https://nimble.eu.org/examples/?example=flysystem-bd66c9ddc2cb30f9)

```nim
# run a block while holding an exclusive lock on a file (POSIX)
d.withLock("counter.txt"):
  # only one writer at a time
  let n = parseInt(d.read("counter.txt"))
  d.write("counter.txt", $(n + 1))
```

## [Example 10](https://nimble.eu.org/examples/?example=flysystem-0a36a831d5231141)

```nim
# returns paths relative to the root
echo d.search("*.png")          # @["icon.png", "logo.png"]
echo d.search("cache/*.log")    # @["cache/run.log"]
```

## [Example 11](https://nimble.eu.org/examples/?example=flysystem-8e5344e65cd6fa5a)

```nim
let du = d.diskUsage()          # POSIX-only
echo "free: ", du.free, " bytes of ", du.total
```

## [Example 12](https://nimble.eu.org/examples/?example=flysystem-b999cc09f1289001)

```nim
import std/asyncdispatch
import flysystem/local_async   # opt-in, alongside `import flysystem`

let ad = newAsyncLocalDriver("/srv/storage")

proc main() {.async.} =
  await ad.write("hello.txt", "hi")
  echo await ad.read("hello.txt")      # "hi"
  echo await ad.size("hello.txt")      # 2 (via metadata)
  echo await ad.readLines("log.txt")   # @["line1", "line2"]
  await ad.copyDir("assets", "backup")

waitFor main()
```

## [Example 13](https://nimble.eu.org/examples/?example=flysystem-462b441bf940ff34)

```nim
let fs = newFilesystem()
fs.addDisk("local", newLocalDriver("/tmp/local"))
fs.addDisk("cache", newLocalDriver("/tmp/cache"))

fs.write("hello.txt", "hi")              # default disk
echo fs.read("hello.txt")                # "hi"
echo fs.exists("hello.txt")              # true
fs.delete("hello.txt")

# switch disks on the fly
fs.disk("cache").write("cached.json", "{}")
echo fs.disk("cache").read("cached.json")
```

## [Example 14](https://nimble.eu.org/examples/?example=flysystem-4cf978e8d7ec0e07)

```nim
try:
  d.read("missing.txt")
except StorageError as e:
  echo e.msg   # "Failed to read 'missing.txt': ..."

# every driver is sandboxed: nothing can escape the root.
# containment is enforced by construction, not by checking strings: each path
# component is opened with openat through a held parent descriptor, symlinks
# fail loudly instead of being followed silently, and a link is followed only
# when its resolved target stays inside the drive (absolute targets are
# refused outright). prefix-sharing siblings (root-backup beside root) and
# outward links are both refused; inward links resolve transparently.
try:
  d.write("../evil.txt", "nope")
except StorageError as e:
  echo e.msg   # "Path traversal detected: ../evil.txt"

# note on strength: this closes every static-layout escape with zero gap
# (verification and opening are the same syscall chain). against an attacker
# concurrently renaming directories mid-operation it is the strongest
# construction available without kernel openat2(RESOLVE_IN_ROOT), which only
# Linux has. on non-POSIX platforms containment falls back to a lexical
# separator-boundary check, which closes prefix confusion but not symlinks.
```

## [Example 15](https://nimble.eu.org/examples/?example=flysystem-3d8c7431bc42ce41)

```nim
import flysystem

# a policy layer wraps any driver and rejects violating operations
# with a FilesystemPolicyError (a subtype of StorageError)
let d = newLocalDriver("/srv/uploads")

let rules = PolicyRules(
  readOnly: false,                 # deny all mutating operations
  maxFileSize: 10 * 1024 * 1024,   # 10 MB per file (0 = unlimited)
  maxPathLength: 255,              # max path chars (0 = unlimited)
  maxDepth: 8,                     # max path segments (0 = unlimited)
  denyHiddenFiles: true,           # block ".foo" files and filter listings
  allowedExtensions: @["png", "jpg", "txt"],
  allowedMimeTypes: @["image/png", "image/jpeg", "text/plain"])

let secure = newFilesystemPolicy(d, rules)

try:
  secure.write("evil.exe", "...")  # blocked by allowedExtensions
except FilesystemPolicyError as e:
  echo e.rule          # "allowedExtensions"
  echo e.operation     # "write"

# attach a policy to a disk on the Filesystem facade
let fs = newFilesystem()
fs.addDisk("uploads", d, rules)
fs.disk("uploads").write("photo.jpg", "...")   # ok
try:
  fs.disk("uploads").write("payload.bin", "...")  # blocked
except FilesystemPolicyError as e:
  echo e.rule           # "allowedExtensions" (".bin" is not allowlisted)

# bypass the policy when you really need the raw driver
fs.rawDisk("uploads").write("internal.bin", "...")
```
