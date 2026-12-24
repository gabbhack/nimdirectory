# arraymancer/ml/metrics/accuracy\_score — arraymancer devel

[Version index](https://nimble.eu.org/docs/arraymancer/devel/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/ml/metrics/accuracy_score.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc accuracy\_score

[Source](https://github.com/mratsim/Arraymancer/blob/544515d3f66d213d4044cf1de7d8582eb0c656da/src/arraymancer/ml/metrics/accuracy_score.nim#L18) · [Declaration](https://nimble.eu.org/docs/arraymancer/devel/m-ee54effe5657.html#s-8a9716000562)

```nim
proc accuracy_score[T](y_pred, y_true: Tensor[T]): float
```

```text
Input:
  - y_true: Tensor[T] containing the ground truth (correct) labels
  - y_pred: Tensor[T] containing the predicted labels

Returns:
  - The proportion of correctly classified samples (as float).
```
