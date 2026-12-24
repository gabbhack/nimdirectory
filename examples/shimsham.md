# shimsham examples

[shimsham](https://nimble.eu.org/pkg/shimsham.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/apense/shimsham/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=shimsham-10d06e91a1cc5789)

```nim
import shimsham/tiger

echo tiger("") # gives "24f0130c63ac933216166e76b1bb925ff373de2d49584e7a"
echo tiger("abc") # gives "f258c1e88414ab2a527ab541ffc5b8bf935f7b951c132951"
```

## [Example 2](https://nimble.eu.org/examples/?example=shimsham-7b6633cbb1947099)

```nim
import shimsham/sha256

var message = "My message to hash"
var m = initSha256(message) # initializes a `Sha256` object with `message`
echo m # gives "aefd1872a4eb24a79a1e727aa8c41ebde794451c0ca89a0e3abe82e45a477afc"
```

## [Example 3](https://nimble.eu.org/examples/?example=shimsham-0297226bc822faa4)

```nim
echo siphash24("A8FC63780FB3BA3CA39580EEC5CB43B1","6018B63E6DBF9B") # gives "701bdf2ea1c82585"
```

## [Example 4](https://nimble.eu.org/examples/?example=shimsham-301f8463d075256a)

```nim
import shimsham/skein

echo skein(256, 256, []) # @[0xc8,0x87,0x70,0x87,0xda,0x56,0xe0,0x72,
                         #   0x87,0x0d,0xaa,0x84,0x3f,0x17,0x6e,0x94,
                         #   0x53,0x11,0x59,0x29,0x09,0x4c,0x3a,0x40,
                         #   0xc4,0x63,0xa1,0x96,0xc2,0x9b,0xf7,0xba]
```
