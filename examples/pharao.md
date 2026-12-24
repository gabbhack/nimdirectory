# pharao examples

[pharao](https://nimble.eu.org/pkg/pharao.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/capocasa/pharao/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=pharao-6e7bb2bee8222a45)

```nim
# /var/www/hello.nim
echo "Hello, ancient world!"
```

## [Example 2](https://nimble.eu.org/examples/?example=pharao-72a3c68add887bbd)

```nim
# /var/www/rando.nim
import std/random

randomize()

body.add "I'm a rando.\n\n"
body.add $rand(10000)
body.add "\n"
```

## [Example 3](https://nimble.eu.org/examples/?example=pharao-00180dc2fa14736a)

```nim
#? stdtmpl
## /var/www/scf.nim
# import std/random
# let r = random(10000)
I'm a rando.

$r
```

## [Example 4](https://nimble.eu.org/examples/?example=pharao-fb2f80f5e97bddc4)

```nim
# /var/www/template.nim
import std/random, nimja/parser
randomize()

let battleCry = ["Hee", "Hoo", "Haa-ya"].sample
compileTemplateStr """
I'm a Nimja

{{ battleCry }}!
"""
```

## [Example 5](https://nimble.eu.org/examples/?example=pharao-ff55bed9a8bf2aaa)

```nim
# /var/www/yowzy.nim
headers["Content-Type"] = "text/plain"
body = "Yowzy\n"
code = 409
```

## [Example 6](https://nimble.eu.org/examples/?example=pharao-2df7aec1d039912a)

```nim
# /var/www/query.nim
body.add request.queryParams.getOrDefault("a", "empty") & "\n"
```

## [Example 7](https://nimble.eu.org/examples/?example=pharao-60e6f75fc8f34802)

```nim
$ curl localhost:2347/query.nim?a=b
b
```

## [Example 8](https://nimble.eu.org/examples/?example=pharao-6a0017a812bad9f2)

```nim
# /var/www/actions.nim
if "foo" in request.queryParams:
  echo "Foo"
elif "bar" in request.queryParams"
  echo "Bar"
else:
  code = 404
  echo "Not found"


```

## [Example 9](https://nimble.eu.org/examples/?example=pharao-713006bb70727506)

```nim
# /var/www/form.nim
let params = request.body.parseSearch:
echo params.getOrDefault("foo", "-")
```

## [Example 10](https://nimble.eu.org/examples/?example=pharao-7e4b83db41950d47)

```nim
# /var/www/multi.nim
for m in request.decodeMultipart:
  if m.data.isSome:
    let (a, z) = m.data.get
    body.add request.body[a..z]
    body.add "\n"
```

## [Example 11](https://nimble.eu.org/examples/?example=pharao-e9b25045ff195354)

```nim
# /var/www/json.nim
import std/json
headers["Content-Type"] = "application/json"

if request.httpMethod == "POST":
  let j = request.body.parseJson
  echo j{"foo"}.getStr()
else:
  let j = %* { "foo" : "bar" }
  echo j
```

## [Example 12](https://nimble.eu.org/examples/?example=pharao-87e9bf24c6baf474)

```nim
# /var/www/stayingalive.nim
import os, times
body = "done " & $now() & "\n"
let f = open("/tmp/later.log", fmWrite)
respond()
sleep 1000
f.writeLine($now() & " is one second after the request!\n")
f.close
body = "blackhole"  # this doesn't do anything any more
```

## [Example 13](https://nimble.eu.org/examples/?example=pharao-d2f350159b7d73df)

```nim
# /var/www/error.nim

body = """
<h1> $1 </h1>
<p>That's a $2.</p>
""" % [$code, if code == 404: "shame about the link" else: "our fault"]
```

## [Example 14](https://nimble.eu.org/examples/?example=pharao-b8016f90b70b55fd)

```nim
# /var/www/error.nim, minimal but styled
body = "<style>body{font-family:sans-serif}</style>" & body
```

## [Example 15](https://nimble.eu.org/examples/?example=pharao-9b6a6e5ebc004686)

```nim
# /var/www/this.nim

echo "this"

include that
```

## [Example 16](https://nimble.eu.org/examples/?example=pharao-d106836075aa2bf6)

```nim
# /var/www/that.nim

echo "that"
```

## [Example 17](https://nimble.eu.org/examples/?example=pharao-86a422250e74bca4)

```nim
# /var/www/handler.nim

include templates
echo templates("hot reload")
```

## [Example 18](https://nimble.eu.org/examples/?example=pharao-011e5a6f9e13e6dd)

```nim
# /var/www/templates.nim

#? stdtmpl
#proc templates(x: string): string =
<b>$x</b>
```

## [Example 19](https://nimble.eu.org/examples/?example=pharao-c6e55c0c0db894c4)

```nim
# /var/www/imp.nim
import imped
foo()
```

## [Example 20](https://nimble.eu.org/examples/?example=pharao-6fcb14619dc3caa2)

```nim
# /var/www/imped.nim
import pharao/tools
proc foo*() =
  echo "I was imported!!!\n"
```

## [Example 21](https://nimble.eu.org/examples/?example=pharao-f2876d8e8a7c5bdc)

```nim
# /var/www/iimport.nim

import importme


```

## [Example 22](https://nimble.eu.org/examples/?example=pharao-cd7b3c794fc9a6f4)

```nim
# /var/www/importme.nim

proc foo() =
  echo "foo"

# no side effects here, just definitions


```

## [Example 23](https://nimble.eu.org/examples/?example=pharao-aa41af94dd1b87ec)

```nim
# /var/app/importme2.nim

# /var/app could be any directory that is not in the web root

# side effect here
echo "foobar fuz buz"


```

## [Example 24](https://nimble.eu.org/examples/?example=pharao-4c44e7acc8a4417e)

```nim
# /var/www/iimport2.nim

import ../app/importme2"


```

## [Example 25](https://nimble.eu.org/examples/?example=pharao-1e98e5408eb323f2)

```nim
# /var/www/badidea.nim
import pharao/tools
echo "sensitive user data"


```

## [Example 26](https://nimble.eu.org/examples/?example=pharao-2515f78d46264f59)

```nim
# /var/www/importer3.nim

if request.headers.getOrDefault("Authorization", "") != "Bearer my-secure-token":
  code = 401
  body = "unauthorized"
  return

import badidea


```

## [Example 27](https://nimble.eu.org/examples/?example=pharao-c28ae8f955c3c290)

```nim
$ curl localhost:2347/importer3.nim
unauthorized
$ curl localhost:2347/badidea.nim
sensitive user data
$ # whoops
```

## [Example 28](https://nimble.eu.org/examples/?example=pharao-873b7e1da3e5031a)

```nim
# /var/www/persist.nim

proc calculate(): int =
  # stand-in for something that takes a while 
  2 + 2 

let num {.global.} = calculate()  # calculate is only run once

body = $num


```

## [Example 29](https://nimble.eu.org/examples/?example=pharao-d402d1eaf40332f1)

```nim
import limdb

let db {.global.} = initDb("foo.db")

db["text"].add(".")  # this is both in-memory and on disk now
body = db["text"]


```

## [Example 30](https://nimble.eu.org/examples/?example=pharao-aafa5fdc88c0dbd2)

```nim
import db_connector/db_sqlite, random
randomize()
var data = "asdf"
data.shuffle()

# can't do this, has to be on two lines
# var db {. threadvar .} = open("foo.db", "", "", "")
var db {. threadvar .}: DbConn
db = open("foo.db", "", "", "")

db.exec sql" INSERT INTO foo (foo) VALUES (?) ", data

headers["Content-Type"] = "text/tsv"
for row in db.fastRows sql" SELECT * FROM foo":
  echo row[0], "\t", row[1]
```

## [Example 31](https://nimble.eu.org/examples/?example=pharao-be852edb6fd5dc98)

```nim
# /var/www/initdb-av0k2ja15v2347rbwchexz48.nim
# obscure URL is a crude but workable authentication method

import db_connector/db_sqlite, strutils

var db {.threadvar.}: DbConn

db = open(`"foo.db", "", "", "")

