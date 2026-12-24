# openparser/sql — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SqlTokenKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L33) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-94b0bc9ca898)

```nim
type SqlTokenKind = enum
```

## type SqlLexer

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L44) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-30f5d29c5faa)

```nim
type SqlLexer = object
```

## type QuoteKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L52) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-49b171f16bdd)

```nim
type QuoteKind = enum
```

## type SqlToken

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L55) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-1a0001f10ddc)

```nim
type SqlToken = object
```

## type SqlDriver

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L63) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-ad29b20cdee3)

```nim
type SqlDriver = enum
```

## type SqlFeature

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L66) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-be1b0bd503d8)

```nim
type SqlFeature = enum
```

```text
Capability flags used for strict per-driver validation.
```

## type SqlParser

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L90) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-6295dc6c321e)

```nim
type SqlParser = object
```

## type SqlParseError

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L95) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-7eba986fee44)

```nim
type SqlParseError = object of CatchableError
```

```text
Raised when a syntax error is encountered during SQL parsing.
Contains details about the error location and message.
```

## const invalidToken

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L100) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-7ea9b73068f3)

```nim
const invalidToken = "Invalid token `$1`"
```

## const errorEndOfFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L101) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-f7fe416b134c)

```nim
const errorEndOfFile = "Unexpected EOF while parsing `$1`"
```

## const unexpectedToken

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L102) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-49ff5dee20a0)

```nim
const unexpectedToken = "Unexpected token `$1`"
```

## const unexpectedTokenExpected

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L103) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-43aa766082e5)

```nim
const unexpectedTokenExpected = "Got `$1`, expected $2"
```

## const unexpectedChar

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L104) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-f7cbf5caaf30)

```nim
const unexpectedChar = "Unexpected character `$1`"
```

## proc dialectAllows

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L140) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-68fd33384854)

```nim
proc dialectAllows(d: SqlDriver, f: SqlFeature): bool
```

```text
Strict capability matrix. `generic` allows everything.
```

## proc dialectName

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L166) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-f26331b8ece4)

```nim
proc dialectName(d: SqlDriver): string
```

## proc isReserved

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L173) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-8e3887aa4f24)

```nim
proc isReserved(s: string): bool
```

```text
Case-insensitive reserved keyword check (generic dialect).
```

## proc isReserved

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L180) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-cde3e84f52ba)

```nim
proc isReserved(s: string, d: SqlDriver): bool
```

```text
Dialect-aware reserved keyword check.
```

## proc error

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L225) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-9c918442625e)

```nim
proc error(l: var SqlLexer, msg: string)
```

```text
Raise a lexer error
```

## proc error

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L230) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-d6b3e97bef17)

```nim
proc error(p: var SqlParser, msg: string)
```

## proc advance

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L578) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-036988c574b7)

```nim
proc advance(p: var SqlParser): SqlToken {.discardable.}
```

## proc skipSemiColon

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L585) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-2b5b79d1a540)

```nim
proc skipSemiColon(p: var SqlParser)
```

## proc expectSkip

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L592) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-1ff50f1a6cd0)

```nim
proc expectSkip(p: var SqlParser, kind: SqlTokenKind)
```

## type SqlNodeKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L605) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-48d49093679f)

```nim
type SqlNodeKind = enum
```

## type SqlNode

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L721) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-cfdd37150abe)

```nim
type SqlNode = ref object
  kind*: SqlNodeKind
  strVal*: string
  quote*: QuoteKind
  sons*: seq[SqlNode]
```

## proc newNode

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L732) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-3e831fcb4701)

```nim
proc newNode(k: SqlNodeKind): SqlNode
```

## proc newNode

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L742) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-e1f38b3b64f2)

```nim
proc newNode(k: SqlNodeKind, s: string): SqlNode
```

## proc newNode

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L746) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-c1c812b20a55)

```nim
proc newNode(k: SqlNodeKind, s: string, q: QuoteKind): SqlNode
```

## proc newNode

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L751) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-7c9c5c676273)

```nim
proc newNode(k: SqlNodeKind, sons: seq[SqlNode]): SqlNode
```

## proc len

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L755) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-2e7ad089c83a)

```nim
proc len(n: SqlNode): int
```

## proc \[\]

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L761) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-894c32343838)

```nim
proc `[]`(n: SqlNode; i: int): SqlNode
```

## proc \[\]

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L762) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-ae84bbeec797)

```nim
proc `[]`(n: SqlNode; i: BackwardsIndex): SqlNode
```

