# keynub\_licdongle

> Nim binding for the KeyNub USB-C license dongle (driverless on Windows, Linux and macOS)

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/keynub_licdongle.html)

[Repository](https://github.com/AB-KeyNub/KeyNub-SDK) · [Manifest](https://github.com/AB-KeyNub/KeyNub-SDK/blob/HEAD/bindings/nim/keynub_licdongle.nimble) · [Website](https://www.keynub.com/developers/nim/)

## Installation

Nimble: `nimble install keynub_licdongle` · Atlas: `atlas use keynub_licdongle`

## Metadata

- License: Apache-2.0
- Owner: AB-KeyNub
- Author: KeyNub
- Stable release: v1.2.0
- Latest tag: 1.2.0-swift
- Development manifest: 1.2.0
- Requires Nim: >= 1.6.0
- Last commit date: 2026-12-09
- Stars: 7
- Documentation: unavailable

Tags: [license](https://nimble.eu.org/categories/license.md), [licensing](https://nimble.eu.org/categories/licensing.md), [dongle](https://nimble.eu.org/categories/dongle.md), [usb](https://nimble.eu.org/categories/usb.md), [hardware](https://nimble.eu.org/categories/hardware.md), [copy-protection](https://nimble.eu.org/categories/copy-protection.md), [security](https://nimble.eu.org/categories/security.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.6.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/keynub_licdongle/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/keynub_licdongle.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/keynub_licdongle.json) · [versions](https://nimble.eu.org/api/v1/packages/keynub_licdongle/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/keynub_licdongle/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/keynub_licdongle/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/keynub_licdongle/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/keynub_licdongle/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=keynub_licdongle,libusb,sandwall,ftd2xx)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[keynub\_licdongle](https://nimble.eu.org/pkg/keynub_licdongle.md) | Selected | v1.2.0 | >= 1.6.0 | Apache-2.0 | 2026-12-09 | 0
[libusb](https://nimble.eu.org/pkg/libusb.md) | #usb | — | >= 0.20.0 | MIT | 2019-09-08 | 0
[sandwall](https://nimble.eu.org/pkg/sandwall.md) | #security | 0.5.37 | >= 2.0.0 | MIT | 2026-12-21 | 1
[ftd2xx](https://nimble.eu.org/pkg/ftd2xx.md) | #usb | — | >= 1.2.6 | MIT | 2022-03-18 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/AB-KeyNub/KeyNub-SDK/blob/HEAD/bindings/nim/README.md)

```text
KeyNub License Dongle — Nim binding

import keynub_licdongle

let ctx = newContext()
defer: ctx.close()
let dongle = ctx.open()                     # first dongle, or ctx.open("serial")
discard dongle.verifyGenuine()              # raises unless genuine

let session = dongle.openSession()
defer: session.close()
let data = session.appDecrypt(blob)         # <- build the licence check on this

No dependencies: importc is part of the language, and the library is resolved at
run time through dynlib, so nothing needs to be linked. Verified with Nim
2.2.10.

The library name is a compile-time define (-d:keynubLib=...), so a build can be
pointed at a specific library without the source knowing about it.

Tests

nim c -r tests/test_standin.nim runs without a dongle: its configuration
(tests/test_standin.nims) compiles a stand-in for the C ABI
(bindings/julia/test/stub/licd_stub.c) into the temp directory with the C
compiler on the path (cc, gcc, clang, zig cc or cl) and points keynubLib at
it, and the test exercises every call of the binding against it.
KEYNUB_SDK_ROOT names the SDK sources when the package is not inside a clone.

Notes

- Status is an enum over the C status codes; failures raise
LicenseDongleError or a subtype (NotGenuineError, CertificateInvalidError,
WriteAuthorizationRequiredError, SessionExpiredError, DeviceNotFoundError,
RecordNotFoundError, OperationCancelledError) carrying status, operation
and detail.

- dongle.isGenuine() is the non-raising form for a gate and fails closed.

- Structs are {.bycopy.} objects whose field types mirror the header, so Nim
computes the padding rather than anyone hand-writing offsets.

- Progress callbacks travel through a {.threadvar.} slot rather than the C
user pointer: a Nim closure is not a plain C function pointer, and a GC'd
value must not be handed across the boundary. An exception raised inside the
callback cancels the transfer and is re-raised afterwards — raising through the
C frames would skip the SDK's own cleanup and strand the device.

- ctx.adopt(handle) takes ownership of a device opened through the C ABI
directly, and ctx.rawHandle() goes the other way, so this can be introduced
into existing importc code a call at a time.

- Writing to a dongle on another machine: ctx.openRelayed(exchange) on your
licence server returns a Dongle whose messages exchange (a RelayProc,
seq[uint8] -> seq[uint8]) carries to the customer's machine, where
dongle.relay(request) passes each one to the local dongle and returns the
reply. RelayMax is the largest message, in bytes.

Read ../../docs/integration-security.md
before writing the check. if not dongle.isGenuine(): quit() compiles to a
conditional jump, and patching one of those in a release binary is a beginner
exercise. Route something the program needs through appEncrypt/appDecrypt,
so removing the check removes the data.

Links

- KeyNub License Dongle for Nim: the product, and how to
order one

- Source, samples and issue tracker on GitHub

- Native library for your platform
```
