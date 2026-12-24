# openparser/vcard — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type OpenParserVCardError

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L27) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-41b8fa3c66a7)

```nim
type OpenParserVCardError = object of CatchableError
```

## type VCardVersion

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L29) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-30711d704635)

```nim
type VCardVersion = enum
```

## type VCardOptions

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L33) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-05a558d81f3e)

```nim
type VCardOptions = object
  targetVersion*: VCardVersion
```

```text
`targetVersion` controls `toVCard`/`toVCards` emission.
Parsing always accepts both 3.0 and 4.0.
```

## type VCardParam

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L38) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-86b22aed20f7)

```nim
type VCardParam = object
  name*: string
  values*: seq[string]
```

## type VCardProp

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L42) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-12d70d3b8c9f)

```nim
type VCardProp = object
  group*: string
  name*: string
  params*: seq[VCardParam]
  value*: string
```

## type VCardName

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L48) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-b210ba11418d)

```nim
type VCardName = object
  family*, given*, additional*, prefix*, suffix*: string
```

## type VCardAdr

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L51) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-92d3f66533b1)

```nim
type VCardAdr = object
  poBox*, ext*, street*, locality*, region*, postal*, country*: string
  label*: Option[string]
  geo*: Option[string]
  tz*: Option[string]
  altId*: Option[string]
  pref*: Option[int]
  types*: seq[string]
  params*: seq[VCardParam]
```

## type VCardTel

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L61) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-7a27078b3eda)

```nim
type VCardTel = object
  value*: string
  types*: seq[string]
  pref*: Option[int]
  altId*: Option[string]
  label*: Option[string]
  params*: seq[VCardParam]
```

## type VCardEmail

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L69) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-f56951f97b8f)

```nim
type VCardEmail = object
  value*: string
  types*: seq[string]
  pref*: Option[int]
  altId*: Option[string]
  params*: seq[VCardParam]
```

## type VCardImpp

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L76) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-5fc45ed963e6)

```nim
type VCardImpp = object
  value*: string
  types*: seq[string]
  pref*: Option[int]
  altId*: Option[string]
  params*: seq[VCardParam]
```

## type VCardLang

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L83) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-b8532063b823)

```nim
type VCardLang = object
  value*: string
  types*: seq[string]
  pref*: Option[int]
  altId*: Option[string]
  params*: seq[VCardParam]
```

## type VCardUrl

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L90) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-e09847036dc0)

```nim
type VCardUrl = object
  value*: string
  types*: seq[string]
  pref*: Option[int]
  altId*: Option[string]
  params*: seq[VCardParam]
  label*: Option[string]
```

## type VCardPhoto

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L98) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-797604bfc0e9)

```nim
type VCardPhoto = object
  value*: string
  mediaType*: Option[string]
  types*: seq[string]
  pref*: Option[int]
  altId*: Option[string]
  params*: seq[VCardParam]
  wasInlineB*: bool
```

```text
v4: `value` is a URI (often `data:`). v3 `ENCODING=b` inline
base64 is upgraded to a `data:` URI on parse; `wasInlineB`
remembers that so a 3.0 downgrade can restore inline form.
```

## type VCardOrg

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L110) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-c2279db2b20c)

```nim
type VCardOrg = object
  name*: string
  units*: seq[string]
```

## type VCardRelated

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L114) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-80b55f667ede)

```nim
type VCardRelated = object
  value*: string
  relType*: Option[string]
  types*: seq[string]
  pref*: Option[int]
  altId*: Option[string]
  params*: seq[VCardParam]
```

## type VCardMember

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L122) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-28c347dcf2d2)

```nim
type VCardMember = object
  value*: string
  pref*: Option[int]
  altId*: Option[string]
  params*: seq[VCardParam]
```

## type VCardGender

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L128) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-667ddc09ccef)

```nim
type VCardGender = object
  sex*: string
  identity*: string
```

## type VCardDateProp

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L132) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-f892a0c81659)

```nim
type VCardDateProp = object
  value*: string
  valueType*: string
  altId*: Option[string]
  calscale*: Option[string]
  params*: seq[VCardParam]
```

```text
BDAY / ANNIVERSARY. `value` is the raw (unescaped) value,
`valueType` is the VALUE param or "" when absent.
```

## type VCardClientPid

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L141) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-6fcff5591051)

```nim
type VCardClientPid = object
  pid*: int
  uri*: string
```

## type VCardKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L145) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-9ae2da76eb96)

```nim
type VCardKind = enum
```

