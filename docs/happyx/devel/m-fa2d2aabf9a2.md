# happyx/spa/translatable — happyx devel

[Version index](https://nimble.eu.org/docs/happyx/devel/index.md) · [Source](https://github.com/HapticX/happyx/blob/8c3fad71810c9240fee527863f42d294a89ce4f4/src/happyx/spa/translatable.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LanguageSettings

[Source](https://github.com/HapticX/happyx/blob/8c3fad71810c9240fee527863f42d294a89ce4f4/src/happyx/spa/translatable.nim#L26) · [Declaration](https://nimble.eu.org/docs/happyx/devel/m-fa2d2aabf9a2.html#s-a77e2ac634d2)

```nim
type LanguageSettings = object
  lang*: string
```

## template i18n

[Source](https://github.com/HapticX/happyx/blob/8c3fad71810c9240fee527863f42d294a89ce4f4/src/happyx/spa/translatable.nim#L30) · [Declaration](https://nimble.eu.org/docs/happyx/devel/m-fa2d2aabf9a2.html#s-326821526f28)

```nim
template i18n(body: untyped): untyped
```

```text
Shorthand for `translatable macro<#translatable.m,untyped>`_
```

## macro translatable

[Source](https://github.com/HapticX/happyx/blob/8c3fad71810c9240fee527863f42d294a89ce4f4/src/happyx/spa/translatable.nim#L36) · [Declaration](https://nimble.eu.org/docs/happyx/devel/m-fa2d2aabf9a2.html#s-d6a43efb42ba)

```nim
macro translatable(body: untyped): untyped
```

```text
Make translations for strings

> Use standalone file with your translations for good practice.

# Example

.. code-block:: nim
   translatable:
     # If language is unknown than "default" key.
     # if it does not exists than used "My own string"
     "My own string":
       "default" -> "this you can see by default"
       "ru" -> "Моя собственная строка"
       "fr" -> "..."
```

## macro translate

[Source](https://github.com/HapticX/happyx/blob/8c3fad71810c9240fee527863f42d294a89ce4f4/src/happyx/spa/translatable.nim#L139) · [Declaration](https://nimble.eu.org/docs/happyx/devel/m-fa2d2aabf9a2.html#s-5f19033e9ac7)

```nim
macro translate(self: string, variables: varargs[string]): string
```

````text
Translates `self` string to current client language (SPA) or accept-language header (SSG/SSR)

.. Note::
   in JS backend this works like procedure calling.

### Example
```nim
translatable:
  "hello_world":
    "default" -> "Hello, $1th world!"
    "ru" -> "Привет, $1ый мир!"

echo translate("hello_world", "10")  # Hello, 10th world!
```
````
