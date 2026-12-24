# openparser/ical — openparser 0.4.10

[Version index](https://nimble.eu.org/docs/openparser/0.4.10/index.md) · [Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type OpenParserIcalError

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L27) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-84204c7b7339)

```nim
type OpenParserIcalError = object of CatchableError
```

## type IcalDateTime

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L29) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-e93809e8f41c)

```nim
type IcalDateTime = object
  year*, month*, day*: int
  hasTime*: bool
  hour*, minute*, second*: int
  isUtc*: bool
```

## type IcalDuration

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L35) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-1c1be4fcb06e)

```nim
type IcalDuration = object
  negative*: bool
  weeks*, days*, hours*, minutes*, seconds*: int
```

## type IcalDt

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L39) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-4b5188b92a58)

```nim
type IcalDt = object
  dt*: IcalDateTime
  tzid*: Option[string]
```

## type IcalParam

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L43) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-3cff0fdbce52)

```nim
type IcalParam = object
  name*: string
  values*: seq[string]
```

## type IcalProp

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L47) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-1802c79778e5)

```nim
type IcalProp = object
  name*: string
  params*: seq[IcalParam]
  value*: string
```

## type IcalPerson

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L52) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-6c1a1618d377)

```nim
type IcalPerson = object
  uri*: string
  cn*: Option[string]
  params*: seq[IcalParam]
```

## type IcalTriggerKind

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L57) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-c5c59aa0cd2b)

```nim
type IcalTriggerKind = enum trkRelative, trkAbsolute
```

## type IcalTrigger

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L58) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-1db17521c5b8)

```nim
type IcalTrigger = object
  kind*: IcalTriggerKind
```

## type IcalAlarm

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L63) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-53b2cbf1963a)

```nim
type IcalAlarm = ref object
  action*: string
  trigger*: Option[IcalTrigger]
  description*: Option[string]
  summary*: Option[string]
  repeatCount*: Option[int]
  duration*: Option[IcalDuration]
  attendees*: seq[IcalPerson]
  extraProps*: seq[IcalProp]
```

## type IcalTzObservance

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L73) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-f97214c1db00)

```nim
type IcalTzObservance = ref object
  dtstart*: Option[IcalDateTime]
  offsetFrom*: Option[string]
  offsetTo*: Option[string]
  names*: seq[string]
  rrule*: Option[string]
  extraProps*: seq[IcalProp]
```

## type IcalTimezone

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L81) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-dd67d544f775)

```nim
type IcalTimezone = ref object
  tzid*: string
  standard*: seq[IcalTzObservance]
  daylight*: seq[IcalTzObservance]
  extraProps*: seq[IcalProp]
```

## type IcalEvent

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L87) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-b03eb63f7f1f)

```nim
type IcalEvent = ref object
  uid*: string
  dtstamp*: Option[IcalDt]
  dtStart*: Option[IcalDt]
  dtEnd*: Option[IcalDt]
  duration*: Option[IcalDuration]
  summary*: Option[string]
  description*: Option[string]
  location*: Option[string]
  status*: Option[string]
  transparency*: Option[string]
  classification*: Option[string]
  priority*: Option[int]
  sequenceNum*: Option[int]
  created*: Option[IcalDt]
  lastModified*: Option[IcalDt]
  url*: Option[string]
  organizer*: Option[IcalPerson]
  attendees*: seq[IcalPerson]
  categories*: seq[string]
  rrule*: Option[string]
  exdates*: seq[IcalDt]
  attachments*: seq[string]
  recurrenceId*: Option[IcalDt]
  alarms*: seq[IcalAlarm]
  extraProps*: seq[IcalProp]
```

## type IcalTodo

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L114) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-e92162f5575f)

```nim
type IcalTodo = ref object
  uid*: string
  dtstamp*: Option[IcalDt]
  dtStart*: Option[IcalDt]
  due*: Option[IcalDt]
  completed*: Option[IcalDt]
  summary*: Option[string]
  description*: Option[string]
  location*: Option[string]
  status*: Option[string]
  classification*: Option[string]
  priority*: Option[int]
  sequenceNum*: Option[int]
  created*: Option[IcalDt]
  lastModified*: Option[IcalDt]
  url*: Option[string]
  organizer*: Option[IcalPerson]
  attendees*: seq[IcalPerson]
  categories*: seq[string]
  rrule*: Option[string]
  percentComplete*: Option[int]
  alarms*: seq[IcalAlarm]
  extraProps*: seq[IcalProp]
```

## type IcalJournal

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L138) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-e77cabcb81dd)

```nim
type IcalJournal = ref object
  uid*: string
  dtstamp*: Option[IcalDt]
  summary*: Option[string]
  description*: Option[string]
  status*: Option[string]
  classification*: Option[string]
  organizer*: Option[IcalPerson]
  categories*: seq[string]
  attendees*: seq[IcalPerson]
  extraProps*: seq[IcalProp]
```

## type IcalGenericSub

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L150) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-dd78370edd1f)

```nim
type IcalGenericSub = object
  name*: string
  props*: seq[IcalProp]
  children*: seq[IcalGenericSub]
```

## type IcalOther

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L155) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-29eb341391a1)

```nim
type IcalOther = ref object
  name*: string
  props*: seq[IcalProp]
  children*: seq[IcalGenericSub]
```

## type IcalComponentKind

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L160) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-75607eb3c601)

```nim
type IcalComponentKind = enum
```

