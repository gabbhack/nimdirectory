# happyx/ssr/server — happyx 4.7.3

[Version index](https://nimble.eu.org/docs/happyx/4.7.3/index.md) · [Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import happyx/ssr/server

var s = newServer()
assert s.address == "127.0.0.1"
```

## proc newServer

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L145) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-fb5269674ebc)

```nim
proc newServer(address: string = "127.0.0.1", port: int = 5000): Server
```

```text
This procedure creates and returns a new instance of the `Server` object,
which listens for incoming connections on the specified IP address and port.
If no address is provided, it defaults to `127.0.0.1`,
which is the local loopback address.
If no port is provided, it defaults to `5000`.

Parameters:
- `address` (optional): A string representing the IP address that the server should listen on.
  Defaults to `"127.0.0.1"`.
- `port` (optional): An integer representing the port number that the server should listen on.

Returns:
- A new instance of the `Server` object.
```

## template start

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L210) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-123d0a5703a7)

```nim
template start(server: Server): untyped
```

```text
The `start` template starts the given server and listens for incoming connections.
Parameters:
- `server`: A `Server` instance that needs to be started.

Returns:
- `untyped`: This template does not return any value.
```

## macro .

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L247) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-fa33071417ca)

```nim
macro `.`(obj: JsonNode, field: untyped): JsonNode
```

## template answer

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L254) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-d306bb1bbd28)

```nim
template answer( req: Request, message: string | int | float | bool | char, code: HttpCode = Http200
```

## template answer

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L382) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-d0db36321302)

```nim
template answer( req: Request, message: string | int | float | bool | char, code: HttpCode = Http200, headers: HttpHeaders, contentLength: Option[int] = int.none
```

## template answerJson

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L529) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-2506008e7e08)

```nim
template answerJson(req: Request, data: untyped, code: HttpCode = Http200, headers: HttpHeaders = newHttpHeaders([("Content-Type", "application/json;charset=utf-8")])): untyped
```

```text
Answers to request with json data

⚠ `Low-level API` ⚠

Use this example instead

.. code-block::nim
   var json = %*{"response": 1}

   get "/1":
     # respond variable
     return json
   get "/2":
     # respond JSON directly
     return {"response": 1}
```

## template answerHtml

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L550) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-0499087262ae)

```nim
template answerHtml(req: Request, data: string | TagRef, code: HttpCode = Http200, headers: HttpHeaders = newHttpHeaders([("Content-Type", "text/html;charset=utf-8")])): untyped
```

```text
Answers to request with HTML data

⚠ `Low-level API` ⚠

Use this example instead:

.. code-block::nim
   var html = buildHtml:
     tDiv:
       "Hello, world!"

   get "/1":
     # Respond HTML variable
     return html
   get "/2":
     # Respond HTML directly
     return buildHtml:
       tDiv:
         "Hello, world!"
```

## proc answerFile

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L586) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-f51b466ec503)

```nim
proc answerFile(req: Request, filename: string, code: HttpCode = Http200, asAttachment = false, bufSize: int = 40960, forceResponse: bool = false, headers: CustomHeaders = newCustomHeaders()) {.async.}
```

```text
Respond file to request.

Automatically enables streaming response when file size is too big (> 1 000 000 bytes)

⚠ `Low-level API` ⚠

Use this example instead of this procedure

.. code-block::nim
   get "/$filename":
     return FileResponse("/publicFolder" / filename)
```

## macro routes

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L729) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-69098b5585f5)

```nim
macro routes(server: Server, body: untyped = newStmtList()): untyped
```

```text
You can create routes with this marco

#### Available Path Params
- `bool`: any boolean (`y`, `yes`, `on`, `1` and `true` for true; `n`, `no`, `off`, `0` and `false` for false).
- `int`: any integer.
- `float`: any float number.
- `word`: any word.
- `string`: any string excludes `"/"`.
- `enum(EnumName)`: any string excludes `"/"`. Converts into `EnumName`.
- `path`: any float number includes `"/"`.

#### Available Route Types
- `"/path/with/{args:path}"`: Just string with route path. Matches any request method
- `get "/path/{args:word}"`: Route with request method. Method can be`get`, `post`, `patch`, etc.
- `notfound`: Route that matches when no other matched.
- `middleware`: Always executes first.
- `finalize`: Executes when server is closing

#### Route Scope:
- `req`: Current request
- `urlPath`: Current url path
- `query`: Current url path queries
- `queryArr`: Current url path queries (usable for seq[string])
- `wsConnections`: All websocket connections

#### Available Websocket Routing
- `ws "/path/to/websockets/{args:word}`: Route with websockets
- `wsConnect`: Calls on any websocket client was connected
- `wsClosed`: Calls on any websocket client was disconnected
- `wsMismatchProtocol`: Calls on mismatch protocol
- `wsError`: Calls on any other ws error

#### Websocket Scope:
- `req`: Current request
- `urlPath`: Current url path
- `query`: Current url path queries
- `queryArr`: Current url path queries (usable for seq[string])
- `wsClient`: Current websocket client
- `wsConnections`: All websocket connections

# Example

.. code-block:: nim
   var myServer = newServer()
   myServer.routes:
     "/":
       "root"
     "/user{id:int}":
       "hello, user {id}!"
     middleware:
       echo req
     notfound:
       "Oops! Not found!"
```

## macro initServer

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L1507) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-fe32142ca406)

```nim
macro initServer(body: untyped): untyped
```

```text
Shortcut for

⚠ `Low-level API` ⚠

.. code-block:: nim
   proc main() {.gcsafe.} =
     `body`
   main()
```

## macro serve

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/ssr/server.nim#L1534) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-e9ba4a9ada4a.html#s-9f3fce4726cd)

```nim
macro serve(address: string, port: int, body: untyped): untyped
```

```text
Initializes a new server and start it. Shortcut for

`High-level API`

.. code-block:: nim
   proc main() =
     var server = newServer(`address`, `port`)
     server.routes:
       `body`
     server.start()
   main()

For GC Safety you can declare your variables inside `serve` macro ✌

.. code-block:: nim
   serve(...):
     var index = 0
     let some = "some"

     "/":
       inc index
       return {"index": index}

     "/some":
       return some
```
