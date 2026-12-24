# nimx/table\_view\_cell — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/table_view_cell.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type TableViewCell

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/table_view_cell.nim#L6) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-0dbda8ec3eff.html#s-6e7e56d76f6c)

```nim
type TableViewCell = ref object of View
  row*, col*: int
  selected*: bool
```

## proc newTableViewCell

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/table_view_cell.nim#L10) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-0dbda8ec3eff.html#s-b96e14bdd07a)

```nim
proc newTableViewCell(): TableViewCell
```

## proc newTableViewCell

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/table_view_cell.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-0dbda8ec3eff.html#s-7324c82ae46c)

```nim
proc newTableViewCell(v: View): TableViewCell
```

## method selectionColor

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/table_view_cell.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-0dbda8ec3eff.html#s-52e3b80d750e)

```nim
method selectionColor(c: TableViewCell): Color {.base, gcsafe.}
```

## proc enclosingTableViewCell

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/table_view_cell.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-0dbda8ec3eff.html#s-effa4330b2fa)

```nim
proc enclosingTableViewCell(v: View): TableViewCell {.inline.}
```

## method draw

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/table_view_cell.nim#L24) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-0dbda8ec3eff.html#s-9b7b07dc0c10)

```nim
method draw(c: TableViewCell, r: Rect)
```
