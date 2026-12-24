# arraymancer/nn\_primitives/nnp\_softmax\_cross\_entropy — arraymancer 0.7.32

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.32/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/nn_primitives/nnp_softmax_cross_entropy.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc softmax\_cross\_entropy

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/nn_primitives/nnp_softmax_cross_entropy.nim#L23) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-c1b35db0e9db.html#s-bab3c6fba7cc)

```nim
proc softmax_cross_entropy[T](input, target: Tensor[T]): T
```

```text
Softmax function + Cross-Entropy loss fused in one layer.

Input:
  - A Tensor of shape [batch_size, predicted_labels_probabilities]
  - The target values of shape [batchsize, truth_labels_probability]
Returns:
  - Apply a softmax activation and returns the cross-entropy loss.

``Softmax_cross_entropy`` measures the cross-entropy error for multiclass classification.
Classes are mutually exclusive (only 1 label is true) but the truth labels (``target``) need not be.

Note: Instead of one-hot-encoded labels, it is more efficient to use ``sparse_softmax_cross_entropy``
instead of feeding ``softmax_cross_entropy``.

For example if your true probablities are (car: 0.10, airplane: 0.60, bike: 0.05, bus: 0.25),
you have to use ``softmax_cross_entropy``

However if your true probablities are (car: 0, airplane: 1, bike: 0, bus: 0) (a one-hot-encoded vector),
you should prefer ``sparse_softmax_cross_entropy``
```

## proc sparse\_softmax\_cross\_entropy

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/nn_primitives/nnp_softmax_cross_entropy.nim#L64) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-c1b35db0e9db.html#s-d1bdd55be452)

```nim
proc sparse_softmax_cross_entropy[T; Idx: SomeNumber or byte or char or enum]( input: Tensor[T], target: Tensor[Idx]): T
```

```text
Softmax function + Cross-Entropy loss fused in one layer.

Input:
  - A Tensor of shape [batchsize, predicted_labels_probabilities]
  - The target values of shape [batchsize] containing the truth label id
Returns:
  - Apply a softmax activation and returns the cross-entropy loss.

``sparse_softmax_cross_entropy`` measures the cross-entropy error for multiclass classification.
Classes are mutually exclusive (only 1 label is true).

Important: [0, 0, 1] means label 2 is true i.e. labels start at 0

Note: Instead of one-hot-encoded labels, it is more efficient to use ``sparse_softmax_cross_entropy``
instead of feeding ``softmax_cross_entropy``.

For example if your true probablities are (car: 0.10, airplane: 0.60, bike: 0.05, bus: 0.25),
you have to use ``softmax_cross_entropy``

However if your true probablities are (car: 0, airplane: 1, bike: 0, bus: 0) (a one-hot-encoded vector),
you should prefer ``sparse_softmax_cross_entropy``
```

## proc softmax\_cross\_entropy\_backward

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/nn_primitives/nnp_softmax_cross_entropy.nim#L125) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-c1b35db0e9db.html#s-bbb47f869371)

```nim
proc softmax_cross_entropy_backward[T]( gradient: Tensor[T] or T, cached_tensor: Tensor[T], target: Tensor[T]
```

## proc sparse\_softmax\_cross\_entropy\_backward

[Source](https://github.com/mratsim/Arraymancer/blob/c95e1c78048a02eda9ac8ad7bb2dd189dbdc1902/src/arraymancer/nn_primitives/nnp_softmax_cross_entropy.nim#L158) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.32/m-c1b35db0e9db.html#s-e1ecff659b4a)

```nim
proc sparse_softmax_cross_entropy_backward[T; Idx: SomeNumber or byte or char or enum]( gradient: Tensor[T] or T, cached_tensor: Tensor[T], target: Tensor[Idx]
```
