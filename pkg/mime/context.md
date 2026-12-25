# mime

> Library for attaching files to emails.

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/mime.html)

**Archived repository.**

[Repository](https://github.com/enthus1ast/nimMime) · [Manifest](https://github.com/enthus1ast/nimMime/blob/HEAD/mime.nimble)

## Installation

Nimble: `nimble install mime` · Atlas: `atlas use mime`

## Metadata

- License: MIT
- Owner: enthus1ast
- Author: enthus1ast
- Latest tag: v0.0.3
- Development manifest: 0.0.5
- Requires Nim: >= 1.2.0
- Last commit date: 2026-11-06
- Stars: 23
- Documentation: unavailable

Tags: [mime](https://nimble.eu.org/categories/mime.md), [email](https://nimble.eu.org/categories/email.md), [mail](https://nimble.eu.org/categories/mail.md), [attachment](https://nimble.eu.org/categories/attachment.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.2.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 1](https://nimble.eu.org/api/v1/packages/mime/dependents.json)

## API and examples

[README examples (3)](https://nimble.eu.org/examples/mime.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/mime.json) · [versions](https://nimble.eu.org/api/v1/packages/mime/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/mime/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/mime/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/mime/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/mime/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=mime,flysystem,mimedb,mailclient)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[mime](https://nimble.eu.org/pkg/mime.md) | Selected | — | >= 1.2.0 | MIT | 2026-11-06 | 1
[flysystem](https://nimble.eu.org/pkg/flysystem.md) | #mime | — | >= 2.0.0 | MIT | 2026-11-19 | 7
[mimedb](https://nimble.eu.org/pkg/mimedb.md) | #mime | — | >= 2.0.0 | MIT | 2026-11-15 | 6
[mailclient](https://nimble.eu.org/pkg/mailclient.md) | #email | — | >= 2.0.0 | MIT | 2026-03-26 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/enthus1ast/nimMime/blob/HEAD/README.md)

```text
Use https://github.com/openpeeps/openparser/ instead!

mime - attach files to emails

Nim's standard library does not support attaching files to emails. This library provides you with the tools to do it.

- Please note that this is a work in process.

- Please give feedback how you would like to use a "mime.nim"

It implements "quoted printables" https://en.wikipedia.org/wiki/Quoted-printable
and also introduces a MimeMessage object.

Example sending email with attachment:

import mime, smtp

## Compose your mime message
var
  file = newAttachment("<i am the file content>", "filename.txt", QUOTED_PRINTABLES)
  file2 = newAttachment("<i am another file content>", "filename2.txt", BASE64)
  pdf = newAttachment(readFile("important.pdf"), filename = "important.pdf")

pdf.encodeQuotedPrintables()

var email = newEmail("Hello friend", "Iñtërnâtiônàlizætiøn☃💩", "sender@example.org", @["to@example.org"], attachments = @[file,file2,pdf])

## Send it using smtp.nim
var smtpConn = newSmtp(
  useSsl=true,
  debug=true
)
smtpConn.connect("myemailserver.loc", 587.Port)
smtpConn.auth("sender@example.loc", "mypassword")
smtpConn.sendMail("sender@example.org",  @["to@example.org"] , $email.finalize())
smtpConn.close()

Example sending email with body and attachment:

import mime, smtp

const smtpAddress = "mailserver.com"
const smtpPort = 465
const smtpUser  = "123456"
const smtpPassword = "pass"
const smtpFrom = "test@maildomain.com"

var multi = newMimeMessage()

# Main data
multi.body = "In multipart messages this is just a comment for incompatible clients"
multi.header["to"] = @["to@domain.com"].mimeList
multi.header["subject"] = "Email subject"

# Add text to email body
var first = newMimeMessage()
first.header["Content-Type"] = "text/plain"
first.body = "I show up in the email!"
multi.parts.add first

# Add attachement
var image = newAttachment(readFile("tests/logo.png"), filename = "logo.png")
image.encodeQuotedPrintables()
multi.parts.add image

# Send it using smtp.nim
var smtpConn = newSmtp(
  useSsl=true,
  debug=true
)
smtpConn.connect(smtpAddress, smtpPort.Port)
smtpConn.auth(smtpUser, smtpPassword)
smtpConn.sendMail(smtpFrom,  @["to@domain.com"], $multi.finalize())
smtpConn.close()

A multipart example of an email could look like:

for name in @["hans", "peter"]:
  var envelope = newMimeMessage()
  envelope.header["to"] = name & "@example.org"
  envelope.header["cc"] = @["boss1@example.org", "boss2@example.org"].mimeList()
  envelope.header["subject"] = mimeEncoder("Iñtërnâtiônàlizætiøn☃💩", QUOTED_PRINTABLES, true)

  # in multipart the body just contains a warning
  envelope.body = "Warning to old clients: This is a multipart MIME message! "

  var msg = newMimeMessage()
  # in multipart first part is normally displayed by mail agents.
  msg.body = "Dear $# ..." % @[name]
  envelope.parts.add msg # adding to parts turns the message into multipart.

  # newAttachement returns a prefilled MimeMessage
  if name == "hans": # only hans gets an attachment
    var forhans = newAttachment("<content of image.png>", "image.png", BASE64)
    envelope.parts.add forhans

    var anotherforhans = newAttachment("<content of image.png>", "image.png", QUOTED_PRINTABLES)
    envelope.parts.add anotherforhans
  envelope.finalize() # computes boundary etc...
  echo $envelope
  echo "===================================================="
```
