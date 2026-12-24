# openaiClient examples

[openaiClient](https://nimble.eu.org/pkg/openaiClient.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/Uzo2005/openai/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=openaiClient-ed52aec81dba1c84)

```nim
import openaiClient

let
    env = loadEnv(".env")
    apiKey = env.get("API_KEY")
    openai = newOpenAiClient(apikey = apikey)
## if you need to use an asynchronous client then:
##import asyncdispatch
##let openai = newAsyncOpenAiClient(apikey = apikey)


```

## [Example 2](https://nimble.eu.org/examples/?example=openaiClient-6948672856218796)

```nim
import json

let imageEditRequestParams = %*{"image": "pic.png", "mask": "pic.png", "prompt": "A Nice Tesla For Asiwaju",   "n": 2, "size": "512x512"}

let imageEditResponse = openai.createImageEdit(imageEditRequestParams)

#use the response for whatever cool stuff you are trying to do

echo imageEditResponse


```