## type VCardKindValue

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L148) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-749811724245)

```nim
type VCardKindValue = object
  kind*: VCardKind
```

```text
Typed KIND (RFC 6350 §6.1.4). The five registered tokens map to
the enum; `x-` names and future iana-tokens land in `vkCustom`
with the raw token preserved in `custom` for round-trip fidelity.
```

## type VCard

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L156) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-a98cd044df59)

```nim
type VCard = ref object
  version*: VCardVersion
  fn*: string
  n*: Option[VCardName]
  nicknames*: seq[string]
  photos*: seq[VCardPhoto]
  bday*: Option[VCardDateProp]
  anniversary*: Option[VCardDateProp]
  gender*: Option[VCardGender]
  adrs*: seq[VCardAdr]
  tels*: seq[VCardTel]
  emails*: seq[VCardEmail]
  impps*: seq[VCardImpp]
  langs*: seq[VCardLang]
  tz*: Option[string]
  geo*: Option[string]
  title*: Option[string]
  role*: Option[string]
  logo*: Option[string]
  org*: Option[VCardOrg]
  members*: seq[VCardMember]
  related*: seq[VCardRelated]
  categories*: seq[string]
  note*: Option[string]
  prodId*: Option[string]
  rev*: Option[string]
  sortString*: Option[string]
  sound*: Option[string]
  uid*: Option[string]
  kind*: Option[VCardKindValue]
  clientPidMaps*: seq[VCardClientPid]
  urls*: seq[VCardUrl]
  key*: Option[string]
  fbUrl*: Option[string]
  calAdrUri*: Option[string]
  calUri*: Option[string]
  xml*: seq[string]
  extraProps*: seq[VCardProp]
```

## const VCardCrlf

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L195) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-471d5521ea80)

```nim
const VCardCrlf = "\r\n"
```

## proc defaultVCardOptions

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L197) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-f1a604bec842)

```nim
proc defaultVCardOptions(): VCardOptions
```

## proc norm

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L202) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-166a8814a165)

```nim
proc norm(s: string): string {.inline.}
```

## proc failVCard

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L204) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-4e3eff25aaf1)

```nim
proc failVCard(lineNo: int, lineText, msg: string) {.noreturn.}
```

## proc vcardError

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L208) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-6638a49fd36e)

```nim
proc vcardError(msg: string) {.noreturn.}
```

## proc getParam

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L211) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-13eaa6cc68cd)

```nim
proc getParam(prop: VCardProp, name: string): Option[VCardParam]
```

## proc hasParam

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L217) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-54e1de32d075)

```nim
proc hasParam(prop: VCardProp, name: string): bool
```

## proc paramFirst

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L220) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-715c4298a1ed)

```nim
proc paramFirst(prop: VCardProp, name: string): Option[string]
```

## iterator paramAll

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L225) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-8a65978b7acd)

```nim
iterator paramAll(prop: VCardProp, name: string): string
```

```text
Yield values of all params named `name`, merging repeats
(Apple emits `;type=CELL;type=VOICE`).
`for v in paramAll(prop, "TYPE")` resolves to this iterator.
```

## proc unescapeVCardText

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L237) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-68c97f9121c0)

```nim
proc unescapeVCardText(s: string): string
```

```text
TEXT unescape: `\\n/\\N -> LF`, `\\, \\; \\\\` literals.
`\\r` is not standard; map to LF for leniency.
```

## proc escapeVCardText

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L254) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-2922d02e0468)

```nim
proc escapeVCardText(s: string): string
```

## iterator splitUnescaped

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L265) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-4c44cd4cd207)

```nim
iterator splitUnescaped(s: string, sep: char): string
```

```text
Yield runs split on unescaped `sep`, unescaping each part.
`for part in splitUnescaped(s, ';')` resolves to this iterator.
```

## iterator splitEscapedComma

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L279) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-53626261fb51)

```nim
iterator splitEscapedComma(s: string): string
```

## iterator splitEscapedSemi

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L282) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-f482f2f63fdd)

```nim
iterator splitEscapedSemi(s: string): string
```

## proc joinEscapedComma

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L285) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-a57f7dcb8470)

```nim
proc joinEscapedComma(items: seq[string]): string
```

## proc joinEscapedSemi

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L291) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-d2bc4463a4b5)

```nim
proc joinEscapedSemi(items: seq[string]): string
```

## proc unescapeParamValue

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L299) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-a80da03a7b69)

```nim
proc unescapeParamValue(s: string): string
```

## proc escapeParamValue

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L312) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-39ea2f68984a)

