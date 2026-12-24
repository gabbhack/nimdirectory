# mummy\_utils examples

[mummy\_utils](https://nimble.eu.org/pkg/mummy_utils.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/ThomasTJdev/mummy_utils/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=mummy_utils-79eed4542df0b6bd)

```nim
import std/[json, options]

import mummy, mummy/routers
import mummy_utils


proc indexParams(request: Request) =
  # Named parameter from route URL
  echo "projectID:  " & @"projectID"

  # URI query param passed with ?invoiceID=123
  echo "invoiceID:  " & @"invoiceID"

  # Grab params
  echo paramsPath(request, "projectId")
  echo paramsQuery(request, "projectId")
  echo paramsBody(request, "projectId")

  resp(Http200, %* {"message": "Hello, World!"})


proc indexRedirect(request: Request) =
  redirect("/project/123/info")
  # redirect(Http301, "/project/123/info")


proc indexHeaders(request: Request) =
  var headers: HttpHeaders
  if request.cookies("pass") == "1234567890":
    setHeader("xauth", "secret")
  else:
    resp(Http401, "Not authorized")

  setHeader("Content-Type", "text/html")
  resp(Http200, headers, "<h1>Hello, World!</h1>")


proc indexHead(request: Request) =
  resp Http200


proc indexPost(request: Request) =
  let urlParam = @"projectID"
  if urlParam == "":
    resp(Http400, "Missing projectID")

  let body = parseJson(request.body)

  resp(Http200, ContentType.Text, body["msg"].getStr())


proc indexFile(request: Request) =
  sendFile("filepath/" & @"filename")


proc indexMultipart(request: Request) =
  var file: string
  for entry in request.multipart:
    if entry.data.isSome and entry.name == "croppedImage":
      let (start, last) = entry.data.get
      file = request.body[start .. last]
      break

  # Do something with file
  resp Http204


var router: Router
router.get("/project/@projectID/info", indexParams)
router.get("/redirect", indexRedirect)
router.get("/headers", indexHeaders)
router.head("/headers", indexHead)
router.post("/headers", indexPost)
router.get("/file/@filename", indexFile)
router.post("/multipart", indexMultipart)

let server = newServer(router)
echo "Serving on http://localhost:8080"
server.serve(Port(8080))


```

## [Example 2](https://nimble.eu.org/examples/?example=mummy_utils-ae8195a8312a3f31)

```nim
var router: Router
router.get("/project/@projectID/info", indexCustom)
router.post("/project/@projectID/info", indexCustom)

router.post("/project/@projectID/info",
  proc(request: Request) =
    echo "projectID:  " & @"projectID"
    echo "invoiceID:  " & @"invoiceID"
    resp(Http200, "Hello, World!")
)
```

## [Example 3](https://nimble.eu.org/examples/?example=mummy_utils-a6b8e53a7d874693)

```nim
Request* = object
  params*: StringTableRef       ## Parameters from the pattern, but also the
                                ## query string.
  body*: string                 ## Body of the request, only for POST.
  headers*: HttpHeaders         ## Headers received with the request.
                                ## Retrieving these is case insensitive.
  multipart*: seq[MultipartEntry] ## Form data; only present for
                                ## multipart/form-data
  host*: string                 ## Hostname.
  secure*: bool                 ## From X-Forwarded-Proto header.
  path*: string                 ## Path of request.
  query*: string                ## Query string of request.
  cookies*: StringTableRef      ## Cookies from the browser.
  ip*: string                   ## IP address of the requesting client.
  reqMeth*: HttpMethod          ## Request method, eg. HttpGet, HttpPost

echo request.body
echo request.headers["Content-Type"]
echo request.host
echo request.ip
echo request.path
echo request.query
echo request.reqMethod
echo request.secure
echo request.cookies("glid")
echo request.cookies.hasKey("glid")
```

## [Example 4](https://nimble.eu.org/examples/?example=mummy_utils-e223f9d151f9aa1f)

```nim
proc body*(request: Request): string =
```

## [Example 5](https://nimble.eu.org/examples/?example=mummy_utils-542e85b07279daa1)

```nim
proc host*(request: Request): string =
```

## [Example 6](https://nimble.eu.org/examples/?example=mummy_utils-16524b51c485e01a)

```nim
proc ip*(request: Request): string =
```

## [Example 7](https://nimble.eu.org/examples/?example=mummy_utils-fad931095766faea)

```nim
proc path*(request: Request): string =
```

## [Example 8](https://nimble.eu.org/examples/?example=mummy_utils-12572a2f50522d3f)

```nim
proc query*(request: Request): string =
```

## [Example 9](https://nimble.eu.org/examples/?example=mummy_utils-f495318c1a634fb0)

```nim
proc reqMethod*(request: Request): HttpMethod =
```

## [Example 10](https://nimble.eu.org/examples/?example=mummy_utils-8b52a5bd7ad2b767)

```nim
proc multipart*(request: Request): seq[MultipartEntry] =
```

## [Example 11](https://nimble.eu.org/examples/?example=mummy_utils-10d31662fb2c6b4c)

```nim
proc secure*(request: Request): bool =
```

## [Example 12](https://nimble.eu.org/examples/?example=mummy_utils-7d794188d60591e1)

```nim
echo request.headers["Content-Type"]
echo request.headers["Content-Typexxx"] # returns empty string
var headers: HttpHeaders
setHeader("Content-Type", "text/plain")
```

## [Example 13](https://nimble.eu.org/examples/?example=mummy_utils-4156d0daea42c1a2)

```nim
proc hasKey*(headers: HttpHeaders, key: string): bool =
```

## [Example 14](https://nimble.eu.org/examples/?example=mummy_utils-10f068764b16529b)

```nim
template setHeader*(field, value: string) =
```

## [Example 15](https://nimble.eu.org/examples/?example=mummy_utils-e29dbf029979187f)

```nim
echo request.cookies("glid")
echo request.cookies.hasKey("glid")
let c = request.cookies
echo c["glid"]
```

## [Example 16](https://nimble.eu.org/examples/?example=mummy_utils-e3d97406c8230547)

```nim
proc cookies*(request: Request, cookie: string): string =
```

## [Example 17](https://nimble.eu.org/examples/?example=mummy_utils-38fc29461b3dc30f)

```nim
proc cookies*(request: Request): StringTableRef =
```

## [Example 18](https://nimble.eu.org/examples/?example=mummy_utils-6b9309d95c88cb38)

```nim
template setCookie*(
    key, value: string,
    domain = "", path = "", expires = "";
    noName = false, secure = true, httpOnly = true,
    maxAge = none(int),
    sameSite = SameSite.Default
  ) =
```

## [Example 19](https://nimble.eu.org/examples/?example=mummy_utils-5187d56f28a6bd12)

```nim
template setCookie*(
    key, value: string,
    expires: DateTime | Time,
    domain = "", path = "",
    noName = false, secure = true, httpOnly = true,
    maxAge = none(int),
    sameSite = SameSite.Default
  ) =
```

## [Example 20](https://nimble.eu.org/examples/?example=mummy_utils-44b861b9b7e18265)

```nim
template addCookie*(
    key, value: string,
    domain = "", path = "", expires = "";
    noName = false, secure = true, httpOnly = true,
    maxAge = none(int),
    sameSite = SameSite.Default
  ) =
```

## [Example 21](https://nimble.eu.org/examples/?example=mummy_utils-4753350a7754b6f1)

```nim
template addCookie*(
    key, value: string,
    expires: DateTime | Time,
    domain = "", path = "",
    noName = false, secure = true, httpOnly = true,
    maxAge = none(int),
    sameSite = SameSite.Default
  ) =
```

## [Example 22](https://nimble.eu.org/examples/?example=mummy_utils-70ecf86c550310fb)

```nim
echo request.params("projectID")
echo request.params("invoiceID")

let p = request.params
echo p["projectID"]
echo p.hasKey("invoiceID")
```

## [Example 23](https://nimble.eu.org/examples/?example=mummy_utils-a19d0630b2e8dc25)

```nim
template params*(request: Request): StringTableRef =
```

## [Example 24](https://nimble.eu.org/examples/?example=mummy_utils-2cee71c30e94b59e)

```nim
template params*(request: Request, s: string): string =
```

## [Example 25](https://nimble.eu.org/examples/?example=mummy_utils-57d3b4e7c45c891d)

```nim
template paramPath*(request: Request, s: string): string =
```

## [Example 26](https://nimble.eu.org/examples/?example=mummy_utils-231339fa4633f746)

```nim
template paramQuery*(request: Request, s: string): string =
```

## [Example 27](https://nimble.eu.org/examples/?example=mummy_utils-a81f5f91b348c6d8)

```nim
template paramBody*(request: Request, s: string): string =
```

## [Example 28](https://nimble.eu.org/examples/?example=mummy_utils-6981f7c1914084d8)

```nim
echo @"projectID"
echo @"invoiceID"
```

## [Example 29](https://nimble.eu.org/examples/?example=mummy_utils-469fc5f6de4364c0)

```nim
template `@`*(s: string): untyped =
```

## [Example 30](https://nimble.eu.org/examples/?example=mummy_utils-d167cd2a6d2f6311)

```nim
resp("Hello, World!")
resp(Http200, "Hello, World!")
resp(Http200, ContentType.Html, "Hello, World!")
resp(Http200, @{"Content-Type": "text/plain"}, "Hello, World!")
```

## [Example 31](https://nimble.eu.org/examples/?example=mummy_utils-dbd73f5137251993)

```nim
resp(%* {"message": "Hello, World!"})
resp(Http200, %* {"message": "Hello, World!"})
resp(Http200, ContentType.Json, %* {"message": "Hello, World!"})
```

## [Example 32](https://nimble.eu.org/examples/?example=mummy_utils-cd909fbe3234b8b6)

```nim
redirect("/project/123/info")
redirect(Http301, "/project/123/info")
```

## [Example 33](https://nimble.eu.org/examples/?example=mummy_utils-39d484b02d5d1b42)

```nim
sendFile("images/logo.png")
```

## [Example 34](https://nimble.eu.org/examples/?example=mummy_utils-a365b320c9c9565a)

```nim
var headers: HttpHeaders
setHeader("xauth", "1234567890")
setHeader("Content-Type", "text/html")
resp(Http200, headers, "Hello, World!")

# or

var headers: HttpHeaders
setHeader("xauth", "1234567890")
resp(Http200, "Hello, World!")
```

## [Example 35](https://nimble.eu.org/examples/?example=mummy_utils-61e45b9f86f0675b)

```nim
  ContentType* = enum
    Json = "application/json"
    Text = "text/plain"
    Html = "text/html; charset=utf-8"
```

## [Example 36](https://nimble.eu.org/examples/?example=mummy_utils-1e7888965de01d7f)

```nim
template resp*(body: string) =
```

## [Example 37](https://nimble.eu.org/examples/?example=mummy_utils-4bef06643b7db4e6)

```nim
template resp*(httpStatus: HttpCode) =
```

## [Example 38](https://nimble.eu.org/examples/?example=mummy_utils-218b49c7f9851a75)

```nim
template resp*(httpStatus: HttpCode, body: string) =
```

## [Example 39](https://nimble.eu.org/examples/?example=mummy_utils-c8365c1cb438ddaf)

```nim
template resp*(httpStatus: HttpCode, contentType: ContentType, body: string) =
```

## [Example 40](https://nimble.eu.org/examples/?example=mummy_utils-82e414393021cc69)

```nim
template resp*(httpStatus: HttpCode = Http200, headers: HttpHeaders, body: string) =
```

## [Example 41](https://nimble.eu.org/examples/?example=mummy_utils-c7a386a958c2d45b)

```nim
template resp*(body: JsonNode) =
```

## [Example 42](https://nimble.eu.org/examples/?example=mummy_utils-2ae33a2516073295)

```nim
template resp*(httpStatus: HttpCode, body: JsonNode) =
```

## [Example 43](https://nimble.eu.org/examples/?example=mummy_utils-30f7b8a557fc9085)

```nim
template resp*(httpStatus: HttpCode, contentType: ContentType, body: JsonNode) =
```

## [Example 44](https://nimble.eu.org/examples/?example=mummy_utils-e4807e49c6f12c4b)

```nim
template sendFile*(path: string) =
```

## [Example 45](https://nimble.eu.org/examples/?example=mummy_utils-7881baba08d2a7f3)

```nim
template redirect*(path: string) =
```

## [Example 46](https://nimble.eu.org/examples/?example=mummy_utils-07f736618ec898b0)

```nim
template redirect*(httpStatus: HttpCode, path: string) =
```

## [Example 47](https://nimble.eu.org/examples/?example=mummy_utils-3f53f2d5b9a164d8)

```nim
routes:
  get "/project/@projectID/info":
    echo "projectID:  " & @"projectID"
    resp "Hello, World!"
```

## [Example 48](https://nimble.eu.org/examples/?example=mummy_utils-1d4119d711e29d3e)

```nim
var router: Router
router.get("/project/@projectID/info",
  proc(request: Request) =
    echo "projectID:  " & @"projectID"
    resp "Hello, World!"
)
```

## [Example 49](https://nimble.eu.org/examples/?example=mummy_utils-a805680fe9e7dcc9)

```nim
var router: Router
router.get("/project/@projectID/info", proc(request: Request) =
  echo "projectID:  " & @"projectID"
  resp "Hello, World!"
)
```

## [Example 50](https://nimble.eu.org/examples/?example=mummy_utils-7a00c2c939cdf57a)

```nim
proc indexCustom(request: Request) =
  echo "projectID:  " & @"projectID"
  resp "Hello, World!"

var router: Router
router.get("/project/@projectID/info", indexCustom)
```