## proc add

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L764) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-b0d922e05e8d)

```nim
proc add(father, n: SqlNode)
```

## proc parseInsert

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L772) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-4a8c6da1659c)

```nim
proc parseInsert(p: var SqlParser): SqlNode
```

## proc parseUpdate

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L773) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-d3bc1f23adae)

```nim
proc parseUpdate(p: var SqlParser): SqlNode
```

## proc parseDelete

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L774) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-8fc5760c13f3)

```nim
proc parseDelete(p: var SqlParser): SqlNode
```

## proc parseReplace

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L775) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-a329f8b90c73)

```nim
proc parseReplace(p: var SqlParser): SqlNode
```

## proc parseFunctionCall

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L788) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-b549faca614b)

```nim
proc parseFunctionCall(p: var SqlParser; callee: SqlNode): SqlNode {.discardable.}
```

```text
Parse a function call: callee(arg, ...) and return nkCall where
first son is the callee node and subsequent sons are arguments.
Supports COUNT(*), DISTINCT/ALL modifiers and ordinary expression args.
```

## proc parseInsert

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L1784) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-0d6cb5990683)

```nim
proc parseInsert(p: var SqlParser): SqlNode
```

```text
INSERT with strict per-driver upsert handling:
  PG/SQLite: ON CONFLICT ... DO NOTHING / DO UPDATE SET ...
  MySQL: ON DUPLICATE KEY UPDATE ...
  MySQL/SQLite: REPLACE INTO (via parseReplace)
  SQLite: INSERT OR IGNORE/REPLACE/... INTO
```

## proc parseReplace

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L1948) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-4655b3eb7d31)

```nim
proc parseReplace(p: var SqlParser): SqlNode
```

```text
REPLACE INTO (MySQL, SQLite).
```

## proc parseDelete

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L2004) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-fd0828a3887e)

```nim
proc parseDelete(p: var SqlParser): SqlNode
```

## proc parseCreate

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L2140) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-c45dbe695c80)

```nim
proc parseCreate(p: var SqlParser): SqlNode
```

## proc parseUpdate

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L2363) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-42ec3218de8a)

```nim
proc parseUpdate(p: var SqlParser): SqlNode
```

## proc parseAlterTable

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L2546) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-54dd0cc37921)

```nim
proc parseAlterTable(p: var SqlParser): SqlNode
```

```text
Parse ALTER TABLE ... actions:
Supports:
  ADD [COLUMN] column_def
  DROP [COLUMN] colname [CASCADE|RESTRICT]
  ALTER COLUMN colname SET DEFAULT expr | DROP DEFAULT | SET NOT NULL | DROP NOT NULL | TYPE <datatype>
  RENAME [COLUMN] old TO new   (also RENAME TO new_table)
  ADD CONSTRAINT name <constraint>
```

## proc parseDrop

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L2868) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-dc01d2b31cfa)

```nim
proc parseDrop(p: var SqlParser): SqlNode
```

```text
Parse DROP statements:
  DROP TABLE|TYPE|INDEX|VIEW [IF EXISTS] name [, name ...] [CASCADE|RESTRICT];
```

## proc fromSqlFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L3003) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-54ef1b923233)

```nim
proc fromSqlFile(path: string, sqlDriver: SqlDriver = SqlDriver.generic): SqlNode
```

```text
Parse SQL from a file. The file is read using memfiles for efficiency, and the parser
operates directly on the memory buffer without copying.
```

## proc parseSql

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L3016) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-ff3632e77ab8)

```nim
proc parseSql(input: string, sqlDriver: SqlDriver = SqlDriver.generic): SqlNode
```

```text
Parse SQL from a string input.
```

## proc renderSql

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L3867) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-9a36911597a0)

```nim
proc renderSql(n: SqlNode, upperCase = false, dialect: SqlDriver = SqlDriver.generic): string
```

```text
Converts an SQL abstract syntax tree to its string representation.
`dialect` currently only affects future identifier-quoting choices;
the AST already preserves original quote styles.
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L3875) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-1dea3449b300)

```nim
proc `$`(n: SqlNode): string
```

```text
Convert a SQL AST node back into a SQL string. This is primarily for testing/debugging
to verify that parsing and rendering are consistent.
```

## proc treeRepr

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/sql.nim#L3892) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-cacf0db654be.html#s-522beac17021)

```nim
proc treeRepr(s: SqlNode): string
```

```text
Return a multi-line string representation of the SQL AST tree structure, for
debugging/visualization.
```