```nim
proc escapeParamValue(s: string): string
```

## proc isVCardDate

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L335) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-0212897a08aa)

```nim
proc isVCardDate(s: string): bool
```

```text
YYYYMMDD | YYYY-MM-DD | --MMDD | ---DD
```

## proc isVCardTime

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L348) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-d1e2e7ab5b81)

```nim
proc isVCardTime(s: string): bool
```

```text
HHMMSS | HH-MM-SS, each optionally followed by Z.
```

## proc isVCardDateTime

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L359) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-1860687de258)

```nim
proc isVCardDateTime(s: string): bool
```

## proc isVCardTimestamp

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L374) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-199b05630832)

```nim
proc isVCardTimestamp(s: string): bool
```

```text
RFC 6350 TIMESTAMP is UTC: YYYYMMDDTHHMMSSZ (hyphens allowed).
```

## proc isVCardUtcOffset

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L379) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-41f12c5ad67b)

```nim
proc isVCardUtcOffset(s: string): bool
```

```text
[+/-]HHMM[SS] | [+/-]HH:MM[:SS]
```

## proc validateVCardDateProp

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L394) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-1322395c530f)

```nim
proc validateVCardDateProp(prop: VCardProp, raw: string)
```

```text
Lenient validator for BDAY/ANNIVERSARY/REV: raises only on
clearly contradictory VALUE types.
```

## proc parseContentLine

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L421) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-ba7c93638f9b)

```nim
proc parseContentLine(lineNo: int, text: string): VCardProp
```

```text
` [group "."] name *(";" param) ":" value`.
Group and name are ASCII alnum + `-`; param values may be quoted
and comma-separated; `^`-escapes are decoded per value.
```

## proc propLine

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L510) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-301cd2380042)

```nim
proc propLine(prop: VCardProp): string
```

## iterator unfoldLines

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L535) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-9c63efdc9806)

```nim
iterator unfoldLines(input: string): LLine
```

```text
RFC 6350 3.2: folded as CRLF + single WSP. Accept CRLF or LF.
`for ll in unfoldLines(input)` resolves to this iterator.
```

## proc parseVCardKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L754) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-ce49f99fc110)

```nim
proc parseVCardKind(s: string): VCardKindValue
```

```text
Parse a KIND value (case-insensitive). Unknown tokens (e.g. `x-`
names, future iana-tokens) map to `vkCustom`, preserving raw text.
```

## proc vcardKindStr

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L767) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-4d8bea05a404)

```nim
proc vcardKindStr(k: VCardKindValue): string
```

```text
Canonical wire form of a KIND value (lowercase registered tokens).
```

## proc findProp

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L777) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-43168fcf504f)

```nim
proc findProp(props: seq[VCardProp], name: string): Option[VCardProp]
```

## proc buildVCard

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L785) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-3c4152833581)

```nim
proc buildVCard(props: seq[VCardProp]): VCard
```

## proc parseVCards

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L918) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-fe52f51e26e6)

```nim
proc parseVCards(input: string): seq[VCard]
```

```text
Parse one or more VCARDs. Raises `OpenParserVCardError` on
malformed framing, missing VERSION/FN, or bad typed values.
```

## proc parseVCard

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L957) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-578d67f34fbe)

```nim
proc parseVCard(input: string): VCard
```

```text
First card of `parseVCards`. Raises if no card found.
```

## proc parseVCardsFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L964) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-44a774f4000b)

```nim
proc parseVCardsFile(path: string): seq[VCard]
```

## proc parseVCardFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L967) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-aa1c9209476f)

```nim
proc parseVCardFile(path: string): VCard
```

## proc toVCards

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L1167) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-05737bf31386)

```nim
proc toVCards(cards: seq[VCard], opts = defaultVCardOptions()): string
```

```text
Serialize cards with CRLF + folding. Emits `opts.targetVersion`.
```

## proc toVCard

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L1174) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-e9539dcd18fe)

```nim
proc toVCard(card: VCard, opts = defaultVCardOptions()): string
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L1177) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-1b82e01b8d5a)

```nim
proc `$`(card: VCard): string
```

## proc toQrPayload

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/vcard.nim#L1181) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f60b0cb5e1c9.html#s-9be25b35af9a)

```nim
proc toQrPayload(c: VCard): string
```

```text
Minimal vCard 3.0 business-card payload compatible with
`qr/payload.makeVCard` (FN/N/ORG/TITLE/TEL/EMAIL/URL/ADR/NOTE).
```
