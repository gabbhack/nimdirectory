# praxo\_core examples

[praxo\_core](https://nimble.eu.org/pkg/praxo_core.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/axisvela/praxo-core-nim/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=praxo_core-dfb7db87a926c89e)

```nim
import praxo

let call = parseToolCall("""<tool_call name="echo">{"text":"hi"}</tool_call>""")
assert call.isSome
assert call.get().name == "echo"

let schema = parseJsonText("""{"type":"string","pattern":"^a+$"}""")
assert validateSchema(schema, %"aaa").len == 0
```

## [Example 2](https://nimble.eu.org/examples/?example=praxo_core-b96c2a740936a057)

```nim
let model = callbackModel(proc(request: Request): Response =
  return newResponse(newMessageAssistant("Hello"))
)
let result = runAgent(newAgentOptions(model), newSession("s1"), "Hi")
```

## [Example 3](https://nimble.eu.org/examples/?example=praxo_core-91fee6a2e35ca501)

```nim
let adapter = newOpenAICompatible(
  baseUrl = "https://api.openai.com/v1",
  model = "gpt-4o-mini",
  apiKey = getEnv("PRAXO_API_KEY"),
)
let model = openaiModel(adapter)
let result = runAgent(newAgentOptions(model), newSession("s1"), "Hi")
```

## [Example 4](https://nimble.eu.org/examples/?example=praxo_core-990865fa682472ad)

```nim
let claude = newAnthropicCompatible("https://api.anthropic.com", "claude-sonnet-4-5", apiKey = "ak")
let gemini = newGeminiCompatible("https://generativelanguage.googleapis.com", "gemini-2.5-pro", apiKey = "gk")
```

## [Example 5](https://nimble.eu.org/examples/?example=praxo_core-f9a436d3fcb5a953)

```nim
let events = newHarmovelaSink(
  baseUrl = "http://127.0.0.1:8790/aep/api",
  source = "praxo-core",
)
options.events = events
```

## [Example 6](https://nimble.eu.org/examples/?example=praxo_core-122c0a94c5ae8fa0)

```nim
let otel = newOtelSink(
  endpoint = "http://127.0.0.1:4318/v1/traces",
  allowedDataKeys = @["name"],
)
options.events = otel
```

## [Example 7](https://nimble.eu.org/examples/?example=praxo_core-50d32120f9a23430)

```nim
let retriever = newFuncRetriever(proc(query: string, limit: int): seq[Document] =
  @[newDocument("doc-1", query)])
let documents = retrieveDocuments(retriever.retrieve, "query", 5)
```

## [Example 8](https://nimble.eu.org/examples/?example=praxo_core-b545a40c8a5b0e18)

```nim
let task = subagentRun(proc(request: SubagentRequest): SubagentResult =
  newSubagentResult(output = "done"),
  newSubagentRequest("parent", "child", "prompt"))
```
