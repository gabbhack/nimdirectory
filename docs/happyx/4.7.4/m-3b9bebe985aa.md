# happyx/bindings/python — happyx 4.7.4

[Version index](https://nimble.eu.org/docs/happyx/4.7.4/index.md) · [Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## var servers

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L44) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-d6b5103f6829)

```nim
var servers = newTable[int, Server]()
```

## var serverUniqueId

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L45) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-a1bf7ab2ad2b)

```nim
var serverUniqueId = 0
```

## proc newServerPy

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L48) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-798e7abb7e14)

```nim
proc newServerPy(address: string, port: int): int {.exportpy: "new_server".}
```

```text
Creates a new Server object.

Arguments:
- address: string
- port: int
```

## proc deleteServerPy

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L59) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-ebeaaf723d0d)

```nim
proc deleteServerPy(serverId: int) {.exportpy: "delete_server".}
```

```text
Deletes server instance
```

## proc happyxVersion

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L64) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-4ceb9dfb8dbc)

```nim
proc happyxVersion: string {.exportpy: "happyx_version".}
```

```text
Returns current HappyX version
```

## proc registerCORS

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L69) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-6ab6b6515ccb)

```nim
proc registerCORS(allow_origins: string, allow_methods: string, allow_headers: string, credentials: bool) {.exportpy: "reg_CORS".}
```

```text
Registers Cross-Origins Resource Sharing at Runtime
```

## proc close

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L75) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-f3802f065a56)

```nim
proc close(self: python_types.WebSocket) {.exportpy.}
```

## proc receiveText

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L82) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-8e66f3db2928)

```nim
proc receiveText(self: python_types.WebSocket): string {.exportpy: "receive_text".}
```

```text
Receives raw text data from WebSocket
```

## proc receiveJson

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L87) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-6c5f8ba0e914)

```nim
proc receiveJson(self: python_types.WebSocket): JsonNode {.exportpy: "receive_json".}
```

```text
Receives JSON data from WebSocket
```

## proc sendText

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L92) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-b9c7ac6a21e2)

```nim
proc sendText(self: python_types.WebSocket, value: string) {.exportpy: "send_text".}
```

```text
Sends raw text to WebSocket connection
```

## proc sendJson

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L97) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-035aceea64c4)

```nim
proc sendJson(self: python_types.WebSocket, value: JsonNode) {.exportpy: "send_json".}
```

```text
Sends JSON to WebSocket connection
```

## proc id

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L102) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-a544c5dd2c78)

```nim
proc id(self: python_types.WebSocket): uint64 {.exportpy.}
```

```text
Returns current WebSocket unique ID.
```

## proc state

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L107) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-154be58c7d6e)

```nim
proc state(self: python_types.WebSocket): string {.exportpy.}
```

```text
Returns current WebSocket state.

"connect" - WebSocket connection was created. Can send data. Can't receive data.
"open" - WebSocket connection is opened. Can send/receive data.
"close" - WebSocket connectin os closed. Can't send/receive data.
"mismatch_protocol" - WebSocket Mismatch Protocol Error. Can't send/receive data.
"handshake_error" - WebSocket Handshake Error (no Sec-WebSocket-Version in headers). Can't send/receive data.
"error" - any other WebSocket error. Can't send/receive data.
```

## proc ==

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L125) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-738236cf1b98)

```nim
proc `==`(self, other: python_types.WebSocket): bool {.exportpy: "__eq__".}
```

## proc newResponse

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L129) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-748e0875e3cd)

```nim
proc newResponse(data: string, status_code: int = 200, headers: PyObject = pyDict()): ResponseObj {.exportpy: "Response".}
```

```text
Raw response object
```

## proc newFileResponse

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L132) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-0f342d506697)

```nim
proc newFileResponse(filename: string, status_code: int = 200, as_attachment: bool = false): FileResponseObj {.exportpy: "FileResponse".}
```

```text
FileResponse object
```

## proc newJsonResponse

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L135) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-5105a5845f1d)

```nim
proc newJsonResponse(data: JsonNode, status_code: int = 200, headers: PyObject = pyDict()): JsonResponseObj {.exportpy: "JsonResponse".}
```

```text
JSON Response object
```

## proc newHtmlResponse

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L138) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-644701946c0c)

```nim
proc newHtmlResponse(data: string, status_code: int = 200, headers: PyObject = pyDict()): HtmlResponseObj {.exportpy: "HtmlResponse".}
```

```text
HTML Response object
```

## proc newRequestModelData

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L143) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-d6f8eb724d67)

```nim
proc newRequestModelData(name: string, pyClass: PyObject, fields: seq[tuple[key, val: string]]): RequestModelData {.exportpy: "RequestModelData".}
```

## proc addRequestModelData

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L147) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-c2f49bdec63b)

```nim
proc addRequestModelData(data: RequestModelData) {.exportpy: "register_request_model_data".}
```

## proc path

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L151) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-873f76fad28e)

```nim
proc path(self: HttpRequest): string {.exportpy.}
```

## proc body

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L152) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-02fee923c6b7)

```nim
proc body(self: HttpRequest): string {.exportpy.}
```

## proc httpMethod

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L153) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-48b5f4f83ef8)

```nim
proc httpMethod(self: HttpRequest): string {.exportpy: "http_method".}
```

## proc headers

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L154) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-128073271e9a)

```nim
proc headers(self: HttpRequest): PPyObject {.exportpy.}
```

## proc filename

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L156) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-ca9ebca82317)

```nim
proc filename(self: FileResponseObj): string {.exportpy.}
```

## proc asAttachment

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L157) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-1e97782faee4)

