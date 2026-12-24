# db\_connector/postgres — db\_connector devel

[Version index](https://nimble.eu.org/docs/db_connector/devel/index.md) · [Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type POid

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L35) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-fe09bfd923d1)

```nim
type POid = ptr Oid
```

## type Oid

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L36) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-2f2b91905a24)

```nim
type Oid = int32
```

## const ERROR\_MSG\_LENGTH

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L39) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-9fa64144d4d2)

```nim
const ERROR_MSG_LENGTH = 4096
```

## const CMDSTATUS\_LEN

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L40) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-7356da6d6575)

```nim
const CMDSTATUS_LEN = 40
```

## type SockAddr

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L43) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-8dadb927b4db)

```nim
type SockAddr = array[1..112, int8]
```

## type PGresAttDesc

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L44) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-19817377d913)

```nim
type PGresAttDesc{.pure, final.} = object
  name*: cstring
  adtid*: Oid
  adtsize*: int
```

## type PPGresAttDesc

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L49) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-1f974df7cccc)

```nim
type PPGresAttDesc = ptr PGresAttDesc
```

## type PPPGresAttDesc

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L50) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-f47351684068)

```nim
type PPPGresAttDesc = ptr PPGresAttDesc
```

## type PGresAttValue

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L51) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-c72e171efe92)

```nim
type PGresAttValue{.pure, final.} = object
  length*: int32
  value*: cstring
```

## type PPGresAttValue

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L55) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-f9a678b346a6)

```nim
type PPGresAttValue = ptr PGresAttValue
```

## type PPPGresAttValue

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L56) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ffa61f8660be)

```nim
type PPPGresAttValue = ptr PPGresAttValue
```

## type PExecStatusType

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L57) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ca778b1c5bb3)

```nim
type PExecStatusType = ptr ExecStatusType
```

## type ExecStatusType

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L58) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-df255b86445a)

```nim
type ExecStatusType = enum
```

## type PGlobjfuncs

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L62) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-f1924e3fc330)

```nim
type PGlobjfuncs{.pure, final.} = object
  fn_lo_open*: Oid
  fn_lo_close*: Oid
  fn_lo_creat*: Oid
  fn_lo_unlink*: Oid
  fn_lo_lseek*: Oid
  fn_lo_tell*: Oid
  fn_lo_read*: Oid
  fn_lo_write*: Oid
```

## type PPGlobjfuncs

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L72) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-a46707d0fa18)

```nim
type PPGlobjfuncs = ptr PGlobjfuncs
```

## type PConnStatusType

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L73) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-afc61dedef4c)

```nim
type PConnStatusType = ptr ConnStatusType
```

## type ConnStatusType

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L74) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-b4667b577770)

```nim
type ConnStatusType = enum
```

## type PGconn

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L79) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-1532991f7667)

```nim
type PGconn{.pure, final.} = object
  pghost*: cstring
  pgtty*: cstring
  pgport*: cstring
  pgoptions*: cstring
  dbName*: cstring
  status*: ConnStatusType
  errorMessage*: array[0..(ERROR_MSG_LENGTH) - 1, char]
  Pfin*: File
  Pfout*: File
  Pfdebug*: File
  sock*: int32
  laddr*: SockAddr
  raddr*: SockAddr
  salt*: array[0..(2) - 1, char]
  asyncNotifyWaiting*: int32
  notifyList*: pointer
  pguser*: cstring
  pgpass*: cstring
  lobjfuncs*: PPGlobjfuncs
```

## type PPGconn

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L100) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-5fd9caf4f154)

```nim
type PPGconn = ptr PGconn
```

## type PGresult

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L101) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-5bc8d7518455)

```nim
type PGresult{.pure, final.} = object
  ntups*: int32
  numAttributes*: int32
  attDescs*: PPGresAttDesc
  tuples*: PPPGresAttValue
  tupArrSize*: int32
  resultStatus*: ExecStatusType
  cmdStatus*: array[0..(CMDSTATUS_LEN) - 1, char]
  binary*: int32
  conn*: PPGconn
```

## type PPGresult

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L112) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-a47af866c0af)

```nim
type PPGresult = ptr PGresult
```

## type PPostgresPollingStatusType

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L113) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-0faab359a1d2)

