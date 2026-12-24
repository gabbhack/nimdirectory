# sarcophagus examples

[sarcophagus](https://nimble.eu.org/pkg/sarcophagus.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/elcritch/sarcophagus/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=sarcophagus-3a4e9af62978dfbf)

```nim
import std/options
import mummy
import sarcophagus/tapis

type Item = object
  id*: int
  name*: string
  verbose*: bool

proc readItem(
    id: int, verbose: Option[bool]
): Item {.tapi(get, "/items/@id", summary = "Read an item", tags = ["items"])
.} =
  Item(id: id, name: "item-" & $id, verbose: verbose.get(false))

proc createItem(
    item: Item
): ApiResponse[Item] {.tapi(post, "/items", summary = "Create an item", responseStatus = 201).} =
  apiResponse(item, statusCode = 201)

let api = initApiRouter("Example API", "1.0.0")
api.add(readItem)
api.add(createItem)
api.mountOpenApi()

echo "Listening on http://127.0.0.1:8080"
newServer(api.router).serve(Port(8080), address = "127.0.0.1")
```

## [Example 2](https://nimble.eu.org/examples/?example=sarcophagus-e1346e31d1cd0292)

```nim
proc foo(): string {.tapi(get, "/foo").} =
  "hello"

let api = initApiRouter()
api.get("/foo", foo)       # Matches the declaration.
api.head("/foo", foo, summary = "Foo headers") # GET handlers also support HEAD.
# api.get("/bar", foo)     # Compile error: path mismatch.
# api.post("/foo", foo)    # Compile error: method mismatch.
```

## [Example 3](https://nimble.eu.org/examples/?example=sarcophagus-7a74ddc75dcdef44)

```nim
proc readItem(
    id: int, verbose: Option[bool]
): ItemOut {.tapi(get, "/items/@id", summary = "Read item").} =
  ItemOut(id: id, verbose: verbose.get(false))

api.add(readItem)
```

## [Example 4](https://nimble.eu.org/examples/?example=sarcophagus-3e58c8a524fc779e)

```nim
type ListItemsParams = object
  limit*: Option[int]
  tag*: Option[string]

proc listItems(
    params: Params[ListItemsParams]
): ItemList {.tapi(get, "/items", summary = "List items").} =
  discard
```

## [Example 5](https://nimble.eu.org/examples/?example=sarcophagus-bbc641621ae0d8c0)

```nim
type CreateItemBody = object
  name*: string
  count*: int

proc createItem(
    body: CreateItemBody
): ApiResponse[ItemOut] {.tapi(post, "/items", summary = "Create item", responseStatus = 201).} =
  apiResponse(ItemOut(name: body.name, count: body.count), statusCode = 201)
```

## [Example 6](https://nimble.eu.org/examples/?example=sarcophagus-5f8fdee5fca58e3e)

```nim
proc updateItem(
    body: Body[CreateItemBody],
    id: int,
    notify: Option[bool],
): ItemOut {.tapi(put, "/items/@id", summary = "Update item").} =
  ItemOut(id: id, name: body.name, count: body.count)

proc createItem(
    body: Body[CreateItemBody],
    dryRun: Option[bool],
): ItemOut {.tapi(post, "/items", summary = "Create item").} =
  ItemOut(id: 0, name: body.name, count: body.count)
```

## [Example 7](https://nimble.eu.org/examples/?example=sarcophagus-45d6e53ec86a0fe8)

```nim
type ItemPath = object
  id*: int

proc updateItem(
    input: ApiRequest[ItemPath, CreateItemBody]
): ItemOut {.tapi(put, "/items/@id", summary = "Update item").} =
  ItemOut(id: input.params.id, name: input.body.name, count: input.body.count)
```

## [Example 8](https://nimble.eu.org/examples/?example=sarcophagus-70675e50c3f6eadc)

```nim
api.post(
  "/items",
  createItem,
  summary = "Create item",
  responseStatus = 201,
  request = block:
    apiRequestDocs:
      examples:
        "create":
          summary = "Create item request"
          value = CreateItemBody(name: "probe", count: 3),
  responses = block:
    apiResponseDocs:
      http(201):
        description = "Created item response"
        examples:
          "created":
            summary = "Created item"
            value = ItemOut(id: 42, name: "probe", count: 3),
)
```

## [Example 9](https://nimble.eu.org/examples/?example=sarcophagus-ea78fd672ea347c0)

```nim
import mummy
import mummy/routers
import sarcophagus/tapis

proc status(request: Request) {.gcsafe.} =
  var headers: mummy.HttpHeaders
  headers["Content-Type"] = "application/json; charset=utf-8"
  request.respond(200, headers, """{"status":"ok"}""")

proc readItem(id: int): ItemOut {.gcsafe.} =
  ItemOut(id: id, name: "item-" & $id)

let api = initApiRouter("Mixed API", "1.0.0")
api.router.get("/status", status)
api.get("/items/@id", readItem, summary = "Read item")
api.mountOpenApi()

newServer(api.router).serve(Port(8080), address = "127.0.0.1")
```

## [Example 10](https://nimble.eu.org/examples/?example=sarcophagus-569509ffdd6e6bd8)

```nim
proc docs(): RawResponse["text/html"] {.gcsafe.} =
  htmlResponse("""
<!DOCTYPE html>
<html>
<head><title>API Docs</title></head>
<body><div id="redoc"></div></body>
</html>""")

api.get("/docs", docs, summary = "API docs")
```

## [Example 11](https://nimble.eu.org/examples/?example=sarcophagus-6197787ad22abf23)

```nim
api.add(readItem, security = oauth2(config, ["items:read"]))
```

## [Example 12](https://nimble.eu.org/examples/?example=sarcophagus-6669b6562505c30a)

```nim
type UserInfo = object
  status*: string
  message*: string

proc health(): HealthResponse {.
  tapi(get, "/health", summary = "Health check", tags = ["system"])
.} =
  HealthResponse(status: "ok")

proc currentUser(): UserInfo {.
  tapi(get, "/me", summary = "Current authenticated user", tags = ["users"])
.} =
  UserInfo(status: "ok", message: "authenticated")

let api = initApiRouter("Authenticated API", "1.0.0")
let auth = oauth2(config)

api.registerOAuth2(config)
api.add(health)
api.add(currentUser, security = auth)
api.mountOpenApi()
```

## [Example 13](https://nimble.eu.org/examples/?example=sarcophagus-30e1a11d4a9d337e)

```nim
type
  CreateItemBody = object
    name*: string

  ItemOut = object
    id*: int
    name*: string

proc readItem(id: int): ItemOut {.gcsafe.} =
  ItemOut(id: id, name: "item-" & $id)

proc createItem(body: CreateItemBody): ApiResponse[ItemOut] {.gcsafe.} =
  apiResponse(ItemOut(id: 100, name: body.name), statusCode = 201)

let api = initApiRouter("Router Style API", "1.0.0")
let readSecurity = oauth2(config)
let writeSecurity = oauth2(config, ["items:write"])

api.registerOAuth2(config)
api.get( "/items/@id", readItem, summary = "Read item", tags = ["items"], security = readSecurity)
api.post( "/items", createItem, summary = "Create item", tags = ["items"], responseStatus = 201, security = writeSecurity)
api.mountOpenApi()
```

## [Example 14](https://nimble.eu.org/examples/?example=sarcophagus-f7d5ab7efb5baa03)

```nim
withSecurity(api, oauth2(config, ["items:read"])):
  api.add(readItem)
  api.add(listItems)
  withSecurity(api, oauth2(config, ["items:write"])):
    api.add(createItem)
```

## [Example 15](https://nimble.eu.org/examples/?example=sarcophagus-593a3c5d0c74969b)

```nim
withSecurity(api, oauth2(config, ["items:read"])):
  api.add(publicHealth, security = noSecurity())
```

## [Example 16](https://nimble.eu.org/examples/?example=sarcophagus-63af0b30fbe1f173)

```nim
import sarcophagus/tapis
import sarcophagus/security/supabase_jwt

let supabaseAuth = oauth2(
  initSupabaseJwtVerifierConfig("https://project-id.supabase.co"),
  [claimScope("role", "authenticated")],
  schemeName = "supabaseJwt",
  realm = "reports-api",
)

api.get("/reports", listReports, security = supabaseAuth)
```

## [Example 17](https://nimble.eu.org/examples/?example=sarcophagus-251429be615aadaf)

```nim
let tokenConfig = initBearerTokenConfig(
  issuer = "example-server",
  audience = "example-api",
  keys = [SigningKey(kid: "v1", secret: "change-me")],
)

let oauthConfig = initOAuth2Config(
  realm = "example",
  tokenConfig = tokenConfig,
  clients = [
    initOAuth2Client(
      clientId = "example-cli",
      clientSecret = "secret",
      allowedScopes = ["items:read", "items:write"],
      defaultScopes = ["items:read"],
    )
  ],
)
```

## [Example 18](https://nimble.eu.org/examples/?example=sarcophagus-554b8d0aa531d85f)

```nim
let result = issueClientCredentialsToken(
  oauthConfig,
  authorizationHeader = "Basic ZXhhbXBsZS1jbGk6c2VjcmV0",
  contentType = "application/x-www-form-urlencoded",
  requestBody = "grant_type=client_credentials&scope=items%3Aread",
)
```

## [Example 19](https://nimble.eu.org/examples/?example=sarcophagus-e777aa1cbe75b1ad)

```nim
let validation = validateOAuth2BearerToken(
  oauthConfig,
  authorizationHeader = "Bearer " & result.response.accessToken,
  requiredScopes = ["items:read"],
)
```

## [Example 20](https://nimble.eu.org/examples/?example=sarcophagus-f8b8cfb23b4b266f)

```nim
let pkce = randomPkceChallenge()

# Send these with the `/oauth/authorize` request.
let codeChallenge = pkce.codeChallenge
let codeChallengeMethod = pkce.codeChallengeMethod

# Keep this client-side and submit it to `/oauth/token` as `code_verifier`.
let codeVerifier = pkce.codeVerifier
```

## [Example 21](https://nimble.eu.org/examples/?example=sarcophagus-098d896bb077aaa9)

```nim
import mummy
import mummy/routers
import sarcophagus/oauth2
import sarcophagus/security/supabase_jwt

proc reportsHandler(request: Request) {.gcsafe.} =
  request.respond(200, "ok")

let verifier = initSupabaseJwtVerifierConfig("https://project-id.supabase.co")

var router: Router
router.get(
  "/reports",
  oauth2(
    reportsHandler,
    verifier,
    [claimScope("role", "authenticated")],
    realm = "reports-api",
  ),
)
```

## [Example 22](https://nimble.eu.org/examples/?example=sarcophagus-96fe704b7058e743)

```nim
import sarcophagus/security/secret_hashing

let storedHash = hashSecret("client-secret")

doAssert verifySecret("client-secret", storedHash)
doAssert not verifySecret("wrong-secret", storedHash)
```

## [Example 23](https://nimble.eu.org/examples/?example=sarcophagus-26279b060f517d73)

```nim
let policy = fastSecretHashPolicy()
let storedHash = hashSecret(randomSecret(), policy)
```

## [Example 24](https://nimble.eu.org/examples/?example=sarcophagus-f91141e393561515)

```nim
if verifySecret(candidateSecret, storedHash):
  if needsSecretRehash(storedHash):
    let upgradedHash = hashSecret(candidateSecret)
    discard upgradedHash # persist this over the old hash
```

## [Example 25](https://nimble.eu.org/examples/?example=sarcophagus-e700eae3fe8cfaab)

```nim
let policy = SecretHashPolicy(
  algorithm: secretHashPbkdf2Sha256,
  prefix: SecretHashPrefix,
  iterations: 750_000,
  minIterations: SecretHashMinIterations,
  maxIterations: SecretHashMaxIterations,
  saltBytes: SecretHashSaltBytes,
)

let storedHash = hashSecret("client-secret", policy)
doAssert verifySecret("client-secret", storedHash, policy)
```

## [Example 26](https://nimble.eu.org/examples/?example=sarcophagus-70760dbbf8c55a0a)

```nim
import sarcophagus/oauth2/hashed_clients

let credentials = seedHashedOAuth2Client(
  proc(client: HashedOAuth2Client) {.gcsafe.} =
    persistClient(client), # application-owned storage
  clientId = "reader-app",
  scopes = ["items:read", "items:write"],
  defaultScopes = ["items:read"],
)

echo credentials.clientId
echo credentials.clientSecret # show once to the operator
```

## [Example 27](https://nimble.eu.org/examples/?example=sarcophagus-2448d541f9fe8fab)

```nim
router.registerHashedOAuth2(
  oauthConfig,
  proc(clientId: string): Option[HashedOAuth2Client] {.gcsafe.} =
    loadClientFromDb(clientId),
)
```

## [Example 28](https://nimble.eu.org/examples/?example=sarcophagus-31333d70f351637e)

```nim
api.registerHashedOAuth2(
  oauthConfig,
  proc(clientId: string): Option[HashedOAuth2Client] {.gcsafe.} =
    loadClientFromDb(clientId),
)
```

## [Example 29](https://nimble.eu.org/examples/?example=sarcophagus-e2bcbfb78cc5078e)

```nim
let policy = fastSecretHashPolicy()

discard seedHashedOAuth2Client(
  persistClient,
  clientId = "reader-app",
  scopes = ["items:read"],
  policy = policy,
)

router.registerHashedOAuth2(
  oauthConfig,
  loadClientFromDb,
  policy = policy,
)
```

## [Example 30](https://nimble.eu.org/examples/?example=sarcophagus-44ff37a853d66e8f)

```nim
let config = initBearerTokenConfig(
  issuer = "example-server",
  audience = "example-api",
  keys = [SigningKey(kid: "v1", secret: "change-me")],
)

let token = mintBearerToken(
  config,
  initBearerTokenSpec(
    subject = "worker-1",
    scopes = ["jobs:read"],
    ttlSeconds = 300,
  ),
)

let validation = validateBearerToken(config, token, requiredScopes = ["jobs:read"])
doAssert validation.ok
```

## [Example 31](https://nimble.eu.org/examples/?example=sarcophagus-b78c35601935c0d8)

```nim
let config = initBearerTokenConfig(
  issuer = "example-server",
  audience = "example-api",
  keys = [
    initPrivateSigningKey(
      kid = "rsa-1",
      privateKey = privateKeyPem,
      publicKey = publicKeyPem,
      algorithm = bearerTokenRS256,
    )
  ],
)

let token = mintBearerToken(
  config,
  initBearerTokenSpec(
    subject = "worker-1",
    scopes = ["jobs:read"],
    ttlSeconds = 300,
  ),
)
```

## [Example 32](https://nimble.eu.org/examples/?example=sarcophagus-0c42196c2b2e12ed)

```nim
let signingKey = initPrivateSigningKeyFromFiles(
  kid = "rsa-1",
  privateKeyPath = "/run/secrets/jwt_private.pem",
  publicKeyPath = "/run/secrets/jwt_public.pem",
  algorithm = bearerTokenRS256,
)

let config = initBearerTokenConfig(
  issuer = "example-server",
  audience = "example-api",
  keys = [signingKey],
)
```

## [Example 33](https://nimble.eu.org/examples/?example=sarcophagus-e374ee694994aa3f)

```nim
import sarcophagus/tapis

api.mountJwks(config)
```

## [Example 34](https://nimble.eu.org/examples/?example=sarcophagus-148fc990368c104b)

```nim
import mummy/routers
import sarcophagus/bearer_auth

var router: Router
router.mountJwks(config)
```

## [Example 35](https://nimble.eu.org/examples/?example=sarcophagus-963f192edfc801ec)

```nim
let externalVerifier = initJwtVerifierConfig(
  issuer = "https://project.example/auth/v1",
  audience = "authenticated",
  keys = [
    initPublicSigningKey(
      kid = "key-id",
      publicKey = publicKeyPem,
      algorithm = bearerTokenRS256,
    )
  ],
)

let validation = validateBearerToken(externalVerifier, externalAccessToken)
doAssert validation.ok
```

## [Example 36](https://nimble.eu.org/examples/?example=sarcophagus-cc421e3bb5becc2a)

```nim
let supabaseVerifier = initSupabaseJwtVerifierConfig(
  projectUrl = "https://project-id.supabase.co",
  jwksUnknownKidRefreshCooldownSeconds = 60,
  extraScopeClaims = [initJwtScopeClaim("permissions", "permission")],
)

let validation = validateBearerToken(
  supabaseVerifier,
  supabaseAccessToken,
  requiredScopes = [
    claimScope("role", "authenticated"),
    claimScope("permission", "reports:read"),
  ],
)
doAssert validation.ok
```

## [Example 37](https://nimble.eu.org/examples/?example=sarcophagus-098d896bb077aaa9-2)

```nim
import mummy
import mummy/routers
import sarcophagus/oauth2
import sarcophagus/security/supabase_jwt

proc reportsHandler(request: Request) {.gcsafe.} =
  request.respond(200, "ok")

let verifier = initSupabaseJwtVerifierConfig("https://project-id.supabase.co")

var router: Router
router.get(
  "/reports",
  oauth2(
    reportsHandler,
    verifier,
    [claimScope("role", "authenticated")],
    realm = "reports-api",
  ),
)
```

## [Example 38](https://nimble.eu.org/examples/?example=sarcophagus-01b094ffade10828)

```nim
import mummy
import mummy/routers
import sarcophagus/bearer_auth
import sarcophagus/security/supabase_jwt

proc reportsHandler(request: Request) {.gcsafe.} =
  request.respond(200, "ok")

let verifier = initSupabaseJwtVerifierConfig("https://project-id.supabase.co")

var router: Router
router.get(
  "/reports",
  bearerTokAuth(
    reportsHandler,
    verifier,
    [claimScope("role", "authenticated")],
  ),
)
```

## [Example 39](https://nimble.eu.org/examples/?example=sarcophagus-8142004aea678292)

```nim
import sarcophagus/tapis
import sarcophagus/security/supabase_jwt

let verifier = initSupabaseJwtVerifierConfig("https://project-id.supabase.co")

api.get(
  "/reports",
  listReports,
  security = oauth2(
    verifier,
    [claimScope("role", "authenticated")],
    schemeName = "supabaseJwt",
    realm = "reports-api",
  ),
)
```

## [Example 40](https://nimble.eu.org/examples/?example=sarcophagus-2414069d82cf21ed)

```nim
let urls = deriveJwtVerifierUrls(
  "https://auth.example.com",
  initJwtVerifierUrlOptions(
    issuerPath = "/tenant-a",
    jwksPath = "/tenant-a/.well-known/jwks.json",
    requiredHostSuffix = "example.com",
  ),
)

let externalVerifier = initJwtVerifierConfig(
  issuer = urls.issuer,
  audience = "example-api",
  jwksUrl = urls.jwksUrl,
  scopeClaims = [initJwtScopeClaim("permissions", "permission")],
)
```

## [Example 41](https://nimble.eu.org/examples/?example=sarcophagus-35256830305a566d)

```nim
let rotatingConfig = initBearerTokenConfig(
  issuer = "example-server",
  audience = "example-api",
  keys = parseSigningKeys("old:old-secret,new:new-secret"),
  activeKid = "new",
)
```
