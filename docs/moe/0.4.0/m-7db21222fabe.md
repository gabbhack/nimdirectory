# moepkg/backup — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type AutoBackupStatus

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L24) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-4f4c0b0b1dc0)

```nim
type AutoBackupStatus = object
  lastBackupTime*: DateTime
```

## proc initAutoBackupStatus

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L27) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-bc8f330932a2)

```nim
proc initAutoBackupStatus(): AutoBackupStatus {.inline.}
```

## proc validateBackupInfoJson

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L46) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-607aac2f97a5)

```nim
proc validateBackupInfoJson(jsonNode: JsonNode): bool
```

## proc getBackupDir

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L52) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-653ca82c67be)

```nim
proc getBackupDir(baseBackupDir, sourceFilePath: Runes): Runes
```

## proc validateBackupFileName

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L69) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-53e1c0cbf227)

```nim
proc validateBackupFileName(filename: string): bool
```

## proc backupDir

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L79) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-3da158d6a09e)

```nim
proc backupDir(baseBackupDir, sourceFilePath: string): string
```

## template isPcFile

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L91) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-6dab8630974b)

```nim
template isPcFile(f: tuple[kind: PathComponent, path: string]): bool
```

## proc getBackupFiles

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L95) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-ff270994a756)

```nim
proc getBackupFiles(baseBackupDir, sourceFilePath: Runes): seq[Runes]
```

## proc backupBuffer

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/backup.nim#L166) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-7db21222fabe.html#s-47c095785f9e)

```nim
proc backupBuffer( bufStatus: BufferStatus, autoBackupSettings: AutoBackupSettings, notificationSettings: NotificationSettings, commandLine: CommandLine, )
```
