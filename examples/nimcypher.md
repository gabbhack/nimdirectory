# nimcypher examples

[nimcypher](https://nimble.eu.org/pkg/nimcypher.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/nimbase/nimcypher/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimcypher-da97487ba0cee803)

```nim
import nimcypher/aes
import nimcypher/utils

let key = randomBytes[32]()
let sealed = gcmSeal(toBytes("attack at dawn"), key)
let plaintext = gcmOpen(sealed, key)
assert plaintext == toBytes("attack at dawn")
```

## [Example 2](https://nimble.eu.org/examples/?example=nimcypher-ea03950b2ea48e0e)

```nim
import nimcypher/aes
import nimcypher/utils

let key = randomBytes[16]()
let iv  = randomBytes[16]()

let ct  = aesCbcEncrypt(key, iv, toBytes("secret message"))
let pt  = aesCbcDecrypt(key, iv, ct)
assert pt == toBytes("secret message")

let ctr = aesCtrCrypt(key, iv, toBytes("stream mode"))
let pt2 = aesCtrCrypt(key, iv, ctr)
assert pt2 == toBytes("stream mode")
```

## [Example 3](https://nimble.eu.org/examples/?example=nimcypher-053cb19afb1e17ed)

```nim
import nimcypher/password
import nimcypher/utils

let stored = hashPassword("hunter2")
assert verifyPassword("hunter2", stored)

let salt  = generateSalt()
let key   = deriveKeyFromPassword("hunter2", salt)  # Secret[Key32]
assert key.data.len == 32
```

## [Example 4](https://nimble.eu.org/examples/?example=nimcypher-043d4a1d91df14bd)

```nim
import nimcypher/encrypt
import nimcypher/password
import nimcypher/utils

let (aliceSK, alicePK) = keyPairFromPassword("alice-passphrase", generateSalt())
let (bobSK, bobPK)     = keyPairFromPassword("bob-passphrase", generateSalt())
assert alicePK != bobPK

let aliceShared = sharedSecret(aliceSK.data, bobPK)
let bobShared   = sharedSecret(bobSK.data, alicePK)
assert aliceShared == bobShared

let msg    = "Hi Bob, this is Alice."
let sealed = seal(msg, aliceShared.data)
let opened = unseal(sealed, bobShared.data)
assert opened == toBytes(msg)
```

## [Example 5](https://nimble.eu.org/examples/?example=nimcypher-e8cd6ea4490835d3)

```nim
import nimcypher/encrypt
import nimcypher/utils

let key   = randomBytes[32]()
let nonce = randomBytes[24]()

let message = "Hello, this is a test of AEAD streaming!"
var stream = aeadStreamInitX(key, nonce)                # also initDjb / initIetf
let (cipher1, mac1) = aeadStreamWrite(stream, toBytes(message[0 ..< 16]))
let (cipher2, mac2) = aeadStreamWrite(stream, toBytes(message[16 ..^ 1]))

var decStream = aeadStreamInitX(key, nonce)
let plain1 = aeadStreamRead(decStream, cipher1, mac1)
let plain2 = aeadStreamRead(decStream, cipher2, mac2)
assert plain1 & plain2 == toBytes(message)
```

## [Example 6](https://nimble.eu.org/examples/?example=nimcypher-8a66c1240c2155d9)

```nim
import nimcypher/hash
import nimcypher/utils

let digest = blake(toBytes("hello world"))              # 32-byte BLAKE2b digest
let mac    = blakeKeyed(toBytes("msg"), toBytes("key")) # keyed (MAC)
let sha    = sha512Hex("hello world")                   # hex string
let sha2   = sha256Hex("hello world")                   # 32-byte SHA-256
let sha4   = sha384Hex("hello world")                   # 48-byte SHA-384
let sha224d = sha224Hex("hello world")                  # 28-byte SHA-224
let sha5224 = sha512_224Hex("hello world")              # 28-byte SHA-512/224
let sha5256 = sha512_256Hex("hello world")              # 32-byte SHA-512/256
let sha1d  = sha1Hex("hello world")                     # 20-byte SHA-1 (legacy only)
let hmac   = sha512Hmac(toBytes("key"), toBytes("msg"))
let hmac2  = sha256Hmac(toBytes("key"), toBytes("msg")) # 32-byte HMAC-SHA-256
let hmac1  = sha1Hmac(toBytes("key"), toBytes("msg"))   # 20-byte HMAC-SHA-1 (RFC 2202)
let okm    = hkdfSha512(toBytes("ikm"), @[], toBytes("info"), 32)
let okm2   = hkdfSha256(toBytes("ikm"), @[], toBytes("info"), 32)
assert okm.len == 32 and okm2.len == 32

var st = initSha256()               # streaming SHA-256 (also initSha512/initSha384,
st.update(toBytes("hello "))        # initSha224/initSha512_224/initSha512_256/initSha1)
st.update(toBytes("world"))
assert st.finish() == sha256(toBytes("hello world"))
```

## [Example 7](https://nimble.eu.org/examples/?example=nimcypher-d64bdce2fcd38ca4)

```nim
import nimcypher/hash
import nimcypher/utils

assert md5Hex("abc") == "900150983CD24FB0D6963F7D28E17F72"
assert md5HmacHex("Jefe", "what do ya want for nothing?") ==
  "750C783E6AB0B503EAA86E310A5DB738"

var m = initMd5()                   # streaming MD5 (also initMd5Hmac)
m.update(toBytes("a"))
m.update(toBytes("bc"))
assert m.finishHex() == md5Hex("abc")

assert xxh32Hex("abc") == "32D153FF"            # seeded 32-bit checksum
assert xxh64Hex("abc") == "44BC2CF5AD770999"    # seeded 64-bit checksum
assert xxh3_64bitsHex("abc") == "78AF5F94892F3950"
assert xxh128Hex("abc") == "06B05AB6733A618578AF5F94892F3950"

var x = initXxh3_64()               # streaming (also initXxh32/initXxh64/initXxh3_128)
x.update(toBytes("hello "))
x.update(toBytes("world"))
assert x.finish() == xxh3_64bits(toBytes("hello world"))
```

## [Example 8](https://nimble.eu.org/examples/?example=nimcypher-31c2d29aa553e7a6)

```nim
import nimcypher/encrypt
import nimcypher/utils

let (aliceSk, alicePk) = x25519KeyPair(randomBytes[32]())
let (bobSk, bobPk)     = x25519KeyPair(randomBytes[32]())
let shared = sharedSecret(aliceSk, bobPk)
assert shared == sharedSecret(bobSk, alicePk)
```

## [Example 9](https://nimble.eu.org/examples/?example=nimcypher-67a052837e35c2e9)

```nim
import nimcypher/sign
import nimcypher/utils

let kp  = generateSigningKeyPair(randomBytes[32]())
let sig = sign(kp.secretKey, toBytes("message"))
assert verify(kp.publicKey, toBytes("message"), sig)
```

## [Example 10](https://nimble.eu.org/examples/?example=nimcypher-4a0a695f1078c14e)

```nim
import nimcypher/ecdsa
import nimcypher/utils

var (alicePriv, alicePub) = generateEcKeyPair(P256)
var (bobPriv, bobPub) = generateEcKeyPair(P256)
assert ecValidatePublicKey(alicePub) and ecValidatePublicKey(bobPub)

let sig = ecdsaSign(alicePriv, toBytes("message"))   # deterministic
assert ecdsaVerify(alicePub, toBytes("message"), sig)
assert ecdhSharedSecret(alicePriv, bobPub) == ecdhSharedSecret(bobPriv, alicePub)

wipeEcKey(alicePriv)
wipeEcKey(bobPriv)
```

## [Example 11](https://nimble.eu.org/examples/?example=nimcypher-784e0264dee2ccec)

```nim
import nimcypher/rsa
import nimcypher/utils

var priv = generateRsaKeyPair(2048)
let pub = rsaPublicKey(priv)
let msg = toBytes("hello JOSE")

let sig = rsaPkcs1v15Sign(priv, rhSha256, msg)   # RS256; also rsaPssSign
assert rsaPkcs1v15Verify(pub, rhSha256, msg, sig)

let ct = rsaOaepEncrypt(pub, rhSha256, msg)     # RSA-OAEP-256
assert rsaOaepDecrypt(priv, rhSha256, ct) == msg

wipeRsaKey(priv)
```

## [Example 12](https://nimble.eu.org/examples/?example=nimcypher-9be2a2181bbb615e)

```nim
import nimcypher/utils

let key  = randomBytes[32]()
let salt = generateSalt(16)
assert toHex(key).len == 64
assert constantTimeEqual(toBytes("abc"), toBytes("abc"))
var secret = @[byte 1, 2, 3]
wipe(secret)
assert secret == @[byte 0, 0, 0]
```

## [Example 13](https://nimble.eu.org/examples/?example=nimcypher-62b639e32fb69c55)

```nim
import nimcypher/algos/x25519
import nimcypher/algos/ed25519
import nimcypher/algos/elligator
import nimcypher/algos/chacha20
import nimcypher/algos/rsa
import nimcypher/algos/ecdsa

let pk = x25519PublicKey(sk)
let (sk25519, pk25519) = ed25519KeyPair(seed)
let curve = elligatorMap(hidden)

var chachaCtx: Chacha20Context   # streaming ChaCha20 (NimCypher extension)
initChacha20X(chachaCtx, key, nonce24)
var cipher = chacha20Encrypt(chachaCtx, toBytes("stream me"))
cipher.add chacha20Final(chachaCtx)
```
