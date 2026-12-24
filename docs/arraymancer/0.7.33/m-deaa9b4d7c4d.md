# arraymancer/spatial/distances — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Euclidean

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L6) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-10d3a5c1001c)

```nim
type Euclidean = object
```

## type Manhattan

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L7) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-15806768690e)

```nim
type Manhattan = object
```

## type Minkowski

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L8) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-98d48331adbd)

```nim
type Minkowski = object
```

## type Jaccard

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L9) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-073a80d04511)

```nim
type Jaccard = object
```

## type CustomMetric

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L10) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-e7f31dff4ac4)

```nim
type CustomMetric = object
```

## type AnyMetric

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L12) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-1be37a4100fe)

```nim
type AnyMetric = Euclidean | Manhattan | Minkowski | Jaccard | CustomMetric
```

## proc distance

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L14) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-5f0596a962b0)

```nim
proc distance(metric: typedesc[Manhattan], v, w: Tensor[float]): float
```

```text
Computes the Manhattan distance between points `v` and `w`. Both need to
be rank 1 tensors with `k` elements, where `k` is the dimensionality
of the points.

The Manhattan metric is defined as:

``d = Σ_i | v_i - w_i |``
```

## proc distance

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L26) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-097809dfb6a5)

```nim
proc distance(metric: typedesc[Minkowski], v, w: Tensor[float], p = 2.0, squared: static bool = false): float
```

```text
Computes the Minkowski distance between points `v` and `w`. Both need to
be rank 1 tensors with `k` elements, where `k` is the dimensionality
of the points.

The Minkowski metric is defined as:

``d = ( Σ_i | v_i - w_i |^p )^(1/p)``

Thus, it reduces to the Manhattan distance for `p = 1` and the Euclidean metric
for `p = 2`.

If `squared` is true returns the `p`-th power of the metric. For the Euclidean case
this is the square of the distance, hence the name.
```

## proc distance

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L53) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-715e4450d64e)

```nim
proc distance(metric: typedesc[Euclidean], v, w: Tensor[float], squared: static bool = false): float
```

```text
Computes the Euclidean distance between points `v` and `w`. Both need to
be rank 1 tensors with `k` elements, where `k` is the dimensionality
of the points.

The Euclidean metric is defined as:

``d = ( Σ_i | v_i - w_i |^2 )^(1/2)``

If `squared` is true returns the square of the distance
```

## proc distance

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L91) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-c3e9a1ad7651)

```nim
proc distance(metric: typedesc[Jaccard], v, w: Tensor[float]): float
```

```text
Computes the Jaccard distance between points `v` and `w`. Both need to
be rank 1 tensors with `k` elements, where `k` is the dimensionality
of the points.

The Jaccard distance is defined as:

``d = 1 - J(A, B) = ( | A ∪ B | - | A ∩ B | ) / ( | A ∪ B | )``
```

## proc pairwiseDistances

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L108) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-c060b9f0c9f7)

```nim
proc pairwiseDistances(metric: typedesc[AnyMetric], x, y: Tensor[float], p = 2.0, squared: static bool = false): Tensor[float]
```

```text
Computes all distances between all pairs in `x` and `y`. That is if
`x` and `y` are rank 2 tensors of each:

- `[n_observations, n_dimensions]`

we compute the distance between each observation `x_i` and `y_i`.

One of the arguments may have only 1 observation and thus be of shape
`[1, n_dimensions]`. In this case all distances between this point and
all in the other input will be computed so that the result is always of
shape `[n_observations]`.
If one input has only shape `[n_dimensions]` it is unsqueezed to `[1, n_dimensions]`.

The first argument is the metric to compute the distance under. If the Minkowski metric
is selected the power `p` is used.

If `squared` is true and we are computing under a Minkowski or Euclidean metric, we return
the `p`-th power of the distances.

Result is a tensor of rank 1, with one element for each distance.
```

## proc distanceMatrix

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/spatial/distances.nim#L164) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.html#s-b1a973ff9f22)

```nim
proc distanceMatrix(metric: typedesc[AnyMetric], x, y: Tensor[float], p = 2.0, squared: static bool = false): Tensor[float]
```

```text
Computes the distance matrix between all points in `x` and `y`.
`x` and `y` need to be tensors of rank 2 with:

- `[n_observations, n_dimensions]`

The first argument is the metric to compute the distance under. If the Minkowski metric
is selected the power `p` is used.

If `squared` is true and we are computing under a Minkowski or Euclidean metric, we return
the `p`-th power of the distances.

Result is a tensor of rank 2, a symmetric matrix where element `(i, j)` is the distance
between `x_i` and `y_j`.
```
