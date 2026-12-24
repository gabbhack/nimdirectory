# arraymancer/nn/nn\_dsl — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn/nn_dsl.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## macro network

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/nn/nn_dsl.nim#L312) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-0c5dbb38e24c.html#s-33dd1cf67401)

```nim
macro network(modelName: untyped, config: untyped): untyped
```

```text
Declare a neural network.

Example usage:

.. code:: nim
  network DemoNet:
    layers h, w:
      cv1:        Conv2D(@[1, h, w], 20, (5, 5))
      mp1:        Maxpool2D(cv1.outShape, (2,2), (0,0), (2,2))
      cv2:        Conv2D(mp1.outShape, 50, (5, 5))
      mp2:        MaxPool2D(cv2.outShape, (2,2), (0,0), (2,2))
      fl:         Flatten(mp2.outShape)
      hidden:     Linear(fl.outShape[0], 500)
      classifier: Linear(500, 10)
    forward x:
      x.cv1.relu.mp1.cv2.relu.mp2.fl.hidden.relu.classifier

  let
    ctx = newContext Tensor[float32]
    model = ctx.init(DemoNet, 28, 28)


Custom layers can be created by providing a type, an init-function, and a forward-function.
The type could look like this:

.. code:: nim
  type
    MyLayer*[T] = object
      someWeights*: Variable[Tensor[T]]
      importantInfo*: seq[int]

It is important that the type has exactly one generic parameter which corresponds to the
underlying type (e.g., ``float32`` or ``int8``).
The init-function is required to adhere to the following structure:

.. code:: nim
  proc init*[T](
    ctx: Context[Tensor[T]], # could also be Context[AnyTensor[T]] for example
    layerType: typedesc[MyLayer[T]],
    myInitParam: string
    # ... here you can add all the necessary init parameters, like shapes and number of output features
  ): MyLayer[T] =
    discard # your init stuff

The only requirement for the forward function is that the first parameter must be of your layer type like this:

.. code:: nim
  proc forward*[T](self: MyLayer[T], myInput: SpecialInputType, doNothing: bool): Variable[Tensor[T]] =
    if not doNothing:
      result = myInput.yourComputations(self.importantInfo, self.someWeights)


Often it is also useful to provide ``proc outShape(m: MyLayer): seq[int]`` and possibly
``proc inShape(m: MyLayer): seq[int]`` functions.

Your custom layer can then be used for example like this:

.. code:: nim
  network DemoNet2:
    layers:
      myLayer:    MyLayer(myInitParam = "hello!")
      fl:         Flatten(myLayer.outShape)
      hidden:     Linear(fl.outShape[0], 500)
      classifier: Linear(500, 10)
    forward x:
      x.myLayer(doNothing = false).fl.hidden.relu.classifier
```
