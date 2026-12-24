# joubako examples

[joubako](https://nimble.eu.org/pkg/joubako.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/puffball1567/joubako/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=joubako-73e6cf76ffd75337)

```nim
import std/asyncdispatch
import joubako

proc main() {.async.} =
  let api = newClient(newHttpTransport(), "https://api.example.com/")
  let response = await api.get("health")
  if response.isErr:
    echo response.error.msg
  else:
    echo response.value.status

waitFor main()
```

## [Example 2](https://nimble.eu.org/examples/?example=joubako-5c330104e731c8fe)

```nim
let closed = await api.close()
if closed.isErr:
  echo "failed to close the HTTP client: ", closed.error.msg
```

## [Example 3](https://nimble.eu.org/examples/?example=joubako-07f8795ab0a87bc2)

```nim
let api = newClient(newHttp2Transport(), "https://api.example.com/")
let outcome = await api.get("health")
```

## [Example 4](https://nimble.eu.org/examples/?example=joubako-54fdf65e7d05508a)

```nim
let transport = newHttp2Transport(allowH2c = true)
```

## [Example 5](https://nimble.eu.org/examples/?example=joubako-fcba25b5c33ad38a)

```nim
let upload = api.openUpload(
  rmPost,
  "objects",
  maxBufferedBytes = 256 * 1024
)

while not source.atEnd:
  let sent = await upload.send(source.readChunk())
  if sent.isErr:
    return sent.error

let response = await upload.finish()
```

## [Example 6](https://nimble.eu.org/examples/?example=joubako-9e0ba180f89f8967)

```nim
import std/asyncdispatch
import joubako

type User = object
  id: int
  name: string

proc loadUser() {.async.} =
  let api = newClient(newHttpTransport(), "https://api.example.com/")
  let outcome = await api.getJson("users/42", User)
  if outcome.isErr:
    echo "request failed: ", outcome.error.msg
    return

  echo outcome.value.name
```

## [Example 7](https://nimble.eu.org/examples/?example=joubako-17762ff975397c4e)

```nim
let outcome = await api.get("users/unknown")
if outcome.isErr:
  let error = outcome.error
  if error.hasResponse:
    echo error.response.status, " ", error.response.statusText
    echo error.response.headers.get("content-type")
    echo error.response.body
  echo "attempts: ", error.attempts
```

## [Example 8](https://nimble.eu.org/examples/?example=joubako-a6c5fc7ea5d78b44)

```nim
let combined = await all(
  api.getJson("users/42", User),
  api.getJson("teams/7", Team)
)
if combined.isOk:
  echo combined.value.first.name
  echo combined.value.second.name
```

## [Example 9](https://nimble.eu.org/examples/?example=joubako-8ea636dc252a79fd)

```nim
let request = api.getJson("users/42", User)
  .then(proc(user: User) = render(user))
  .catch(proc(error: ref JoubakoError) = showError(error.msg))
  .finally(proc() = stopLoading())

asyncCheck request
```

## [Example 10](https://nimble.eu.org/examples/?example=joubako-232cd10048e110ad)

```nim
let outcome = await api.getJson("users/42", User)
  .catch(proc(error: ref JoubakoError): User = cachedUser())

if outcome.isOk:
  render(outcome.value)
```

## [Example 11](https://nimble.eu.org/examples/?example=joubako-056c7f6e56eb4b78)

```nim
let outcome = await api.getJson("users/42", User)
  .catch(proc(error: ref JoubakoError): Future[JResult[User]] =
    cachedUserAsync(error)
  )
  .finally(proc(): Future[JResult[void]] =
    stopLoadingAsync()
  )
```

## [Example 12](https://nimble.eu.org/examples/?example=joubako-7fdbd4b3a3655677)

```nim
let matchesResult = await api.getJson(
  "users",
  [
    (name: "role", value: "editor"),
    (name: "tag", value: "nim"),
    (name: "tag", value: "native")
  ],
  seq[User]
)

if matchesResult.isErr:
  showError(matchesResult.error.msg)
  return
let matches = matchesResult.value

let createdResult = await api.postJson("users", newUser, User)
if createdResult.isOk:
  echo createdResult.value.id
```

## [Example 13](https://nimble.eu.org/examples/?example=joubako-41ae234d05962f9c)

```nim
let codec = Codec[Command, Reply](
  mediaType: "application/vnd.example.command",
  encodeAsync: proc(value: Command): Future[string] {.async.} =
    return await encodeCommand(value),
  decodeResponse: proc(response: Response): Reply =
    decodeReply(response.body, response.headers.get("x-schema-version"))
)

let reply = await api.sendWithCodec(rmPost, "commands", command, codec)
```

## [Example 14](https://nimble.eu.org/examples/?example=joubako-bab1be00135fb559)

```nim
type Sum = object
  total: int

let outcome = await api.callJsonRpc(
  "rpc", "sum", %*[2, 3], Sum, jsonRpcId("sum-1")
)
if outcome.isErr:
  echo outcome.error.msg                 # network/HTTP/codec failure
elif outcome.value.isError:
  echo outcome.value.error.code          # JSON-RPC method error
else:
  echo outcome.value.result.total
```

## [Example 15](https://nimble.eu.org/examples/?example=joubako-4ecb48c7899c345f)

```nim
let sent = await api.notifyJsonRpc("rpc", "audit", %*{"event": "login"})
```

## [Example 16](https://nimble.eu.org/examples/?example=joubako-c045ce1a46296960)

```nim
let replies = await api.sendJsonRpcBatch("rpc", [
  jsonRpcCall("user.get", jsonRpcId(1), %*{"id": 42}),
  jsonRpcNotification("audit", %*{"event": "lookup"}),
  jsonRpcCall("health", jsonRpcId("health"))
])
```

## [Example 17](https://nimble.eu.org/examples/?example=joubako-aafa7ece4db9bad8)

```nim
type Event = object
  id: int
  message: string

let streamed = await api.getNdjsonAsync(
  "events",
  Event,
  proc(event: Event): Future[void] {.async.} =
    await persist(event)       # backpressure pauses the next network read
)
```

## [Example 18](https://nimble.eu.org/examples/?example=joubako-4c6acc6f2a8df623)

```nim
type
  Command = object
    id: uint64
    payload: seq[byte]

  Reply = object
    accepted: bool

let outcome = await api.postCbor(
  "commands",
  Command(id: 42, payload: @[0'u8, 1, 255]),
  Reply
)
if outcome.isOk and outcome.value.accepted:
  echo "accepted"
```

## [Example 19](https://nimble.eu.org/examples/?example=joubako-3bd599b158e81cd0)

```nim
type
  Command {.proto3.} = object
    id {.fieldNumber: 1, pint.}: uint64
    payload {.fieldNumber: 2.}: seq[byte]

  Reply {.proto3.} = object
    accepted {.fieldNumber: 1.}: bool

let outcome = await api.postProtobuf(
  "commands",
  Command(id: 42, payload: @[0'u8, 1, 255]),
  Reply
)
```

## [Example 20](https://nimble.eu.org/examples/?example=joubako-322711e2878e2d97)

```nim
from protobuf_serialization/proto_parser import import_proto3
import_proto3 "messages.proto3"
```

## [Example 21](https://nimble.eu.org/examples/?example=joubako-41e10f2fbbc7f1b1)

```nim
let transport = newHttp2Transport()
let api = newClient(transport, "https://api.example.com")

let reply = await api.grpcUnary(
  "example.v1.Greeter",
  "SayHello",
  HelloRequest(name: "Nim"),
  HelloReply
)
```

## [Example 22](https://nimble.eu.org/examples/?example=joubako-3255fc4394ef69fa)

```nim
let completed = await api.grpcServerStream(
  "example.v1.Events",
  "Watch",
  WatchRequest(topic: "releases"),
  Event,
  proc(event: Event): Future[void] {.async.} =
    await persist(event)
)
```

## [Example 23](https://nimble.eu.org/examples/?example=joubako-fe4ee9f231b642b6)

```nim
let stream = api.openGrpcClientStream(
  "example.v1.Metrics", "Collect", Metric, Summary
)
for metric in metrics:
  let sent = await stream.send(metric)
  if sent.isErr:
    return sent.error
let summary = await stream.finish()
```

## [Example 24](https://nimble.eu.org/examples/?example=joubako-b9acd15fce10035c)

```nim
let stream = api.openGrpcBidiStream(
  "example.v1.Chat", "Connect", ClientMessage, ServerMessage,
  proc(message: ServerMessage): Future[void] {.async.} =
    await inbox.store(message)
)
discard await stream.send(ClientMessage(text: "hello"))
let completed = await stream.finish()
```

## [Example 25](https://nimble.eu.org/examples/?example=joubako-2f71e497b4aeca25)

```nim
var grpcOptions = defaultGrpcOptions()
grpcOptions.requestEncoding = geGzip
grpcOptions.acceptedEncodings = {geIdentity, geGzip}

let reply = await api.grpcUnary(
  "example.v1.Greeter",
  "SayHello",
  HelloRequest(name: "Nim"),
  HelloReply,
  grpcOptions = grpcOptions
)
```

## [Example 26](https://nimble.eu.org/examples/?example=joubako-e11aba68aad9dd1a)

```nim
import std/[asyncdispatch, json, options]
import joubako

type
  User = object
    id*: string
    name*: string

  UserData = object
    user*: User

proc main() {.async.} =
  let api = newClient(newHttpTransport(), "https://api.example.com/")
  let document = gqlQuery(
    "User",
    variables = [gqlVariableDefinition("id", "ID!")],
    selection = [gqlField(
      "user",
      arguments = [gqlArgument("id", gqlVariable("id"))],
      selection = [gqlField("id"), gqlField("name")]
    )]
  )

  let outcome = await api.executeGraphql(
    "graphql", document, UserData, %*{"id": "42"}
  )
  if outcome.isErr:
    echo outcome.error.msg
  elif outcome.value.hasErrors:
    echo outcome.value.errors[0].message
  elif outcome.value.data.isSome:
    echo outcome.value.data.get.user.name

waitFor main()
```

## [Example 27](https://nimble.eu.org/examples/?example=joubako-8d281f259589ba5c)

```nim
let document = gqlSource("query Health { health }")
let outcome = await api.executeGraphql("graphql", document, HealthData)
```

## [Example 28](https://nimble.eu.org/examples/?example=joubako-f65f16af5b7fab84)

```nim
let document = gqlSubscription(
  "Notifications",
  selection = [gqlField(
    "notification",
    selection = [gqlField("id"), gqlField("message")]
  )]
)

var subscriptionOptions = defaultGraphqlSubscriptionOptions()
subscriptionOptions.cancellation = newCancellationToken()

let opened = await openGraphqlSubscription(
  "wss://api.example.com/graphql",
  document,
  NotificationData,
  connectionParams = %*{"accessToken": accessToken},
  options = subscriptionOptions
)

if opened.isErr:
  echo opened.error.msg
else:
  let subscription = opened.value
  while true:
    let event = await subscription.next()
    if event.isErr:
      echo event.error.msg
      break
    if event.value.isNone:
      break
    if event.value.get.hasErrors:
      echo event.value.get.errors[0].message
    elif event.value.get.data.isSome:
      echo event.value.get.data.get.notification.message
  discard await subscription.close()
```

## [Example 29](https://nimble.eu.org/examples/?example=joubako-af0b7e6b5e739982)

```nim
let created = await api.postNif(
  "/records",
  "(record title \"NIF\" -5 12u)"
)
if created.isErr:
  echo created.error.codecCode, " at byte ", created.error.codecOffset
else:
  echo created.value
```

## [Example 30](https://nimble.eu.org/examples/?example=joubako-a34cff4dabb907d5)

```nim
type
  CreateRecord = object
    title: string
    count: int

  RecordReply = object
    id: int
    record: CreateRecord

let created = await api.postNif(
  "/records",
  CreateRecord(title: "NIF", count: 12),
  RecordReply
)
if created.isOk:
  echo created.value.id
```

## [Example 31](https://nimble.eu.org/examples/?example=joubako-2a6836d33756b7db)

```nim
var policies = initNifPolicySet()
policies.definePolicy("default", newNifPolicy(
  maxRequestBytes = 1 * 1024 * 1024,
  maxResponseBytes = 1 * 1024 * 1024,
  maxNestingDepth = 64,
  maxTokens = 100_000,
  maxPoolBytes = 512 * 1024
))
policies.definePolicy("upload", newNifPolicy(
  maxRequestBytes = 1 * 1024 * 1024,
  maxResponseBytes = 2 * 1024 * 1024,
  maxNestingDepth = 32,
  maxTokens = 200_000,
  maxPoolBytes = 1 * 1024 * 1024,
  maxMetadataBytes = 64 * 1024,
  maxUploadBytes = 128'i64 * 1024 * 1024,
  maxMultipartBytes = 129 * 1024 * 1024
))
policies.addRoute NifPolicyRoute(
  httpMethods: {rmPost}, path: "/uploads", policy: "upload"
)
policies.addRoute NifPolicyRoute(
  pathPrefix: "/", policy: "default"
)

let nifApi = api.withNifPolicies(policies)
let response = await nifApi.postNifMultipart(
  "/uploads",
  uploadMetadata,
  formFilePath("file", imagePath, contentType = "image/png"),
  UploadReply
)
```

## [Example 32](https://nimble.eu.org/examples/?example=joubako-d8a674e92b069a0f)

```nim
var nifOptions = defaultNifCodecOptions()
nifOptions.encodeLimits.maxInputBytes = 256 * 1024
nifOptions.decodeLimits.maxNestingDepth = 32
nifOptions.decodeLimits.maxContainerItems = 1_000

let response = await api.getNif("/records/7", codecOptions = nifOptions)
```

## [Example 33](https://nimble.eu.org/examples/?example=joubako-4c584f0769374110)

```nim
type UploadMetadata = object
  title: string
  visibility: string

let api = newClient(newHttp2Transport(), "https://api.example.com")
let result = await api.postNifMultipart(
  "/uploads",
  metadata = UploadMetadata(title: "photo", visibility: "public"),
  file = formFilePath("file", imagePath, contentType = "image/png")
)
```

## [Example 34](https://nimble.eu.org/examples/?example=joubako-a333f9cb1c90b859)

```nim
let authInterceptor = api.useRequestInterceptor(
  proc(request: Request): Request =
    result = request
    result.headers.set("authorization", "Bearer " & accessToken)
)

discard api.useResponseInterceptor(
  proc(response: Response): Future[Response] {.async.} =
    await recordMetrics(response)
    return response
)

discard api.ejectRequestInterceptor(authInterceptor)
```

## [Example 35](https://nimble.eu.org/examples/?example=joubako-0e7922c2074953ac)

```nim
api.useOpenTelemetry(proc(span: OpenTelemetrySpan) =
  telemetryQueue.add span
)

let outcome = await api.get("/users/42")
```

## [Example 36](https://nimble.eu.org/examples/?example=joubako-7de9e267ef43dbe0)

```nim
var telemetryOptions = defaultOpenTelemetryOptions()
telemetryOptions.captureQuery = true
api.useOpenTelemetry(exportSpan, telemetryOptions)
```

## [Example 37](https://nimble.eu.org/examples/?example=joubako-327337b52d10545d)

```nim
var options = defaultRequestOptions()
options.timeoutMs = 30_000
options.connectTimeoutMs = 5_000
options.readTimeoutMs = 10_000
options.allowedHosts = @["api.example.com", "*.services.example.com"]
options.onDownloadProgress =
  proc(received, total: int64) = echo received, "/", total
```

## [Example 38](https://nimble.eu.org/examples/?example=joubako-dbfe265077015b2e)

```nim
var options = defaultRequestOptions()
options.streamResponse = true
options.onDownloadChunkAsync =
  proc(chunk: string): Future[void] {.async.} =
    await destination.write(chunk)

let outcome = await api.get("exports/current", options = options)
```

## [Example 39](https://nimble.eu.org/examples/?example=joubako-61ecd134c0dc1471)

```nim
var requestOptions = defaultRequestOptions()
requestOptions.timeoutMs = -1
requestOptions.cancellation = newCancellationToken()

let subscription = await api.subscribeSse(
  "/notifications",
  proc(event: ServerSentEvent): Future[void] {.async.} =
    echo event.event, ": ", event.data
  requestOptions = requestOptions
)

if subscription.isErr:
  echo subscription.error.msg
```

## [Example 40](https://nimble.eu.org/examples/?example=joubako-95e846b73131dbde)

```nim
let outcome = await api.downloadToFile(
  "exports/current",
  "/var/tmp/current-export.bin"
)
if outcome.isErr:
  echo outcome.error.msg
```

## [Example 41](https://nimble.eu.org/examples/?example=joubako-37bb870e17ed689d)

```nim
let resumed = await api.resumeDownloadToFile(
  "exports/current",
  "/var/tmp/current-export.bin",
  ifRange = "\"export-revision-42\""
)
```

## [Example 42](https://nimble.eu.org/examples/?example=joubako-7090d1901887b361)

```nim
let jar = newCookieJar()
let transport = newHttpTransport(cookieJar = jar)
let api = newClient(transport, "https://api.example.com/")
```

## [Example 43](https://nimble.eu.org/examples/?example=joubako-2fcf78df62ede9b5)

```nim
let cache = newMemoryHttpCache(
  maxEntries = 256,
  maxBytes = 64 * 1024 * 1024
)
let transport = newCachingTransport(newHttpTransport(), cache)
let api = newClient(transport, "https://api.example.com/")

let response = await api.get("catalog")
if response.isOk and response.value.fromCache:
  echo "served without a network round trip"
```

## [Example 44](https://nimble.eu.org/examples/?example=joubako-0e7432dc4119c27f)

```nim
var tls = defaultTlsOptions()
tls.caFile = "/etc/my-app/private-ca.pem"
tls.certFile = "/etc/my-app/client-cert.pem"
tls.keyFile = "/etc/my-app/client-key.pem"

let transport = newHttpTransport(tlsOptions = tls)
```

## [Example 45](https://nimble.eu.org/examples/?example=joubako-019997e5761ac1a3)

```nim
let proxyOptions = ProxyOptions(
  httpProxy: "http://proxy-user:proxy-pass@proxy.example.com:8080",
  httpsProxy: "socks5h://proxy.example.com:1080",
  noProxy: @["localhost", ".internal.example.com", "10.0.0.5:8443"]
)
let transport = newHttpTransport(proxyOptions = proxyOptions)
```

## [Example 46](https://nimble.eu.org/examples/?example=joubako-613648e10c87dc1f)

```nim
let transport = newHttpTransport(maxIdleConnections = 16)
let api = newClient(transport, "https://api.example.com/")

# Later, when the application becomes idle or shuts down:
transport.closeIdleConnections()
```

## [Example 47](https://nimble.eu.org/examples/?example=joubako-636844d863213013)

```nim
var options = defaultRequestOptions()
options.timeoutMs = 10_000 # total deadline across attempts and waits
options.retry = defaultHttpRetryOptions() # three attempts by default

let response = await api.get("reports/current", options = options)
if response.isErr:
  echo response.error.msg
```

## [Example 48](https://nimble.eu.org/examples/?example=joubako-3d3e7b11365dacf2)

```nim
options.retry.idempotency = imIdempotent
let response = await api.post(
  "documents",
  replayableBody,
  options = options
)
if response.isErr:
  echo response.error.msg
```

## [Example 49](https://nimble.eu.org/examples/?example=joubako-612efc2f0c303801)

```nim
let token = newCancellationToken()
var options = defaultRequestOptions()
options.timeoutMs = 5_000
options.maxRequestBytes = 2 * 1024 * 1024
options.maxResponseBytes = 8 * 1024 * 1024
options.cancellation = token

let pending = api.get("reports/current", options = options)
token.cancel("selection changed")
```

## [Example 50](https://nimble.eu.org/examples/?example=joubako-ee06cabb05605262)

```nim
import std/times

api.useCircuitBreaker(
  failureThreshold = 5,
  resetAfter = initDuration(seconds = 30)
)
api.useRateLimit(
  rate = 20,
  per = initDuration(seconds = 1),
  burst = 40
)
api.useBulkhead(capacity = 8)
```

## [Example 51](https://nimble.eu.org/examples/?example=joubako-1cbbd1f1b73e01b5)

```nim
var headers = initHeaders()
headers.setBearerToken(accessToken)

let session = await api.postForm("sessions", [
  (name: "username", value: username),
  (name: "password", value: password)
], headers)
if session.isErr:
  echo session.error.msg

let upload = await api.postMultipart("documents", [
  formField("title", title),
  formFile("document", "report.pdf", pdfBytes, "application/pdf")
], headers)
if upload.isErr:
  echo upload.error.msg
```

## [Example 52](https://nimble.eu.org/examples/?example=joubako-6735b9ae80208c5a)

```nim
let upload = await api.postMultipart("documents", [
  formField("title", title),
  formFilePath(
    "document",
    "/var/tmp/report.pdf",
    contentType = "application/pdf"
  )
])
```

## [Example 53](https://nimble.eu.org/examples/?example=joubako-17dd603284626a5a)

```nim
let local = newClient(newUnixIpcTransport("/run/my-app/backend.sock"))
let response = await local.post("/jobs", payload)
if response.isErr:
  echo response.error.msg
```

## [Example 54](https://nimble.eu.org/examples/?example=joubako-9b8a14bf452515ff)

```nim
let socketApi = newClient(newWebSocketTransport())
let reply = await socketApi.post("wss://events.example.com/rpc", message)
if reply.isErr:
  echo reply.error.msg
```
