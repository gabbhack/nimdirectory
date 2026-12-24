# ormin examples

[ormin](https://nimble.eu.org/pkg/ormin.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/Araq/ormin/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=ormin-03feaffc764a9991)

```nim
import ormin/db_utils

const schema = staticLoad("model.sql")

db.createTable(schema)
db.createTable(schema, "quoted table")
db.dropTable(schema)
db.dropTable(schema, "quoted table")
```

## [Example 2](https://nimble.eu.org/examples/?example=ormin-8cb94dbf47503017)

```nim
import ../ormin
importModel(DbBackend.sqlite, "model_sqlite", includeStatic = true)

db.createTable(sqlSchema)
db.dropTable(sqlSchema, "tb_timestamp")
```

## [Example 3](https://nimble.eu.org/examples/?example=ormin-3ff7a9173f0761b3)

```nim
import ../ormin
importModel(DbBackend.sqlite, "model_sqlite")
let db {.global.} = open(":memory:", "", "", "")
```

## [Example 4](https://nimble.eu.org/examples/?example=ormin-603808f8408883ef)

```nim
import postgres
import ../ormin
importModel(DbBackend.postgre, "model_postgre")
let db {.global.} = open("localhost", "user", "password", "dbname")
```

## [Example 5](https://nimble.eu.org/examples/?example=ormin-9d59c5ea6f7ff1be)

```nim
# Select recent rows from a Messages table with a Nim parameter
let recentMessages = query:
  select Messages(content, creation, author)
  orderby desc(creation)
  limit ?maxMessages

# Insert using Nim and JSON parameters
let payload = %*{"dt2": %*"2023-10-01T00:00:00Z"}
query:
  insert tb_timestamp(dt1 = ?dt1, dt2 = %payload["dt2"])

# Upsert on conflict (SQLite/PostgreSQL)
query:
  insert tb_nullable(id = ?id, note = ?note)
  onconflict(id)
  doupdate(note = ?note)

# Conditional upsert update
query:
  insert tb_nullable(id = ?id, note = ?note)
  onconflict(id)
  doupdate(note = ?note)
  where note != ?note

# Ignore duplicates
query:
  insert tb_nullable(id = ?id, note = ?note)
  onconflict(id)
  donothing()

# Note: plain INSERT ... VALUES does not support `where`; use `onconflict(...)+doupdate(...)+where ...`

# Explicit join with filter
let rows = query:
  select Post(author)
  leftjoin Person(name) on author == id
  where id == ?postId

# Automatic join generated from foreign keys
let postsWithAuthors = query:
  select Post(title)
  join Author(name)
  where author.name == ?userName

# DISTINCT queries and COUNT(DISTINCT ...)
let authorIds = query:
  select `distinct` Post(author)
let authorCount = query:
  select Post(count(distinct author))

# NULL predicates use `nil` or `null`
let unassigned = query:
  select Ticket(id)
  where assignee == nil

# Pattern matching uses backticked infix operators
let matchingPeople = query:
  select Person(id, name)
  where name `like` ?"john%"

# EXISTS / NOT EXISTS subqueries
let peopleWithPosts = query:
  select Person(id)
  where exists(select Post(id) where author == ?personId)

# CTEs use with cteName(select ...)
let recentAuthors = query:
  with recent(select Post(id, author) where id <= 3)
  select recent(author)

# Window functions use over(expr, ...)
let rankedPosts = query:
  select Post(author, id, over(row_number(), partitionby(author), orderby(id)) as rn)

# Set operations can be written inline between select queries
let mergedIds = query:
  select Person(id) where id <= 2
  union
  select Person(id) where id >= 4

# Multiple joins with pagination
let page = query:
  select Post(title)
  join Person(name) on author == id
  join Category(title) on category == id
  orderby desc(post.creation)
  limit 5 offset 10

# Vendor-specific function via raw SQL splice
query:
  update Users(lastOnline = !!"DATETIME('now')")
  where id == ?userId
```

## [Example 6](https://nimble.eu.org/examples/?example=ormin-45557deeaeea6249)

```nim
# Sequence of tuples
let threads = query:
  select thread(id, name)

# Sequence of simple Nim types
let ids = query:
  select thread(id)

# JSON result
let threadJson = query:
  select thread(id, name)
  produce json

# Force Nim tuple even if `produce json` was used earlier
let threadNim = query:
  select thread(id, name)
  produce nim
```

## [Example 7](https://nimble.eu.org/examples/?example=ormin-19067a85a6b54900)

```nim
# Single value returning
let newId = query:
  insert thread(name = ?"topic")
  returning id

# Single row value returning when limit is a const `1`
let newId = query:
  select thread(name = ?"topic")
  orderby desc(trhead.id)
  limit 1
```

## [Example 8](https://nimble.eu.org/examples/?example=ormin-79fb828a0134959f)

```nim
let n = 1
let newId = query:
  select thread(name = ?"topic")
  orderby desc(trhead.id)
  limit ?n


```

## [Example 9](https://nimble.eu.org/examples/?example=ormin-34067738ec04bb78)

```nim
type
  ThreadSummary = object
    id: int
    title: string

let threads = query(ThreadSummary):
  select thread(id, name as title)
  orderby id
```

## [Example 10](https://nimble.eu.org/examples/?example=ormin-51f2e80a9c40018e)

```nim
let names = query(string):
  select thread(name)
```

## [Example 11](https://nimble.eu.org/examples/?example=ormin-d46233a46f9cf6ac)

```nim
let thread = query(ThreadSummary):
  select thread(id, name as title)
  where id == ?threadId
  limit 1
```

## [Example 12](https://nimble.eu.org/examples/?example=ormin-2333ccad0d012e07)

```nim
import ormin/query_hooks

type
  TitleLength = distinct int

  ThreadTitleSize = object
    id: int
    title: TitleLength

proc fromQueryHook*(val: var TitleLength, value: string) =
  val = TitleLength(value.len)

let rows = query(ThreadTitleSize):
  select thread(id, name as title)
```

## [Example 13](https://nimble.eu.org/examples/?example=ormin-80c7472979df5a1b)

```nim
type
  NullableTitle = distinct string

proc fromQueryHook*(val: var NullableTitle, value: DbValue[string]) =
  if value.isNull:
    val = NullableTitle("<untitled>")
  else:
    val = NullableTitle(value.value)
```

## [Example 14](https://nimble.eu.org/examples/?example=ormin-f9abc0b9f10a43da)

```nim
import json
let payload = %*{"id": %*1, "meta": %*{"tags": %*["nim", "orm"]}}

# Use JSON in WHERE clause
let rows = query:
  select post(id, title)
  where id == %payload["id"]
  produce json

# Insert a row using JSON fields
query:
  insert post(id = %payload["id"], title = %payload["title"], info = %payload["meta"])
```

## [Example 15](https://nimble.eu.org/examples/?example=ormin-e6c2574a48e1b49e)

```nim
query:
  update users(lastOnline = !!"DATETIME('now')")
  where id == ?userId
```

## [Example 16](https://nimble.eu.org/examples/?example=ormin-265d8df4fb9b9791)

```nim
proc substr(s: string; start, length: int): string {.importSql.}

let name = "foo"
let rows = query:
  select tb_string(substr(typstring, 1, 5))
  where substr(typstring, 1, 5) == ?name
```

## [Example 17](https://nimble.eu.org/examples/?example=ormin-5d0f215b1ed90310)

```nim
# Commit on success
transaction:
  query:
    insert person(id = ?(1), name = ?"alice", password = ?"p", email = ?"a@x", salt = ?"s", status = ?"ok")
  query:
    update thread(views = views + 1)
    where id == ?(42)

# Rollback on error
let ok = tryTransaction:
  query:
    insert person(id = ?(2), name = ?"bob", password = ?"p", email = ?"b@x", salt = ?"s", status = ?"ok")
  # Primary key violation => entire block is rolled back, ok = false
  query:
    insert person(id = ?(2), name = ?"duplicate", password = ?"p", email = ?"d@x", salt = ?"s", status = ?"x")

# Nested transactions via savepoints
transaction:
  query:
    insert person(id = ?(3), name = ?"carol", password = ?"p", email = ?"c@x", salt = ?"s", status = ?"ok")
  let innerOk = tryTransaction:
    # This will fail and roll back to the savepoint
    query:
      insert person(id = ?(3), name = ?"duplicate", password = ?"p", email = ?"d@x", salt = ?"s", status = ?"x")
  doAssert innerOk == false
  # Continue outer transaction normally
```

## [Example 18](https://nimble.eu.org/examples/?example=ormin-25e3338162b11f13)

```nim
createProc postsByAuthor:
  select post(id, title)
  where author == ?userId

let posts = db.postsByAuthor(userId)
```

## [Example 19](https://nimble.eu.org/examples/?example=ormin-5d49ad40518126a0)

```nim
createIter postsIter:
  select post(id, title)
  where author == ?userId

for row in db.postsIter(userId):
  echo row.title
```

## [Example 20](https://nimble.eu.org/examples/?example=ormin-34564a4fccd954fd)

```nim
proc loadUser(db: DbConn; userId: int): User =
  let row = query:
    select user(id, name, email)
    where id == ?userId
    limit 1

  User(id: row.id, name: row.name, email: row.email)
```

## [Example 21](https://nimble.eu.org/examples/?example=ormin-9afc07115fca3d24)

```nim
discard db.getValue(sql"select setval('antibot_id_seq', 10, false)")
```