let version = try:
  parseInt(db.getValue sql"SELECT version FROM version")
except DbError:
  db.exec sql" PRAGMA journal_mode=WAL "
  db.exec sql" PRAGMA busy_timeout = 30000 "
  0

db.exec sql" BEGIN "

if version < 1:
  # use sqlite's fast-and-practical mode
  # this is good enough for most web app needs

  # create tables
  db.exec sql" CREATE TABLE version (version INT) "
  db.exec sql" INSERT INTO version (version) VALUES (0) "
  db.exec sql" CREATE TABLE IF NOT EXISTS foo (id INTEGER PRIMARY KEY AUTOINCREMENT, foo string) "

db.exec sql"UPDATE version SET version=1"

db.exec sql" COMMIT "



```

## [Example 32](https://nimble.eu.org/examples/?example=pharao-0f649ecdad501364)

```nim
# /var/www/types.nim
type
  FooObj = object
    bar: int
  Foo = ref FooObj

var foo = Foo(bar: 123)

body.add $foo.bar
body.add "\n"
```

## [Example 33](https://nimble.eu.org/examples/?example=pharao-b37ec5a0e46a9a84)

```nim
# /var/www/onlytypes.nim
type
  FooObj* = object
    bar*: int
  Foo* = ref FooObj
```

## [Example 34](https://nimble.eu.org/examples/?example=pharao-68c6cc05a8319c52)

```nim
# /var/www/imptypes.nim
import onlytypes

var foo = Foo(bar: 123)

body.add $foo.bar
body.add "\n"


```

## [Example 35](https://nimble.eu.org/examples/?example=pharao-1db15a9980ce9b87)

```nim
# /var/www/collect.nim
import times, uri, sequtils,tables
if request.httpMethod == "POST":
  let f = open("/tmp/collect.tsv", fmAppend)
  let vars = request.body.decodeQuery.toSeq.toTable
  f.writeLine($now(),vars.getOrDefault("name", "-"), vars.getOrDefault("email", "-"))
  f.close
  code = 302
  headers["Set-Cookie"]="OnetimeMessage=Thank you, your email address " & vars["email"] & " was collected."
  headers["Location"] = request.path
  body = "redir"
else:
  body = """
<!DOCTYPE html>
<form method="post" action="">
  <script>
  (function () {
    // read cookie
    var onetimeMessage = (document.cookie + ";").match(/OnetimeMessage=(.*);/)[1]
    console.log(onetimeMessage)
    if (onetimeMessage) {
      document.currentScript.insertAdjacentHTML("afterend", "<p>"+onetimeMessage+"</p>")
      document.cookie = "OnetimeMessage=; expires=Thu, 01 Jan 1970 00:00:00 UTC;" // Remove cookie
    }
  })()
  </script>
  <legend>
    Please type in your name and email address
  </legend>
  <input type="Name" name=name placeholder="Name">
  <input type="text" name=email placeholder="Email">
  <input type="submit">
</form>
"""
```
