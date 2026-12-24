# nimwave/gui — nimwave devel

[Version index](https://nimble.eu.org/docs/nimwave/devel/index.md) · [Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const charRanges

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-ca9b73de7162)

```nim
const charRanges = [
```

## const codepointToGlyph

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L208) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-65020ad180a8)

```nim
const codepointToGlyph = block:
```

## const blackColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L219) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-db5da0403947)

```nim
const blackColor = glm.vec4(0f, 0f, 0f, 1f)
```

## const redColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L220) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-975a6aa55891)

```nim
const redColor = glm.vec4(1f, 0f, 0f, 1f)
```

## const greenColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L221) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-61659318efd5)

```nim
const greenColor = glm.vec4(0f, 128f/255f, 0f, 1f)
```

## const yellowColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L222) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-4c18fd6b9d52)

```nim
const yellowColor = glm.vec4(1f, 1f, 0f, 1f)
```

## const blueColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L223) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-c85429b5bec9)

```nim
const blueColor = glm.vec4(0f, 0f, 1f, 1f)
```

## const magentaColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L224) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-3fad571d2e29)

```nim
const magentaColor = glm.vec4(1f, 0f, 1f, 1f)
```

## const cyanColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L225) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-3a19bd68054a)

```nim
const cyanColor = glm.vec4(0f, 1f, 1f, 1f)
```

## const whiteColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L226) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-d845a557489c)

```nim
const whiteColor = glm.vec4(1f, 1f, 1f, 1f)
```

## const brightRedColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L229) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-9de13d29295c)

```nim
const brightRedColor = glm.vec4(238f/255f, 119f/255f, 109f/255f, 1f)
```

## const brightGreenColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L230) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-a4f7f929bdbf)

```nim
const brightGreenColor = glm.vec4(141f/255f, 245f/255f, 123f/255f, 1f)
```

## const brightYellowColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L231) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-471647f93e79)

```nim
const brightYellowColor = glm.vec4(255f/255f, 250f/255f, 127f/255f, 1f)
```

## const brightBlueColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L232) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-5656929d8b85)

```nim
const brightBlueColor = glm.vec4(103f/255f, 118f/255f, 246f/255f, 1f)
```

## const brightMagentaColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L233) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-9f88fcf359dc)

```nim
const brightMagentaColor = glm.vec4(238f/255f, 131f/255f, 248f/255f, 1f)
```

## const brightCyanColor

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L234) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-27012930f479)

```nim
const brightCyanColor = glm.vec4(141f/255f, 250f/255f, 253f/255f, 1f)
```

## const glfwToIllwaveKey

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L236) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-f935ac96b81b)

```nim
const glfwToIllwaveKey =
```

## const glfwToIllwaveCtrlKey

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L252) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-72a320914f0f)

```nim
const glfwToIllwaveCtrlKey =
```

## const glfwToIllwaveMouseButton

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L282) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-51897503ade7)

```nim
const glfwToIllwaveMouseButton =
```

## const glfwToIllwaveMouseAction

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L286) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-7644bc04da0e)

```nim
const glfwToIllwaveMouseAction =
```

## type NimwaveTextEntity

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L371) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-0a17fdfebdfa)

```nim
type NimwaveTextEntity = object of InstancedEntity[NimwaveTextEntityUniforms, NimwaveTextEntityAttributes]
```

## proc initInstancedEntity

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L374) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-c66e3cd66c0c)

```nim
proc initInstancedEntity(entity: UncompiledTextEntity, font: PackedFont): UncompiledNimwaveTextEntity
```

## proc add

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L449) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-c3ff381a1fe0)

```nim
proc add(instancedEntity: var UncompiledNimwaveTextEntity, entity: UncompiledTextEntity)
```

## proc add

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L456) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-7c3634e792e0)

```nim
proc add(instancedEntity: var NimwaveTextEntity, entity: UncompiledTextEntity)
```

## proc add

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L463) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-43b62e657f57)

```nim
proc add(instancedEntity: var NimwaveTextEntity, entity: NimwaveTextEntity)
```

## proc \[\]

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L471) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-529dbf0463c6)

```nim
proc `[]`(instancedEntity: NimwaveTextEntity or UncompiledNimwaveTextEntity, i: int): UncompiledTextEntity
```

## proc \[\]=

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L481) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-a7b17cf5e720)

```nim
proc `[]=`(instancedEntity: var NimwaveTextEntity, i: int, entity: UncompiledTextEntity)
```

## proc \[\]=

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L487) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-27918e84facc)

```nim
proc `[]=`(instancedEntity: var UncompiledNimwaveTextEntity, i: int, entity: UncompiledTextEntity)
```

## proc cropLines

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L493) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-60b96e330867)

```nim
proc cropLines(instancedEntity: var NimwaveTextEntity, startLine: int, endLine: int)
```

## proc cropLines

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L509) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-3896ef672216)

```nim
proc cropLines(instancedEntity: var NimwaveTextEntity, startLine: int)
```

## proc add

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L512) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-0a4d40b4cfef)

```nim
proc add(instancedEntity: var NimwaveTextEntity, entity: UncompiledTextEntity, font: PackedFont, codepointToGlyph: Table[int32, int32], fontColor: glm.Vec4[GLfloat], text: seq[iw.TerminalChar], startPos: float): float
```

## proc addLine

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L541) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-0f80036c5e6c)

```nim
proc addLine(instancedEntity: var NimwaveTextEntity, entity: UncompiledTextEntity, font: PackedFont, codepointToGlyph: Table[int32, int32], fontColor: glm.Vec4[GLfloat], text: seq[iw.TerminalChar]): float
```

## proc updateUniforms

[Source](https://github.com/ansiwave/nimwave/blob/a9a82fb39e316ad94abaab14dc3f77e7f7c2bc0c/src/nimwave/gui.nim#L546) · [Declaration](https://nimble.eu.org/docs/nimwave/devel/m-24bffdc20be7.html#s-d87f88a29540)

```nim
proc updateUniforms(e: var NimwaveTextEntity, startLine: int, startColumn: int, showBlocks: bool)
```
