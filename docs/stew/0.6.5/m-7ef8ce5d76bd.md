# stew/staticcase — stew 0.6.5

[Version index](https://nimble.eu.org/docs/stew/0.6.5/index.md) · [Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/staticcase.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## macro staticCase

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/staticcase.nim#L103) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-7ef8ce5d76bd.html#s-4be8fda57f3e)

```nim
macro staticCase(args: varargs[untyped]): untyped
```

```text
Template pragma `{.staticCase(name, accessors...).}`.

For each accessor, the template must have a matching parameter accepting
an enum or a case object with a single top-level `case` section over an
enum with at most one field per branch. Extra template arguments beyond
the required parameters are allowed and left as is.

The template's body is expanded over the enum value or the discriminator
in a `case` where each branch declares `const name = <value>`, and, for
each accessor, a `template accessor` returning the inner field that the
corresponding parameter holds for the value (if it has one).

The first parameter decides the `case`, other parameters are assumed to
share the discriminator type and be in the same branch as the first one.
Template parameters may be evaluated multiple times.

.. code-block:: nim
  template withKind(
      x: Kind, body: untyped
  ): untyped {.staticCase(staticKind).} =
    body

  template withValue(
      x: Variant, body: untyped
  ): untyped {.staticCase(staticKind, innerField).} =
    body

  template withValues(
      x: Variant1, y: Variant2, body: untyped
  ): untyped {.staticCase(staticKind, innerField1, innerField2).} =
    body
```
