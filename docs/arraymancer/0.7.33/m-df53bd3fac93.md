# arraymancer/datasets/mnist — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/datasets/mnist.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc read\_mnist\_images

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/datasets/mnist.nim#L104) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-df53bd3fac93.html#s-dda4e87ca320)

```nim
proc read_mnist_images(imgsPath: string): Tensor[uint8] {.noinit.}
```

```text
Load MNIST images into a `Tensor[uint8]`
Input:
  - A path to a MNIST images file

Returns:
  - A tensor of images with shape (`N`, `H`, `W`)
    - `N`, number of images
    - `H`, height
    - `W`, width

MNIST data can be downloaded here: http://yann.lecun.com/exdb/mnist/

Fashion MNIST data can be downloaded here: http://fashion-mnist.s3-website.eu-central-1.amazonaws.com/
```

## proc read\_mnist\_labels

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/datasets/mnist.nim#L124) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-df53bd3fac93.html#s-0fd2f527f237)

```nim
proc read_mnist_labels(stream: Stream): Tensor[uint8] {.noinit.}
```

```text
Load MNIST labels into a `Tensor[uint8]` from a file
Input:
  - A stream of MNIST labels data

Returns:
  - A tensor of labels with shape (`N`)
    - `N`, number of images
```

## proc read\_mnist\_labels

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/datasets/mnist.nim#L143) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-df53bd3fac93.html#s-21573f43ee43)

```nim
proc read_mnist_labels(labelsPath: string): Tensor[uint8] {.noinit.}
```

```text
Load MNIST labels into a `Tensor[uint8]` from a file
Input:
  - A path to a MNIST labels file

Returns:
  - A tensor of labels with shape (`N`)
    - `N`, number of images
MNIST data can be downloaded here: http://yann.lecun.com/exdb/mnist/

Fashion MNIST data can be downloaded here: http://fashion-mnist.s3-website.eu-central-1.amazonaws.com/
```

## proc load\_mnist

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/datasets/mnist.nim#L188) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-df53bd3fac93.html#s-ba43c23c97cb)

```nim
proc load_mnist(cache: static bool = true, fashion_mnist: static bool = false): Mnist
```

```text
Loads the MNIST dataset into a tuple with fields:
- `train_images`
- `train_labels`
- `test_images`
- `test_labels`
If `fashion_mnist = true` is provided, the Fashion MNIST dataset will
be loaded instead.

Use the cache argument (bool) as false to cleanup the files each time.

The cache by default will be in `~/.cache/arraymancer` on Unix
and `%USERNAME%/.cache/arraymancer` on Windows, this can be changed with
the XDG_CACHE_HOME environment variable.

This proc will:
- download the files if necessary
- unzip them
- load into a tuple
- delete the downloaded files if cache is false
```