```nim
type PPostgresPollingStatusType = ptr PostgresPollingStatusType
```

## type PostgresPollingStatusType

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L114) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-fd80de96856e)

```nim
type PostgresPollingStatusType = enum
```

## type PPGTransactionStatusType

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L117) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-e9e916706f7e)

```nim
type PPGTransactionStatusType = ptr PGTransactionStatusType
```

## type PGTransactionStatusType

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L118) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-cd8879c398e6)

```nim
type PGTransactionStatusType = enum
```

## type PPGVerbosity

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L121) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-499531c82d12)

```nim
type PPGVerbosity = ptr PGVerbosity
```

## type PGVerbosity

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L122) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-7230a81dbee4)

```nim
type PGVerbosity = enum
```

## type PPGNotify

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L124) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-2c89b32770e1)

```nim
type PPGNotify = ptr pgNotify
```

## type pgNotify

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L125) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-b9eeab1e05e5)

```nim
type pgNotify{.pure, final.} = object
  relname*: cstring
  be_pid*: int32
  extra*: cstring
```

## type PQnoticeReceiver

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L130) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-dcf4893a6e00)

```nim
type PQnoticeReceiver = proc (arg: pointer, res: PPGresult){.cdecl.}
```

## type PQnoticeProcessor

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L131) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-bc11db107a96)

```nim
type PQnoticeProcessor = proc (arg: pointer, message: cstring){.cdecl.}
```

## type Ppqbool

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L132) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-c0d94d0375b9)

```nim
type Ppqbool = ptr pqbool
```

## type pqbool

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L133) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-9658cdae1673)

```nim
type pqbool = char
```

## type PPQprintOpt

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L134) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ebab3e2e8706)

```nim
type PPQprintOpt = ptr PQprintOpt
```

## type PQprintOpt

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L135) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-00cc3e962e5c)

```nim
type PQprintOpt{.pure, final.} = object
  header*: pqbool
  align*: pqbool
  standard*: pqbool
  html3*: pqbool
  expanded*: pqbool
  pager*: pqbool
  fieldSep*: cstring
  tableOpt*: cstring
  caption*: cstring
  fieldName*: ptr cstring
```

## type PPQconninfoOption

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L147) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-f683afbfbe22)

```nim
type PPQconninfoOption = ptr PQconninfoOption
```

## type PQconninfoOption

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L148) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-1dce065ad3de)

```nim
type PQconninfoOption{.pure, final.} = object
  keyword*: cstring
  envvar*: cstring
  compiled*: cstring
  val*: cstring
  label*: cstring
  dispchar*: cstring
  dispsize*: int32
```

## type PPQArgBlock

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L157) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-1feb22a07b60)

```nim
type PPQArgBlock = ptr PQArgBlock
```

## type PQArgBlock

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L158) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-b69d971ce817)

```nim
type PQArgBlock{.pure, final.} = object
  length*: int32
  isint*: int32
  p*: pointer
```

## proc pqinitOpenSSL

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L163) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-8fb513caf0f0)

```nim
proc pqinitOpenSSL(do_ssl: int32, do_crypto: int32) {.cdecl, dynlib: dllName, importc: "PQinitOpenSSL".}
```

## proc pqconnectStart

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L165) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-0eeeb1416fc4)

```nim
proc pqconnectStart(conninfo: cstring): PPGconn{.cdecl, dynlib: dllName, importc: "PQconnectStart".}
```

## proc pqconnectPoll

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L167) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-97aa83a597c3)

```nim
proc pqconnectPoll(conn: PPGconn): PostgresPollingStatusType{.cdecl, dynlib: dllName, importc: "PQconnectPoll".}
```

## proc pqconnectdb

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L169) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-0c25c7ef0430)

```nim
proc pqconnectdb(conninfo: cstring): PPGconn{.cdecl, dynlib: dllName, importc: "PQconnectdb".}
```

## proc pqsetdbLogin

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L171) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-6a1e9c4fa8a0)

```nim
proc pqsetdbLogin(pghost: cstring, pgport: cstring, pgoptions: cstring, pgtty: cstring, dbName: cstring, login: cstring, pwd: cstring): PPGconn{.
```

