# nimx/table\_view\_cell — nimx 0.2

[Version index](https://nimble.eu.org/docs/nimx/0.2/index.md) · [Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type TableViewCell

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim#L6) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-0dbda8ec3eff.html#s-6e7e56d76f6c)

```nim
type TableViewCell = ref object of View
  row*, col*: int
  selected*: bool
```

## proc newTableViewCell

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim#L10) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-0dbda8ec3eff.html#s-b96e14bdd07a)

```nim
proc newTableViewCell(): TableViewCell
```

## proc newTableViewCell

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-0dbda8ec3eff.html#s-6935b78882e0)

```nim
proc newTableViewCell(r: Rect): TableViewCell
```

## proc newTableViewCell

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-0dbda8ec3eff.html#s-496480f9b162)

```nim
proc newTableViewCell(s: Size): TableViewCell
```

## proc newTableViewCell

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-0dbda8ec3eff.html#s-b34ae38fcd16)

```nim
proc newTableViewCell(v: View): TableViewCell
```

## method selectionColor

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim#L26) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-0dbda8ec3eff.html#s-772f88087e5b)

```nim
method selectionColor(c: TableViewCell): Color {.base, gcsafe.}
```

## proc enclosingTableViewCell

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-0dbda8ec3eff.html#s-7e81b088de4a)

```nim
proc enclosingTableViewCell(v: View): TableViewCell {.inline.}
```

## method draw

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/table_view_cell.nim#L32) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-0dbda8ec3eff.html#s-19363d17461c)

```nim
method draw(c: TableViewCell, r: Rect)
```
