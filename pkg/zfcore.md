# zfcore

> zfcore is high performance asynchttpserver and web framework for nim lang

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/zfcore.html)

[Repository](https://github.com/zendbit/nim_zfcore) · [Manifest](https://github.com/zendbit/nim_zfcore/blob/HEAD/zfcore.nimble)

## Installation

Nimble: `nimble install zfcore` · Atlas: `atlas use zfcore`

## Metadata

- License: BSD
- Owner: zendbit
- Author: Amru Rosyada
- Stable release: abandoned
- Latest tag: abandoned
- Development manifest: 1.5.4
- Requires Nim: >= 2.0.0
- Last commit date: 2024-11-12
- Stars: 23
- Documentation: unavailable

Tags: [web](https://nimble.eu.org/categories/web.md), [http](https://nimble.eu.org/categories/http.md), [framework](https://nimble.eu.org/categories/framework.md), [api](https://nimble.eu.org/categories/api.md), [asynchttpserver](https://nimble.eu.org/categories/asynchttpserver.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)
- [zfblast >= 0.4.5](https://nimble.eu.org/pkg/zfblast.md)
- [uri3 >= 0.1.7](https://nimble.eu.org/pkg/uri3.md)
- [stdext >= 0.2.4](https://nimble.eu.org/pkg/stdext.md)
- [zip >= 0.3.1](https://nimble.eu.org/pkg/zip.md)
- [regex >= 0.20.2](https://nimble.eu.org/pkg/regex.md)
- [checksums](https://nimble.eu.org/pkg/checksums.md)

[Direct dependents: 1](https://nimble.eu.org/api/v1/packages/zfcore/dependents.json)

## API and examples

[README examples (4)](https://nimble.eu.org/examples/zfcore.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/zfcore.json) · [versions](https://nimble.eu.org/api/v1/packages/zfcore/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/zfcore/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/zfcore/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/zfcore/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/zfcore/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=zfcore,jester,katalis,jazzy)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[zfcore](https://nimble.eu.org/pkg/zfcore.md) | Selected | abandoned | >= 2.0.0 | BSD | 2024-11-12 | 1
[jester](https://nimble.eu.org/pkg/jester.md) | #web | v0.6.0 | >= 1.0.0 | MIT | 2026-12-07 | 14
[katalis](https://nimble.eu.org/pkg/katalis.md) | #web | v0.6.28 | >= 2.0.0 | MIT | 2025-08-30 | 0
[jazzy](https://nimble.eu.org/pkg/jazzy.md) | #web | v0.5.0 | >= 2.2.4 | MIT | 2026-11-23 | 1

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/zendbit/nim_zfcore/blob/HEAD/README.md)

```text
This page is deprecated, and merged to Katalis framework

zfcore

zfcore is high performance http server and web framework for nim lang
we replace asynchttpserver with zfblast server https://github.com/zendbit/nim.zfblast

Web Socket (yeah)

from version 1.0.6 already support web socket

Install from nimble

nimble install zfcore@#head


usage

Example code, this is example code from web template of zendflow, for zendflow usage follow this link https://github.com/zendbit/zendflow

#[
  zfcore web framework for nim language
  This framework if free to use and to modify
  License: BSD
  Author: Amru Rosyada
  Email: amru.rosyada@gmail.com
  Git: https://github.com/zendbit
]#

#[
  This module auto export from zendFlow module
  export
    HttpContext, -> zfcore module
    router, -> zfcore module
    Router, -> zfcore module
    route, -> zfcore module
    Route, -> zfcore module
    asyncdispatch, -> stdlib module
    zfblast, -> zf blast implementation of async http server with openssl
    tables, -> stdlib module
    formdata, -> zfcore module
    strtabs, -> stdlib module
    uri3, -> nimble package
    strutils, -> stdlib module
    times, -> stdlib module
    os, -> stdlib module
    Settings, -> zfcore module
    settings, -> zfcore module
    AsyncSocket, -> stdlib module
    asyncnet -> stdlib module
    zfplugs -> zfcore plugins
    stdext -> nim extended standard library
    zfmacros -> zfcore macros helper
]#

import zfcore/server, example

#
# configuration:
# copy settings.json.example as settings.json
#

# this is the new fashion of the zendflow framework syntax, make it easy
# and reduce defining multiple time of callback procedures
# this new syntax not break the old fashion, we only add macros and modify the syntax
# on compile time
#
#
# Some Important note
# inside routes
# routes:
#   get "/hello":
#     # in here we can call HttpContext
#     # HttpContext is unique object that heandle client request and response
#     # HttpContext containts:
#     # ws (WebSocket):
#     #   ws is ctx.webSocket shorthand
#     # req (Request):
#     #   req is ctx.request shorthand
#     # res (Response):
#     #   res is ctx.response shorthand
#     # params (table[string, string]):
#     #   params is ctx.params shorthand
#     #   this will contains data request parameter from client
#     #   - key value of query string
#     #   - key value of form url encoded
#     # reParams (table[string, @[string]]):
#     #   reParams is ctx.reParams shorthand
#     #   this will contains pattern matching on the url segments
#     # formData (FormData):
#     #   formData is ctx.formData shorthand
#     #   this will handle form data multipart including uploaded data
#     # json (JsonNode):
#     #   json is ctx.json shorthand
#     #   this will handle application/json request from client
#     
#
#     # you can response to client with following type response:
#     # HttpCode.resp("body response", httpheaders)
#     # HttpCode is HttpCode value from the nim httpcore standard library
#     # for example we want to reponse with Http200
#     # Http200.resp("Hello World")
#     # 
#     # the default response type is text/plain
#     # for html response use
#     # Http200.respHtml("This is html content")
#     #
#     # for json response you only need to pas JsonNode object to the resp
#     # Http200.resp(%*{"Hello": "World"})
#     #
#     # for send redirection web can use respRedirect
#     # Http200.respRedirect("https://google.com")
#     #
#
#
routes:
  # websocket example :-)
  get "/ws":
    #
    # ctx instance of HttpCtx exposed here :-)
    # ws is shorthand of ctx.websocket
    #
    if not ws.isNil:
      case ws.state:
      of WSState.HandShake:
        echo "HandShake state"
        # this state will evaluate
        # right before handshake process
        # in here we can add the additionals response headers
        # normaly we can skip this step
        # about the handshake:
        # handshake is using http headers
        # this process is only happen 1 time
        # after handshake success then the protocol will be switch to the websocket
        # you can check the handshake header request in
        # -> ws.handShakeReqHeaders this is the HtttpHeaders type
        # and you also can add the additional headers information in the response handshake
        # by adding the:
        # -> ws.handShakeResHeaders
      of WSState.Open:
        echo "Open state"
        # in this state all swaping process will accur
        # like send or received message
        case ws.statusCode:
        of WSStatusCode.Ok:
          case ws.inFrame.opCode:
          of WSOpCode.TextFrame.uint8:
            echo "Text frame received"
            echo &"Fin {ws.inFrame.fin}"
            echo &"Rsv1 {ws.inFrame.rsv1}"
            echo &"Rsv2 {ws.inFrame.rsv2}"
            echo &"Rsv3 {ws.inFrame.rsv3}"
            echo &"OpCode {ws.inFrame.opCode}"
            echo &"Mask {ws.inFrame.mask}"
            echo &"Mask Key {ws.inFrame.maskKey}"
            echo &"PayloadData {ws.inFrame.payloadData}"
            echo &"PayloadLen {ws.inFrame.payloadLen}"
            # how to show decoded data
            # we can use the encodeDecode
            echo ""
            echo "Received data (decoded):"
            echo ws.inFrame.encodeDecode()
            # let send the data to the client
            # set fin to 1 if this is independent message
            # 1 meaning for read and finish
            # if you want to use continues frame
            # set it to 0
            # for more information about web socket frame and protocol
            # refer to the web socket documentation ro the RFC document
            #
            # WSOpCodeEnum:
            # WSOpCode* = enum
            #    ContinuationFrame = 0x0
            #    TextFrame = 0x1
            #    BinaryFrame = 0x2
            #    ConnectionClose = 0x8
            ws.outFrame = newWSFrame(
              "This is from the endpoi
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/zfcore/context.md)