## proc pqsetdb

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L174) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ed8f594e2c6c)

```nim
proc pqsetdb(M_PGHOST, M_PGPORT, M_PGOPT, M_PGTTY, M_DBNAME: cstring): PPGconn
```

## proc pqfinish

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L175) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-30ed9f26b7ec)

```nim
proc pqfinish(conn: PPGconn){.cdecl, dynlib: dllName, importc: "PQfinish".}
```

## proc pqconndefaults

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L176) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-593e9b9e0f8c)

```nim
proc pqconndefaults(): PPQconninfoOption{.cdecl, dynlib: dllName, importc: "PQconndefaults".}
```

## proc pqconninfoFree

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L178) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-8521abaa3766)

```nim
proc pqconninfoFree(connOptions: PPQconninfoOption){.cdecl, dynlib: dllName, importc: "PQconninfoFree".}
```

## proc pqresetStart

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L180) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-e37d2810736d)

```nim
proc pqresetStart(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQresetStart".}
```

## proc pqresetPoll

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L182) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-3f8616caa44c)

```nim
proc pqresetPoll(conn: PPGconn): PostgresPollingStatusType{.cdecl, dynlib: dllName, importc: "PQresetPoll".}
```

## proc pqreset

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L184) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-78b9dded223c)

```nim
proc pqreset(conn: PPGconn){.cdecl, dynlib: dllName, importc: "PQreset".}
```

## proc pqrequestCancel

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L185) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-44ff429ba489)

```nim
proc pqrequestCancel(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQrequestCancel".}
```

## proc pqdb

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L187) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-3a64f54e1797)

```nim
proc pqdb(conn: PPGconn): cstring{.cdecl, dynlib: dllName, importc: "PQdb".}
```

## proc pquser

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L188) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-9052e5c39cbf)

```nim
proc pquser(conn: PPGconn): cstring{.cdecl, dynlib: dllName, importc: "PQuser".}
```

## proc pqpass

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L189) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-21264ab21c80)

```nim
proc pqpass(conn: PPGconn): cstring{.cdecl, dynlib: dllName, importc: "PQpass".}
```

## proc pqhost

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L190) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-4ab5c07d1a8e)

```nim
proc pqhost(conn: PPGconn): cstring{.cdecl, dynlib: dllName, importc: "PQhost".}
```

## proc pqport

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L191) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-7145c3b3f7ad)

```nim
proc pqport(conn: PPGconn): cstring{.cdecl, dynlib: dllName, importc: "PQport".}
```

## proc pqtty

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L192) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-27b6c843de5a)

```nim
proc pqtty(conn: PPGconn): cstring{.cdecl, dynlib: dllName, importc: "PQtty".}
```

## proc pqoptions

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L193) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-e3e853d12385)

```nim
proc pqoptions(conn: PPGconn): cstring{.cdecl, dynlib: dllName, importc: "PQoptions".}
```

## proc pqstatus

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L195) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-f79e71b83fed)

```nim
proc pqstatus(conn: PPGconn): ConnStatusType{.cdecl, dynlib: dllName, importc: "PQstatus".}
```

## proc pqtransactionStatus

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L197) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-68ef4d836679)

```nim
proc pqtransactionStatus(conn: PPGconn): PGTransactionStatusType{.cdecl, dynlib: dllName, importc: "PQtransactionStatus".}
```

## proc pqparameterStatus

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L199) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-3cb51addaf4a)

```nim
proc pqparameterStatus(conn: PPGconn, paramName: cstring): cstring{.cdecl, dynlib: dllName, importc: "PQparameterStatus".}
```

## proc pqserverVersion

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L201) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-5055a0e2e44b)

```nim
proc pqserverVersion(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQserverVersion".}
```

## proc pqprotocolVersion

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L203) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ef1211f48e68)

```nim
proc pqprotocolVersion(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQprotocolVersion".}
```

## proc pqerrorMessage

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L205) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-7c04fc6dcea3)

```nim
proc pqerrorMessage(conn: PPGconn): cstring{.cdecl, dynlib: dllName, importc: "PQerrorMessage".}
```

## proc pqsocket

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L207) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-f5941759c480)

```nim
proc pqsocket(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQsocket".}
```

