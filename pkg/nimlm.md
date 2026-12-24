# nimlm

> Run, fine-tune and build language models in pure Nim. No dependencies: no llama.cpp, no Python, no BLAS, no C library.

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/nimlm.html)

[Repository](https://github.com/lipunila-sonaliwan-fr/nim.llm) · [Manifest](https://github.com/lipunila-sonaliwan-fr/nim.llm/blob/HEAD/nimllm.nimble)

## Installation

Nimble: `nimble install nimlm` · Atlas: `atlas use nimlm`

## Metadata

- License: CC BY-NC-SA 4.0
- Owner: lipunila-sonaliwan-fr
- Author: nimllm
- Development manifest: 1.0.0
- Requires Nim: >= 2.0.0
- Last commit date: 2026-10-16
- Stars: 0
- Documentation: unavailable

Tags: [lpcs](https://nimble.eu.org/categories/lpcs.md), [lab'oratoire](https://nimble.eu.org/categories/x~9917b7195d659e462029.md), [sonaliwan](https://nimble.eu.org/categories/sonaliwan.md), [llm](https://nimble.eu.org/categories/llm.md), [fine-tune](https://nimble.eu.org/categories/fine-tune.md), [model](https://nimble.eu.org/categories/model.md), [text](https://nimble.eu.org/categories/text.md), [image](https://nimble.eu.org/categories/image.md), [sound](https://nimble.eu.org/categories/sound.md), [rag](https://nimble.eu.org/categories/rag.md), [embedding](https://nimble.eu.org/categories/embedding.md), [tutorial](https://nimble.eu.org/categories/tutorial.md), [english](https://nimble.eu.org/categories/english.md), [french](https://nimble.eu.org/categories/french.md), [macos](https://nimble.eu.org/categories/macos.md), [linux](https://nimble.eu.org/categories/linux.md), [windows](https://nimble.eu.org/categories/windows.md), [cli](https://nimble.eu.org/categories/cli.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimlm/dependents.json)

## API and examples

[README examples (7)](https://nimble.eu.org/examples/nimlm.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimlm.json) · [versions](https://nimble.eu.org/api/v1/packages/nimlm/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimlm/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimlm/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimlm/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimlm/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimlm,sonaliwan,wdgui,sawk)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimlm](https://nimble.eu.org/pkg/nimlm.md) | Selected | — | >= 2.0.0 | CC BY-NC-SA 4.0 | 2026-10-16 | 0
[sonaliwan](https://nimble.eu.org/pkg/sonaliwan.md) | #lpcs | — | >= 2.2.10 | CC BY-NC-SA 4.0 | 2026-09-06 | 0
[wdgui](https://nimble.eu.org/pkg/wdgui.md) | #lpcs | — | >= 2.0.0 | CC BY-NC-SA 4.0 | 2026-11-14 | 0
[sawk](https://nimble.eu.org/pkg/sawk.md) | #lpcs | — | >= 2.2.0 | CC BY-NC-SA 4.0 | 2026-10-11 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/lipunila-sonaliwan-fr/nim.llm/blob/HEAD/README.md)

```text
nimllm

Run, fine-tune and build language models in pure Nim.
No dependencies: no llama.cpp, no Python, no BLAS, no C library.

English · Français

Quick start ·
Features ·
Documentation ·
Examples ·
Limitations ·
License

import nimllm

let model = loadModel("Llama-3.2-1B-Instruct-Q4_K_M.gguf")
let chat = newChat(model, system = "You are a concise assistant.")
echo chat.ask("What is the capital of Japan?").text
# The capital of Japan is Tokyo.

nimllm reads GGUF files (the format used by llama.cpp, Ollama and LM Studio)
and provides everything you need to:

- chat with a model: system prompt, history, attachments, answers as text,
JSON, image or audio;

- fine-tune an existing model such as Llama 3.2 on your own data with LoRA;

- build a new model from scratch: tokenizer, architecture, training, and
export to a GGUF file that runs anywhere.

Quick start

Installation

You need Nim 2.0 or later and a C compiler.

git clone https://github.com/<your-account>/nimllm.git
cd nimllm
nimble install          # or, without installing: nim c --path:src ...

Check that everything works (no model needed)

nim c -r tests/t_complet.nim

This test builds a tokenizer and trains a small model. It exports the model to
GGUF, quantizes it and chats with it. It also checks the image, audio and JSON
outputs. It takes about 30 seconds.

Use a real model

Download a GGUF model, for example Llama 3.2 1B Instruct Q4_K_M (~0.8 GB)
from Hugging Face. If you already use Ollama, its models are GGUF files too (see
installation, in French).

export NIMLLM_MODEL=~/models/Llama-3.2-1B-Instruct-Q4_K_M.gguf

nim c -r examples/ex01_bonjour.nim          # one question, one answer
nim c -r examples/ex04_chat_terminal.nim    # full interactive assistant
nim c -r examples/ex17_creer_modele.nim     # build your own model (~2 min, no download)

[!IMPORTANT]
Always compile with -d:release. The config.nims in examples/ does it for
you. In debug mode, computation is 10 to 30 times slower.

Features

Area | What is supported

Models | Memory-mapped GGUF v2/v3. Architectures llama (Llama 2, 3, 3.1, 3.2, Mistral, TinyLlama…), qwen2, qwen3. Weights F32, F16, BF16, Q8_0, Q4_0, Q4_1, Q5_0, Q5_1, Q2_K to Q6_K

Tokenizers | Byte-level BPE (Llama 3, Qwen, GPT-2) and SentencePiece (Llama 2, Mistral)

Chat | System prompt, multi-turn history, Llama 3, ChatML, Mistral, Llama 2, Gemma and Phi-3 templates. KV cache reuse, context overflow handling, save and resume, undo, regenerate, continue

Generation | Token streaming, temperature, top-k, top-p, min-p, penalties, seed, stop strings, logit bias

Attachments | Text, code, CSV, JSON, Markdown, HTML, PDF (text extraction), PNG, BMP, PPM (decoded), JPEG, GIF, WebP (dimensions), WAV

Output formats | Text, Markdown, JSON (validated, with retries), image (SVG rasterized to BMP), audio (WAV via speech synthesis), file

Tools | Embeddings, semantic search (RAG), perplexity, function calling (agents)

Training | Tensors with automatic differentiation, AdamW, SGD, cosine schedule, gradient clipping and accumulation, checkpoints

Fine-tuning | LoRA on a quantized model, applied on the fly or merged into a new GGUF

Model creation | BPE tokenizer, configurable Llama-style Transformer, pre-training, chat fine-tuning, GGUF export, quantization

A few API examples
Streaming answer with an attachment

let r = chat.ask("Which item is over budget?",
                 attachments = @[attach("budget.csv")],
                 onToken = proc (s: string): bool = (stdout.write s; true))

Structured JSON answer

let ad = chat.askJson("Extract the details of this listing: ...",
  schema = """{"item": str, "price_eur": int, "city": str}""")
echo ad["price_eur"].getInt

Image and audio

discard chat.ask("Draw a house and a sun.", format = ofImage, outPath = "house.svg")   # .svg + .bmp
discard chat.ask("Wish me a nice day.", format = ofAudio, outPath = "hello.wav")

LoRA fine-tuning of Llama 3.2

let m = loadForTraining("Llama-3.2-1B-Instruct-Q4_K_M.gguf", tmLora, defaultLora())
let data = loadChatJsonl("faq.jsonl", m.tokenizer, detectTemplate(m.tokenizer))
discard m.train(data, defaultTrainConfig())
m.saveLora("faq.lora.gguf")
mergeLora("Llama-3.2-1B-Instruct-Q4_K_M.gguf", "faq.lora.gguf", "llama-faq.gguf")

New model from scratch

let tok = trainBpe([corpus], vocabSize = 2000)
let m = newTransformer(newModelConfig(tok.vocabSize, dim = 256, layers = 6, heads = 8), tok)
discard m.train(newTextDataset(tok, corpus), defaultTrainConfig())
m.saveGguf("my-model.gguf")      # usable with nimllm, llama.cpp, Ollama…

Documentation

The documentation is progressive: each chapter builds on the previous one,
from a first "hello" to creating a model. Every chapter contains complete
programs, ready to compile.

 | Chapter | Content

🟢 | 01 Installation | Nim, compiling, choosing a model, memory

🟢 | 02 First steps | Asking a question, streaming, errors

🟢 | 03 Conversation and context | System prompt, history, saving, context window

🟡 | 04 Generation settings | Temperature, top-k/p, repetition, reproducibility

🟡 | 05 Attachments | Text, CSV, PDF, images, sound

🟡 | 06 Output formats | JSON, image, audio, file

🟡 | 07 Practical use cases | RAG, summarizing long documents, agents, HTTP server

🟠 | 08 Under the hood | Tokens, logits, KV cache, templates, embeddings

🟠 | 09 Machine learning basics | Tensors, gradients, optimizers

🔴 | 10 Fine-tuning with LoRA | Specializing Llama 3.2 on your data

🔴 | 11 Building a model | Tokenizer, architecture, pre-training, export

🔴 | 12 GGUF and quantization | Inspecting, writing and quantizing models

⚙️ | 13 Performance and troubleshooting | Speed, threads, common errors

📖 | 14 API reference | Every public function

🟢 beginner · 🟡 intermediate · 🟠 advanced · 🔴 expert

Examples

The 20 programs in examples/ compile and run as is (comments and
prompts are in French).

File | Topic | File | Topic

ex01_bonjour | First question | ex11_bas_niveau | Tokens, logits, manual loop

ex02_f
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/nimlm/context.md)
