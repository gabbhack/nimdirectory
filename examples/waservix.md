# waservix examples

[waservix](https://nimble.eu.org/pkg/waservix.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/TekservixHQ/waservix-nim/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=waservix-7c5038a458b438a8)

```nim
import std/[os, json], waservix

let wa = newWAservix(getEnv("WASERVIX_KEY"))

let res = wa.sendText("+15551234567", "Hello Aline, your order is ready")
echo res["msgId"].getInt     # 58213 (status "in_progress")

discard wa.sendImage("+15551234567", "https://example.com/product.jpg", "Back in stock")
discard wa.sendDocument("+15551234567", "https://example.com/inv-1042.pdf", "Invoice-1042.pdf", "Your invoice")
discard wa.sendLocation("+15551234567", -1.9441, 30.0619, "Our shop")
discard wa.sendMessage("120363040000000000@g.us", %*{"text": "Team meeting at 3pm"})

echo wa.getMessageInfo("58213")     # queued, sent, delivered, read, played or failed
echo wa.onWhatsApp("+15551234567")  # {"exists": true, "jid": ...}
echo wa.getStatus()                 # {"status": "connected"}
echo wa.request("GET", "/groups")   # any other endpoint
```