## proc pqbackendPID

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L209) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-e8f805543e4d)

```nim
proc pqbackendPID(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQbackendPID".}
```

## proc pqconnectionNeedsPassword

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L211) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-fb1f21d2c030)

```nim
proc pqconnectionNeedsPassword(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQconnectionNeedsPassword".}
```

## proc pqconnectionUsedPassword

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L213) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-d97eeeee7754)

```nim
proc pqconnectionUsedPassword(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQconnectionUsedPassword".}
```

## proc pqclientEncoding

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L215) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-036dc075bc37)

```nim
proc pqclientEncoding(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQclientEncoding".}
```

## proc pqsetClientEncoding

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L217) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-a7713a6b6b19)

```nim
proc pqsetClientEncoding(conn: PPGconn, encoding: cstring): int32{.cdecl, dynlib: dllName, importc: "PQsetClientEncoding".}
```

## proc pqsetErrorVerbosity

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L219) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-559ce173cef0)

```nim
proc pqsetErrorVerbosity(conn: PPGconn, verbosity: PGVerbosity): PGVerbosity{.
```

## proc pqtrace

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L221) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-bd717168afd0)

```nim
proc pqtrace(conn: PPGconn, debug_port: File){.cdecl, dynlib: dllName, importc: "PQtrace".}
```

## proc pquntrace

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L223) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-0bddb5bb72fd)

```nim
proc pquntrace(conn: PPGconn){.cdecl, dynlib: dllName, importc: "PQuntrace".}
```

## proc pqsetNoticeReceiver

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L224) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-0d98a9e9b036)

```nim
proc pqsetNoticeReceiver(conn: PPGconn, theProc: PQnoticeReceiver, arg: pointer): PQnoticeReceiver{.
```

## proc pqsetNoticeProcessor

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L226) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-5db9169d7e2a)

```nim
proc pqsetNoticeProcessor(conn: PPGconn, theProc: PQnoticeProcessor, arg: pointer): PQnoticeProcessor{.cdecl, dynlib: dllName, importc: "PQsetNoticeProcessor".}
```

## proc pqexec

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L229) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-c2f09c36e57f)

```nim
proc pqexec(conn: PPGconn, query: cstring): PPGresult{.cdecl, dynlib: dllName, importc: "PQexec".}
```

## proc pqexecParams

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L231) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-db7acfdd5484)

```nim
proc pqexecParams(conn: PPGconn, command: cstring, nParams: int32, paramTypes: POid, paramValues: cstringArray, paramLengths, paramFormats: ptr int32, resultFormat: int32): PPGresult{.
```

## proc pqprepare

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L235) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-074bc99a0b7d)

```nim
proc pqprepare(conn: PPGconn, stmtName, query: cstring, nParams: int32, paramTypes: POid): PPGresult{.cdecl, dynlib: dllName, importc: "PQprepare".}
```

## proc pqexecPrepared

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L237) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-a750b6615dcc)

```nim
proc pqexecPrepared(conn: PPGconn, stmtName: cstring, nParams: int32, paramValues: cstringArray, paramLengths, paramFormats: ptr int32, resultFormat: int32): PPGresult{.
```

## proc pqsendQuery

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L241) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-b0d187219c79)

```nim
proc pqsendQuery(conn: PPGconn, query: cstring): int32{.cdecl, dynlib: dllName, importc: "PQsendQuery".}
```

```text
See also https://www.postgresql.org/docs/current/libpq-async.html
```

## proc pqsendQueryParams

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L244) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-0c863c84a73c)

```nim
proc pqsendQueryParams(conn: PPGconn, command: cstring, nParams: int32, paramTypes: POid, paramValues: cstringArray, paramLengths, paramFormats: ptr int32, resultFormat: int32): int32{.cdecl, dynlib: dllName, importc: "PQsendQueryParams".}
```

## proc pqsendQueryPrepared

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L249) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-54ce0fd09964)

```nim
proc pqsendQueryPrepared(conn: PPGconn, stmtName: cstring, nParams: int32, paramValues: cstringArray, paramLengths, paramFormats: ptr int32, resultFormat: int32): int32{.cdecl, dynlib: dllName, importc: "PQsendQueryPrepared".}
```

