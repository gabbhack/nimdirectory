# nimx/editor/editor\_types — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/editor/editor_types.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type EventCatchingView

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/editor/editor_types.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-1cce1b3a59f0.html#s-e8b3e03c182e)

```nim
type EventCatchingView = ref object of View
  keyUpDelegate*: proc (event: var Event) {.gcsafe.}
  keyDownDelegate*: proc (event: var Event) {.gcsafe.}
  mouseScrrollDelegate*: proc (event: var Event) {.gcsafe.}
  panningView*: View
  editor*: Editor
  panOp*: PanOperation
  dragStartTime*: float
  origPanRect*: Rect
  origPanPoint*: Point
  mGridSize*: float
```

## type EditView

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/editor/editor_types.nim#L23) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-1cce1b3a59f0.html#s-d78aadc28453)

```nim
type EditView = ref object of View
  editor*: Editor
```

## type UIDocument

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/editor/editor_types.nim#L26) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-1cce1b3a59f0.html#s-e6c2f4e4a28e)

```nim
type UIDocument = ref object
  view*: View
  undoManager*: UndoManager
  path*: string
  takenViewNames*: seq[string]
```

## type Editor

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/editor/editor_types.nim#L32) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-1cce1b3a59f0.html#s-874d1cab240b)

```nim
type Editor = ref object
  eventCatchingView*: EventCatchingView
  inspector*: InspectorPanel
  mSelectedView*: View
  document*: UIDocument
  workspace*: EditorWorkspace
```

## type PanOperation

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/editor/editor_types.nim#L39) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-1cce1b3a59f0.html#s-82d3708303db)

```nim
type PanOperation = enum
```

## type EditorWorkspace

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/editor/editor_types.nim#L50) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-1cce1b3a59f0.html#s-b75a4286b652)

```nim
type EditorWorkspace = ref object of View
  gridSize*: Size
```