```nim
proc asAttachment(self: FileResponseObj): bool {.exportpy: "as_attachment".}
```

## proc data

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L159) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-ba60d7ee501e)

```nim
proc data(self: ResponseObj): string {.exportpy.}
```

## proc data

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L160) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-168d0626000b)

```nim
proc data(self: JsonResponseObj): JsonNode {.exportpy.}
```

## proc data

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L161) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-88cb3672fae4)

```nim
proc data(self: HtmlResponseObj): string {.exportpy.}
```

## proc statusCode

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L163) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-ee70a7852cfd)

```nim
proc statusCode(self: ResponseObj): int {.exportpy: "status_code".}
```

## proc statusCode

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L164) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-3225cc4cbf47)

```nim
proc statusCode(self: FileResponseObj): int {.exportpy: "status_code".}
```

## proc statusCode

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L165) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-e844dca4ed35)

```nim
proc statusCode(self: JsonResponseObj): int {.exportpy: "status_code".}
```

## proc statusCode

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L166) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-a3aa2d225fc6)

```nim
proc statusCode(self: HtmlResponseObj): int {.exportpy: "status_code".}
```

## proc headers

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L168) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-ed9f85eb6951)

```nim
proc headers(self: ResponseObj): PyObject {.exportpy.}
```

## proc headers

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L169) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-1df5002dd894)

```nim
proc headers(self: JsonResponseObj): PyObject {.exportpy.}
```

## proc headers

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L170) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-aa55dde25e2e)

```nim
proc headers(self: HtmlResponseObj): PyObject {.exportpy.}
```

## proc registerRouteParamType

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L173) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-ddccb194b49a)

```nim
proc registerRouteParamType(name, pattern: string): auto {.exportpy: "register_route_param_type".}
```

## proc path

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L181) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-6c31e04ecd1d)

```nim
proc path(serverId: int): string {.exportpy: "server_path".}
```

## proc startServerPy

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L192) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-ac3f3a70b589)

```nim
proc startServerPy(serverId: int) {.exportpy: "start_server_by_id".}
```

```text
Starts a new HappyX server

Server shouldn't be mounted
```

## proc route

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L244) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-bec9bda28a0d)

```nim
proc route(serverId: int, path: string, methods: seq[string], callback: PyObject): auto {.exportpy: "route_server".}
```

```text
Registers a new route.

You can choose HTTP methods via route("/", ["GET", "POST"])
```

## proc get

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L255) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-a1ff5eb04f1b)

```nim
proc get(serverId: int, path: string, callback: PyObject): auto {.exportpy: "get_server".}
```

```text
Registers a new GET route.
```

## proc post

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L261) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-f16ef67e3290)

```nim
proc post(serverId: int, path: string, callback: PyObject): auto {.exportpy: "post_server".}
```

```text
Registers a new POST route.
```

## proc put

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L267) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-77396bfa26e9)

```nim
proc put(serverId: int, path: string, callback: PyObject): auto {.exportpy: "put_server".}
```

```text
Registers a new PUT route.
```

## proc delete

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L273) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-be5a3ee8d3f1)

```nim
proc delete(serverId: int, path: string, callback: PyObject): auto {.exportpy: "delete_server".}
```

```text
Registers a new DELETE route.
```

## proc link

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L279) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-d50952285502)

```nim
proc link(serverId: int, path: string, callback: PyObject): auto {.exportpy: "link_server".}
```

```text
Registers a new LINK route.
```

## proc unlink

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L285) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-f823ff1b9d76)

```nim
proc unlink(serverId: int, path: string, callback: PyObject): auto {.exportpy: "unlink_server".}
```

```text
Registers a new UNLINK route.
```

## proc purge

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L291) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-c4417e6f3ed9)

```nim
proc purge(serverId: int, path: string, callback: PyObject): auto {.exportpy: "purge_server".}
```

```text
Registers a new PURGE route.
```

## proc options

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L297) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-5ea5284eb30e)

```nim
proc options(serverId: int, path: string, callback: PyObject): auto {.exportpy: "options_server".}
```

```text
Registers a new OPTIONS route.
```

## proc head

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L303) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-611bbb0b8e63)

```nim
proc head(serverId: int, path: string, callback: PyObject): auto {.exportpy: "head_server".}
```

```text
Registers a new HEAD route.
```

## proc copy

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L309) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-33c65cbbe7c1)

```nim
proc copy(serverId: int, path: string, callback: PyObject): auto {.exportpy: "copy_server".}
```

```text
Registers a new COPY route.
```

## proc websocket

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L315) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-c2c1cf4d3f31)

```nim
proc websocket(serverId: int, path: string, callback: PyObject): auto {.exportpy: "websocket_server".}
```

```text
Registers a new WEBSOCKET route.
```

## proc middleware

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L321) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-50e1555a1de0)

```nim
proc middleware(serverId: int, callback: PyObject): auto {.exportpy: "middleware_server".}
```

```text
Registers a new MIDDLEWARE route.
```

## proc notfound

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L327) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-8b7272e3ab2e)

```nim
proc notfound(serverId: int, callback: PyObject): auto {.exportpy: "notfound_server".}
```

```text
Registers a new NOT FOUND route.
```

## proc mount

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L333) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-c330bde4f4a7)

```nim
proc mount(serverId: int, path: string, otherId: int) {.exportpy: "mount_server".}
```

```text
Registers sub application at `path`
```

## proc static

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/bindings/python.nim#L345) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-3b9bebe985aa.html#s-a366ef7b7cde)

```nim
proc `static`(serverId: int, path: string, directory: string, extensions: seq[string]) {.exportpy: "static_server".}
```

```text
Registers public folder
```