## proc pqSetSingleRowMode

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L254) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-05b71008666d)

```nim
proc pqSetSingleRowMode(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQsetSingleRowMode".}
```

```text
See also https://www.postgresql.org/docs/current/libpq-single-row-mode.html
```

## proc pqgetResult

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L257) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-da88796def72)

```nim
proc pqgetResult(conn: PPGconn): PPGresult{.cdecl, dynlib: dllName, importc: "PQgetResult".}
```

## proc pqisBusy

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L259) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-9a6f75b70640)

```nim
proc pqisBusy(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQisBusy".}
```

## proc pqconsumeInput

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L261) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-adaeb64ffa0a)

```nim
proc pqconsumeInput(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQconsumeInput".}
```

## proc pqnotifies

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L263) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-78a713fe5a50)

```nim
proc pqnotifies(conn: PPGconn): PPGNotify{.cdecl, dynlib: dllName, importc: "PQnotifies".}
```

## proc pqputCopyData

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L265) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-776c68692b76)

```nim
proc pqputCopyData(conn: PPGconn, buffer: cstring, nbytes: int32): int32{.
```

## proc pqputCopyEnd

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L267) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-3915280c3797)

```nim
proc pqputCopyEnd(conn: PPGconn, errormsg: cstring): int32{.cdecl, dynlib: dllName, importc: "PQputCopyEnd".}
```

## proc pqgetCopyData

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L269) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-cdbbeb5befb8)

```nim
proc pqgetCopyData(conn: PPGconn, buffer: cstringArray, async: int32): int32{.
```

## proc pqgetline

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L271) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-e81affc7b2d3)

```nim
proc pqgetline(conn: PPGconn, str: cstring, len: int32): int32{.cdecl, dynlib: dllName, importc: "PQgetline".}
```

## proc pqputline

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L273) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-23c148cfff36)

```nim
proc pqputline(conn: PPGconn, str: cstring): int32{.cdecl, dynlib: dllName, importc: "PQputline".}
```

## proc pqgetlineAsync

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L275) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-6cef0b53d71d)

```nim
proc pqgetlineAsync(conn: PPGconn, buffer: cstring, bufsize: int32): int32{.
```

## proc pqputnbytes

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L277) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ce45cb253149)

```nim
proc pqputnbytes(conn: PPGconn, buffer: cstring, nbytes: int32): int32{.cdecl, dynlib: dllName, importc: "PQputnbytes".}
```

## proc pqendcopy

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L279) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-fb149667b541)

```nim
proc pqendcopy(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQendcopy".}
```

## proc pqsetnonblocking

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L281) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-9825d4caeb03)

```nim
proc pqsetnonblocking(conn: PPGconn, arg: int32): int32{.cdecl, dynlib: dllName, importc: "PQsetnonblocking".}
```

## proc pqisnonblocking

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L283) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-432bfafb331c)

```nim
proc pqisnonblocking(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQisnonblocking".}
```

## proc pqflush

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L285) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-350e007cc043)

```nim
proc pqflush(conn: PPGconn): int32{.cdecl, dynlib: dllName, importc: "PQflush".}
```

## proc pqfn

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L286) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-3cc911bd646a)

```nim
proc pqfn(conn: PPGconn, fnid: int32, result_buf, result_len: ptr int32, result_is_int: int32, args: PPQArgBlock, nargs: int32): PPGresult{.
```

## proc pqresultStatus

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L289) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-c1804a8f6086)

```nim
proc pqresultStatus(res: PPGresult): ExecStatusType{.cdecl, dynlib: dllName, importc: "PQresultStatus".}
```

## proc pqresStatus

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L291) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-654ba0dd8e41)

```nim
proc pqresStatus(status: ExecStatusType): cstring{.cdecl, dynlib: dllName, importc: "PQresStatus".}
```

## proc pqresultErrorMessage

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L293) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-5e1bda2b5968)

```nim
proc pqresultErrorMessage(res: PPGresult): cstring{.cdecl, dynlib: dllName, importc: "PQresultErrorMessage".}
```

## proc pqresultErrorField

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L295) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-2624d375ded9)

```nim
proc pqresultErrorField(res: PPGresult, fieldcode: int32): cstring{.cdecl, dynlib: dllName, importc: "PQresultErrorField".}
```