## type IcalComponent

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L163) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-d346e3943a2f)

```nim
type IcalComponent {.acyclic.} = ref object
  kind*: IcalComponentKind
```

## type IcalCalendar

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L171) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-de1f0b09cd3a)

```nim
type IcalCalendar = ref object
  prodId*: Option[string]
  version*: Option[string]
  calscale*: Option[string]
  `method`*: Option[string]
  extraProps*: seq[IcalProp]
  components*: seq[IcalComponent]
```

## const IcalCrlf

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L179) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-d21fb05957fd)

```nim
const IcalCrlf = "\r\n"
```

## proc norm

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L184) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-c690c945ea94)

```nim
proc norm(s: string): string {.inline.}
```

## proc failIcal

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L186) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-98e276f4f823)

```nim
proc failIcal(lineNo: int, lineText, msg: string) {.noreturn.}
```

## proc icalError

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L190) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-e637499b726c)

```nim
proc icalError(msg: string) {.noreturn.}
```

## proc getParam

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L193) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-5f851bd76f1d)

```nim
proc getParam(prop: IcalProp, name: string): Option[IcalParam]
```

## proc hasParam

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L199) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-e77f7bf6607e)

```nim
proc hasParam(prop: IcalProp, name: string): bool
```

## proc paramFirst

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L201) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-da72463dd322)

```nim
proc paramFirst(prop: IcalProp, name: string): Option[string]
```

## proc unescapeIcalText

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L208) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-cfd0762f378c)

```nim
proc unescapeIcalText(s: string): string
```

## proc escapeIcalText

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L222) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-b0800dee5edf)

```nim
proc escapeIcalText(s: string): string
```

## iterator splitEscapedComma

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L233) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-9bc5713cc96a)

```nim
iterator splitEscapedComma(s: string): string
```

```text
Yield runs split on unescaped ',' then unescape each part.
`for part in splitEscapedComma(s)` resolves to this iterator.
```

## proc joinEscapedComma

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L250) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-39e37fca3a79)

```nim
proc joinEscapedComma(items: seq[string]): string
```

## proc parseIcalDateTime

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L258) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-f13cb298a31d)

```nim
proc parseIcalDateTime(s: string): IcalDateTime
```

```text
Accepts YYYYMMDD or YYYYMMDDTHHMMSS[Z]
```

## proc formatIcalDateTime

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L295) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-f19cb908ba64)

```nim
proc formatIcalDateTime(dt: IcalDateTime): string
```

## proc parseIcalDt

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L307) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-25a6cd2ab099)

```nim
proc parseIcalDt(prop: IcalProp): IcalDt
```

## proc parseIcalDuration

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L314) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-314323be74f5)

```nim
proc parseIcalDuration(s: string): IcalDuration
```

## proc formatIcalDuration

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L357) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-4c6c8409cd25)

```nim
proc formatIcalDuration(d: IcalDuration): string
```

## proc totalSeconds

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L369) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-b733dba20f26)

```nim
proc totalSeconds(d: IcalDuration): int64
```

## proc parseIcalTrigger

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L380) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-82c1b9e8eabb)

```nim
proc parseIcalTrigger(s: string): IcalTrigger
```

## proc formatIcalTrigger

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L389) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-3a727837b5c7)

```nim
proc formatIcalTrigger(t: IcalTrigger): string
```

## proc parseIcalPerson

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L396) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-d32900ca19c5)

```nim
proc parseIcalPerson(prop: IcalProp): IcalPerson
```

## proc formatPersonProp

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L401) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-2a9c7b517315)

```nim
proc formatPersonProp(name: string, p: IcalPerson): IcalProp
```

## proc parseContentLine

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L419) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-422bb8196559)

```nim
proc parseContentLine(lineNo: int, text: string): IcalProp
```

## proc propLine

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L514) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-70b26c6ced47)

```nim
proc propLine(prop: IcalProp): string
```

## iterator unfoldLines

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L534) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-7f049eb3bc6f)

```nim
iterator unfoldLines(input: string): LLine
```

```text
RFC 5545 3.1: long lines folded as CRLF + single WSP. Accept CRLF or LF
input. Continuation leading WSP is removed, lines are rejoined.
`for ll in unfoldLines(input)` resolves to this iterator.
```

## proc findProp

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L657) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-b537136b8e01)

```nim
proc findProp(props: seq[IcalProp], name: string): Option[IcalProp]
```

## proc buildCalendar

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L863) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-ad72b6c9197a)

```nim
proc buildCalendar(tree: CompTree): IcalCalendar
```

## proc parseIcal

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L881) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-3ac8dc5a68cd)

```nim
proc parseIcal(input: string): IcalCalendar
```

```text
Parse an iCalendar string per RFC 5545. Single VCALENDAR expected.
```

## proc parseIcalFile

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L903) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-7fc2cbea65fe)

```nim
proc parseIcalFile(path: string): IcalCalendar
```

```text
Convenience file overload via `readFile`.
```

## proc writeIcalDt

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L909) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-3205269b65d3)

```nim
proc writeIcalDt(d: IcalDt): string
```

## proc toIcal

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L1092) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-350ab84f8d97)

```nim
proc toIcal(cal: IcalCalendar): string
```

```text
Serialize `cal` to RFC 5545 text with CRLF and folding.
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/ical.nim#L1115) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40d2ecae35ca.html#s-a5e3e0c1d613)

```nim
proc `$`(cal: IcalCalendar): string
```
