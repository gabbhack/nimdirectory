# nimagehide examples

[nimagehide](https://nimble.eu.org/pkg/nimagehide.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/MnlPhlp/nimagehide/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimagehide-52b3123ba52a8703)

```nim
  import nimagehide
  
  let img = loadImage("baseImage.png")     # loading the image
  let secret = "Hello World".toBytes()     # prepare the secret data as a byte sequence
  img.hideData(data)                       # hide the data
  img.storeImagePng("imageWithSecret.png") # store the image with the secret
  
  hideAndStore("baseImage.png", "imageWithSecret.png", "Hello World") # can be done with one function
```

## [Example 2](https://nimble.eu.org/examples/?example=nimagehide-88789f693861a503)

```nim
  import nimagehide
  
  let img = loadImage("imageWithSecret.png") # loading the image
  let secret = img.discoverData              # extract the data
  echo secret                                # echo outputs 'Hello World'
  
  discoverAndStore("imageWithSecret.png", "secret.txt") # discovers te data and stores it in 'secret.txt'
```