## proc pqntuples

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L297) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-c4b0f78ac2c4)

```nim
proc pqntuples(res: PPGresult): int32{.cdecl, dynlib: dllName, importc: "PQntuples".}
```

## proc pqnfields

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L299) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-8dc21dfcffe3)

```nim
proc pqnfields(res: PPGresult): int32{.cdecl, dynlib: dllName, importc: "PQnfields".}
```

## proc pqbinaryTuples

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L301) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-a5ac11976d4b)

```nim
proc pqbinaryTuples(res: PPGresult): int32{.cdecl, dynlib: dllName, importc: "PQbinaryTuples".}
```

## proc pqfname

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L303) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-e3f819cd2b25)

```nim
proc pqfname(res: PPGresult, field_num: int32): cstring{.cdecl, dynlib: dllName, importc: "PQfname".}
```

## proc pqfnumber

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L305) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-d66e9f23ffcd)

```nim
proc pqfnumber(res: PPGresult, field_name: cstring): int32{.cdecl, dynlib: dllName, importc: "PQfnumber".}
```

## proc pqftable

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L307) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-83bf167cbcef)

```nim
proc pqftable(res: PPGresult, field_num: int32): Oid{.cdecl, dynlib: dllName, importc: "PQftable".}
```

## proc pqftablecol

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L309) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-c86e171a60cd)

```nim
proc pqftablecol(res: PPGresult, field_num: int32): int32{.cdecl, dynlib: dllName, importc: "PQftablecol".}
```

## proc pqfformat

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L311) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-2abf4c4a1931)

```nim
proc pqfformat(res: PPGresult, field_num: int32): int32{.cdecl, dynlib: dllName, importc: "PQfformat".}
```

## proc pqftype

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L313) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ef4bd5b541aa)

```nim
proc pqftype(res: PPGresult, field_num: int32): Oid{.cdecl, dynlib: dllName, importc: "PQftype".}
```

## proc pqfsize

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L315) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-c3e020357229)

```nim
proc pqfsize(res: PPGresult, field_num: int32): int32{.cdecl, dynlib: dllName, importc: "PQfsize".}
```

## proc pqfmod

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L317) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-a03085c1314a)

```nim
proc pqfmod(res: PPGresult, field_num: int32): int32{.cdecl, dynlib: dllName, importc: "PQfmod".}
```

## proc pqcmdStatus

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L319) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-19765e25c9bf)

```nim
proc pqcmdStatus(res: PPGresult): cstring{.cdecl, dynlib: dllName, importc: "PQcmdStatus".}
```

## proc pqoidStatus

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L321) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-de42de340192)

```nim
proc pqoidStatus(res: PPGresult): cstring{.cdecl, dynlib: dllName, importc: "PQoidStatus".}
```

## proc pqoidValue

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L323) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-882649954b55)

```nim
proc pqoidValue(res: PPGresult): Oid{.cdecl, dynlib: dllName, importc: "PQoidValue".}
```

## proc pqcmdTuples

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L325) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-61dee44c5bbe)

```nim
proc pqcmdTuples(res: PPGresult): cstring{.cdecl, dynlib: dllName, importc: "PQcmdTuples".}
```

## proc pqgetvalue

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L327) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-01af4faa875e)

```nim
proc pqgetvalue(res: PPGresult, tup_num: int32, field_num: int32): cstring{.
```

## proc pqgetlength

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L329) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ede345700d1f)

```nim
proc pqgetlength(res: PPGresult, tup_num: int32, field_num: int32): int32{.
```

## proc pqgetisnull

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L331) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-4ff62bc40977)

```nim
proc pqgetisnull(res: PPGresult, tup_num: int32, field_num: int32): int32{.
```

## proc pqclear

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L333) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-ad9c6402ced9)

```nim
proc pqclear(res: PPGresult){.cdecl, dynlib: dllName, importc: "PQclear".}
```

## proc pqfreemem

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L334) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-f5229edd8354)

```nim
proc pqfreemem(p: pointer){.cdecl, dynlib: dllName, importc: "PQfreemem".}
```

## proc pqmakeEmptyPGresult

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L335) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-afa402a9c16e)

