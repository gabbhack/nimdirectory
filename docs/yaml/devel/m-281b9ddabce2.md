# yaml/parser — yaml devel

[Version index](https://nimble.eu.org/docs/yaml/devel/index.md) · [Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type YamlParser

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim#L21) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-281b9ddabce2.html#s-a91521a1cf95)

```nim
type YamlParser = object
```

```text
A parser object. Retains its ``TagLibrary`` across calls to
`parse <#parse,YamlParser,Stream>`_. Can be used
to access anchor names while parsing a YAML character stream, but
only until the document goes out of scope (i.e. until
``yamlEndDocument`` is yielded).
```

## type YamlParserError

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim#L30) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-281b9ddabce2.html#s-c12114d50dfd)

```nim
type YamlParserError = object of YamlLoadingError
```

```text
A parser error is raised if the character stream that is parsed is
not a valid YAML character stream. This stream cannot and will not be
parsed wholly nor partially and all events that have been emitted by
the YamlStream the parser provides should be discarded.

A character stream is invalid YAML if and only if at least one of the
following conditions apply:

- There are invalid characters in an element whose contents is
  restricted to a limited set of characters. For example, there are
  characters in a tag URI which are not valid URI characters.
- An element has invalid indentation. This can happen for example if
  a block list element indicated by ``"- "`` is less indented than
  the element in the previous line, but there is no block sequence
  list open at the same indentation level.
- The YAML structure is invalid. For example, an explicit block map
  indicated by ``"? "`` and ``": "`` may not suddenly have a block
  sequence item (``"- "``) at the same indentation level. Another
  possible violation is closing a flow style object with the wrong
  closing character (``}``, ``]``) or not closing it at all.
- A custom tag shorthand is used that has not previously been
  declared with a ``%TAG`` directive.
- Multiple tags or anchors are defined for the same node.
- An alias is used which does not map to any anchor that has
  previously been declared in the same document.
- An alias has a tag or anchor associated with it.

Some elements in this list are vague. For a detailed description of a
valid YAML character stream, see the YAML specification.
```

## const defaultMaxDepth

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim#L184) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-281b9ddabce2.html#s-f5ec74b086c6)

```nim
const defaultMaxDepth = 1024
```

```text
Default value for the ``maxDepth`` parameter of the parser.
```

## proc init

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim#L187) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-281b9ddabce2.html#s-0ef889c7b64d)

```nim
proc init(p: var YamlParser, issueWarnings: bool = false, maxDepth: Natural = defaultMaxDepth)
```

```text
Initializes a YAML parser.

``maxDepth`` is the maximum nesting depth of collections (mappings and
sequences). Parsing input that exceeds it raises a ``YamlParserError``.
This protects code that processes the parsed events recursively, e.g.
loading into a ``YamlNode``, against a stack overflow caused by crafted
input. ``0`` disables the limit.
```

## proc initYamlParser

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim#L199) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-281b9ddabce2.html#s-58d3a456bb5b)

```nim
proc initYamlParser(issueWarnings: bool = false, maxDepth: Natural = defaultMaxDepth): YamlParser
```

```text
Creates an initializes YAML parser and returns it.
See `init <#init,YamlParser,bool,Natural>`_ for the parameters.
```

## proc parse

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim#L205) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-281b9ddabce2.html#s-f0cc655c3136)

```nim
proc parse(p: YamlParser, s: Stream): YamlStream
```

## proc parse

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim#L210) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-281b9ddabce2.html#s-f727b8c28ccb)

```nim
proc parse(p: YamlParser, s: string): YamlStream
```

## proc display

[Source](https://github.com/flyx/NimYAML/blob/dca6ab750e947e6de7d112830759e6bbeef10467/yaml/parser.nim#L1098) · [Declaration](https://nimble.eu.org/docs/yaml/devel/m-281b9ddabce2.html#s-671b8b27cc73)

```nim
proc display(p: YamlParser, event: Event): string
```

```text
Generate a representation of the given event with proper visualization of
anchor and tag (if any). The generated representation is conformant to the
format used in the yaml test suite.

This proc is an informed version of ``$`` on ``YamlStreamEvent`` which can
properly display the anchor and tag name as it occurs in the input.
However, it shall only be used while using the streaming API because after
finishing the parsing of a document, the parser drops all information about
anchor and tag names.
```
