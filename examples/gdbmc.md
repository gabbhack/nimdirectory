# gdbmc examples

[gdbmc](https://nimble.eu.org/pkg/gdbmc.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/vycb/gdbmc.nim/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=gdbmc-2169f93354a6da77)

```nim
    block test:
      const filename: string = "test.db"
      let
        db = Open(filename, "n")
      defer: Close(db)

      ## Inserts a key-value pair in the database
      let seqdata = @[("test2", "test2value"), ("test3", "test3value"), ("test4", "test4value"), ("test5", "test5value")]

      for seqitem in seqdata:
        (serr,errl) = Insert(db, seqitem[0], seqitem[1])

      ## Inserts or Updates a key-value pair in the database
      db["test6"] = "test6value"
      value = db["test6"]

      ## Returns of the most recent error encountered when operating on the database dbf
      errl = db.LastError()
      debugEcho "db[test6]=", value, " errl:", $errl

      ## Counts number of records in the database dbf
      let ucnt = db.Count()
      debugEcho "db.Count:", $ucnt

      for pair in db.keyValueIterator():
        stdout.writeLine(pair)

      for key in db.keyIterator():
        stdout.writeLine(key)
```

## [Example 2](https://nimble.eu.org/examples/?example=gdbmc-728dea2d48c641ea)

```nim
    import gdbmc
    from system import quit
    from os import getFileInfo
    from re import re, replace
    from strutils import strip
    from md5 import getMD5

    block:
      let stdin_info = getFileInfo(stdin)
      if stdin_info.id.file == 9:
        echo "Use: cat file.txt|deduplicate"
        quit 1

      const filename: string = "/tmp/dedup-nim.db"
      let
        db = Open(filename, "n")
      defer: Close(db)
      var line = ""
      while stdin.readLine(line):
        line = line.strip.replace(re"(\s+)", " ")
        let md5line = getMD5(line)
        if md5line notin db:
          db[md5line] = ""
          echo line
```