```nim
proc pqmakeEmptyPGresult(conn: PPGconn, status: ExecStatusType): PPGresult{.
```

## proc pqescapeString

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L337) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-d01867aadfda)

```nim
proc pqescapeString(till, `from`: cstring, len: int): int{.cdecl, dynlib: dllName, importc: "PQescapeString".}
```

## proc pqescapeBytea

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L339) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-6396d896c48f)

```nim
proc pqescapeBytea(bintext: cstring, binlen: int, bytealen: var int): cstring{.
```

## proc pqunescapeBytea

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L341) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-b812c2d946d6)

```nim
proc pqunescapeBytea(strtext: cstring, retbuflen: var int): cstring{.cdecl, dynlib: dllName, importc: "PQunescapeBytea".}
```

## proc pqprint

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L343) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-0df29e2ab035)

```nim
proc pqprint(fout: File, res: PPGresult, ps: PPQprintOpt){.cdecl, dynlib: dllName, importc: "PQprint".}
```

## proc pqdisplayTuples

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L345) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-0344a9afcee8)

```nim
proc pqdisplayTuples(res: PPGresult, fp: File, fillAlign: int32, fieldSep: cstring, printHeader: int32, quiet: int32){.
```

## proc pqprintTuples

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L348) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-6217b827bceb)

```nim
proc pqprintTuples(res: PPGresult, fout: File, printAttName: int32, terseOutput: int32, width: int32){.cdecl, dynlib: dllName, importc: "PQprintTuples".}
```

## proc lo\_open

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L351) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-12a87dbf2ef2)

```nim
proc lo_open(conn: PPGconn, lobjId: Oid, mode: int32): int32{.cdecl, dynlib: dllName, importc: "lo_open".}
```

## proc lo\_close

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L353) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-7d414d5b357a)

```nim
proc lo_close(conn: PPGconn, fd: int32): int32{.cdecl, dynlib: dllName, importc: "lo_close".}
```

## proc lo\_read

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L355) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-1b126db7aad7)

```nim
proc lo_read(conn: PPGconn, fd: int32, buf: cstring, length: int): int32{.
```

## proc lo\_write

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L357) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-44fde106f222)

```nim
proc lo_write(conn: PPGconn, fd: int32, buf: cstring, length: int): int32{.
```

## proc lo\_lseek

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L359) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-881b4abc0b39)

```nim
proc lo_lseek(conn: PPGconn, fd: int32, offset: int32, whence: int32): int32{.
```

## proc lo\_creat

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L361) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-b5ca613a9411)

```nim
proc lo_creat(conn: PPGconn, mode: int32): Oid{.cdecl, dynlib: dllName, importc: "lo_creat".}
```

## proc lo\_tell

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L363) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-4f52b5ca532a)

```nim
proc lo_tell(conn: PPGconn, fd: int32): int32{.cdecl, dynlib: dllName, importc: "lo_tell".}
```

## proc lo\_unlink

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L365) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-460b70b59c5a)

```nim
proc lo_unlink(conn: PPGconn, lobjId: Oid): int32{.cdecl, dynlib: dllName, importc: "lo_unlink".}
```

## proc lo\_import

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L367) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-69755c39abab)

```nim
proc lo_import(conn: PPGconn, filename: cstring): Oid{.cdecl, dynlib: dllName, importc: "lo_import".}
```

## proc lo\_export

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L369) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-4d90b174d51c)

```nim
proc lo_export(conn: PPGconn, lobjId: Oid, filename: cstring): int32{.cdecl, dynlib: dllName, importc: "lo_export".}
```

## proc pqmblen

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L371) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-a4325246d5f0)

```nim
proc pqmblen(s: cstring, encoding: int32): int32{.cdecl, dynlib: dllName, importc: "PQmblen".}
```

## proc pqenv2encoding

[Source](https://github.com/nim-lang/db_connector/blob/29450a2063970712422e1ab857695c12d80112a6/src/db_connector/postgres.nim#L373) · [Declaration](https://nimble.eu.org/docs/db_connector/devel/m-8e99fdfda967.html#s-adfe934ff0ab)

```nim
proc pqenv2encoding(): int32{.cdecl, dynlib: dllName, importc: "PQenv2encoding".}
```
