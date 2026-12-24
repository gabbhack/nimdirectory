# arraymancer/io/io\_csv — arraymancer 0.7.33

[Version index](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md) · [Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/io/io_csv.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc read\_csv

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/io/io_csv.nim#L52) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b7ddbc5bf792.html#s-6f8157fcddbc)

```nim
proc read_csv[T: SomeNumber|bool|string]( csvPath: string, skipHeader = false, separator = ',', quote = '\"'
```

## proc to\_csv

[Source](https://github.com/mratsim/Arraymancer/blob/873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e/src/arraymancer/io/io_csv.nim#L118) · [Declaration](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b7ddbc5bf792.html#s-c30de671dd36)

```nim
proc to_csv[T]( tensor: Tensor[T], csvPath: string, separator = ',', )
```

```text
Stores a tensor in a csv file. Can handle tensors of arbitrary dimension
by using a schema (= csv columns) of

dimension_1, dimension_2, ..., dimension_(tensor.rank), value

where the 'dimension_i' columns contain indices, and the actual tensor
values are stored in the 'value' column.

For example the tensor ``@[@[1, 2, 3], @[4, 5, 6]].toTensor()`` is stored as:

dimension_1,dimension_2,value
0,0,1
0,1,2
0,2,3
1,0,4
1,1,5
1,2,6

Input:
  - tensor: the tensor to store
  - csvPath: output path of the csvfile
  - separator: a char, default ','
```
