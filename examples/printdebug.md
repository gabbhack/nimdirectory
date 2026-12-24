# printdebug examples

[printdebug](https://nimble.eu.org/pkg/printdebug.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/juancarlospaco/nim-printdebug/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=printdebug-5ebd076371a65a98)

```nim
import printdebug
var a = 42
idebug(a)
```

## [Example 2](https://nimble.eu.org/examples/?example=printdebug-e44fd95b2b620847)

```nim
/tmp/nimcache/d/probando/probando.c:184: a_2rnMjDfJU69afSGaL7CTTDA = 3
/tmp/nimcache/d/probando/probando.c:186: b_sw8ZYR5hWNvML7CcjrPwkQ = 42
/tmp/nimcache/d/probando/probando.c:188: c_lQAeo5PI3JAPlfNIWPH79bA = 3.14
/tmp/nimcache/d/probando/probando.c:190: d_H9c4CM9abttjArqE9asp7imUg = z
/tmp/nimcache/d/probando/probando.c:192: e_VE76pRVq9aqJNDCqxzP7u4w = 3
/tmp/nimcache/d/probando/probando.c:194: f_Yg3H7j9aNXp13XcVjw1pdug = 42
/tmp/nimcache/d/probando/probando.c:196: g_u2dRosJ5dbpg1SDH9aO9bZKQ = 3.14
/tmp/nimcache/d/probando/probando.c:198: h_GjCvcrfdrjTJpUMO9aT0s1g = z
```

## [Example 3](https://nimble.eu.org/examples/?example=printdebug-a36badbac1399dd6)

```nim
3
42
3.14
z
3
42
3.14
z
```
