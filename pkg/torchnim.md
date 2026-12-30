# torchnim

> PyTorch-style tensor, autograd and nn core in pure Nim, with CUDA backend and 1.58-bit BitLinear

Nim Directory · 2026-12-30 UTC · [Package page](https://nimble.eu.org/pkg/torchnim.html)

[Repository](https://github.com/kbelludoo/torchnim) · [Manifest](https://github.com/kbelludoo/torchnim/blob/HEAD/torchnim.nimble)

## Installation

Nimble: `nimble install torchnim` · Atlas: `atlas use torchnim`

## Metadata

- License: MIT
- Owner: kbelludoo
- Author: kbelludoo
- Stable release: v0.6.0
- Latest tag: v0.6.0
- Development manifest: 0.7.0
- Requires Nim: >= 2.0.0
- Last commit date: 2026-12-30
- Stars: 11
- Documentation: unavailable

Tags: [deep-learning](https://nimble.eu.org/categories/deep-learning.md), [machine-learning](https://nimble.eu.org/categories/machine-learning.md), [neural-network](https://nimble.eu.org/categories/neural-network.md), [tensor](https://nimble.eu.org/categories/tensor.md), [cuda](https://nimble.eu.org/categories/cuda.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/torchnim/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/torchnim.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/torchnim.json) · [versions](https://nimble.eu.org/api/v1/packages/torchnim/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/torchnim/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/torchnim/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/torchnim/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/torchnim/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=torchnim,arraymancer,torch,hippo)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[torchnim](https://nimble.eu.org/pkg/torchnim.md) | Selected | v0.6.0 | >= 2.0.0 | MIT | 2026-12-30 | 0
[arraymancer](https://nimble.eu.org/pkg/arraymancer.md) | #tensor | v0.7.0 | >= 1.6.0 | Apache-2.0 | 2026-11-01 | 15
[torch](https://nimble.eu.org/pkg/torch.md) | #machine-learning | v0.2.0 | >= 0.19.2 | MIT | 2019-06-08 | 0
[hippo](https://nimble.eu.org/pkg/hippo.md) | #cuda | v0.8.0 | >= 2.1.9 | MIT | 2026-12-11 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/kbelludoo/torchnim/blob/HEAD/README.md)

```text
torchnim

Um núcleo tipo PyTorch em Nim puro: tensor + autograd + nn, sem Python,
sem libtorch/ATen e sem dependência nenhuma além da stdlib do Nim.
API familiar para quem vem do PyTorch, binário nativo único no fim.

Instalação

O torchnim está na lista oficial do Nimble. Instale com:

nimble install torchnim

Depois, no seu código: import torchnim.

Estado: v0.7.0 + fases 4/5 na main (performance CPU, safetensors, Conv2d na GPU); release nova é decisão do mantenedor.

O que já funciona (testado)

- Tensor[T] N-d genérico (float32/float64) com shape/strides/offset

- Views que compartilham storage: transpose/t, permute, reshape
(com -1), squeeze/unsqueeze, slice com passo, select, expand,
contiguous — todas com backward

- Broadcasting geral (regras NumPy/PyTorch) nas ops elementwise, com o
gradiente somando de volta nas dims esticadas

- Elementwise: + - * / (tensor e escalar), relu, tanh, sigmoid,
exp, log, sqrt, abs, neg, pow, clamp

- Reduções: sum, mean, max, argmax (por dim, com keepdim),
softmax estável, cat, stack

- matmul 2D e em lote ([...,m,k] @ [...,k,n], broadcast do lote),
com caminho rápido para 2D contíguo

- Autograd reverse-mode: loss.backward(), gradiente acumulando até zeroGrad

- nn (módulos torchnim/nn, torchnim/optim, torchnim/dataset,
torchnim/serialize; import torchnim traz tudo): Linear, Conv2d
(stride/padding, via im2col+matmul), maxPool2d/avgPool2d, flatten,
Embedding, LayerNorm, Dropout, crossEntropyLoss, mseLoss,
otimizadores SGD com momentum e Adam/AdamW, DataLoader com shuffle
determinístico e salvar/carregar pesos (saveStateDict/loadStateDict;
safetensors ler/escrever com saveSafetensors/loadSafetensors,
F32/F64, metadata, erro claro em dtype errado — fase 5)

- 50 testes CPU (16 tensor + 11 nn + 6 transformer + 6 safetensors + 11 ONNX) (+ testes GPU em tests/test_cuda.nim, tests/test_gpt_cuda.nim e tests/test_mega_cuda.nim, com skip limpo sem GPU), incluindo gradcheck (analítico vs numérico, erro < 1e-6) de
views/broadcast/elementwise/reduções/softmax/cat/matmul em lote, Conv2d,
pooling, Embedding, LayerNorm, CrossEntropy e indexSelect

- MNIST de verdade (examples/mnist.nim, baixa o dataset na 1ª vez):
MLP 784→128→10 float32 + Adam, 60 mil imagens, 97,41% de acurácia no
teste em 5 epochs (~4,4 s/epoch nesta máquina), pesos salvos e
recarregados com a mesma acurácia. CNN (examples/cnn_mnist.nim) em
subconjunto de 6 mil imagens: 90,40% (teste de 2 mil) em 2 epochs —
o im2col da CPU ainda é ingênuo (~27 s/epoch no subconjunto); na GPU o
Conv2d roda im2col (gatherFlat CUDA) + matmul na placa.

- Kernels CPU via C emitido pelo Nim, fase 4: GEMM estilo GotoBLAS com
packing de A/B em painéis, microkernel 6×16 (f32) / 6×8 (f64)
com acumuladores em registrador via intrinsics AVX2/FMA,
OpenMP por bloco de colunas (-d:torchnimNoThreads/
-d:torchnimNoAvx2 desligam; sem AVX2 o mesmo desenho roda escalar).
Um kernel só pros três sentidos: forward, dA=G@Bᵀ e dB=Aᵀ@G são o
mesmo GEMM com transposição no packing. Medido na mesma máquina
compartilhada (4 núcleos), melhor de 15/7 repetições, antes → depois:
matmul 512×512 float32 24,9 → ~45–59 GFLOPS, 1024×1024 float32
16,8 → ~73–107 GFLOPS, 1024×1024 float64 6,1 → ~55–64 GFLOPS;
forward+backward 512 f32 115,9 → ~23 ms, 1024 f32 892 → ~196 ms
(checksum idêntico). Com AVX-512 nesta máquina: 512 f32 até
149,7 GFLOPS, 1024 f32 até 141,0, 1024 f64 até 127,7,
fwd+bwd 1024 f32 ~85 ms. Ainda atrás do BLAS do PyTorch
(253,6 GFLOPS no 512, medido no Kaggle), mas o buraco caiu de
~13× para ~2–5× conforme o caminho.
Elementwise com threads foi medido e piorou (16M f32: ~35 ms
sem threads vs ~117 ms com 4, limitado por memória), então threads
ficam só no matmul. Sem PyTorch nesta máquina para comparar —
baseline é o próprio torchnim anterior, declarado. Na GPU (Tesla T4) matmul 1024×1024
entre 279 e 439 GFLOPS nas rodadas medidas; protótipo WMMA
(tensor cores FP16, examples/wmma_bench.cu) mediu 4.276,9 GFLOPS
no matmul 1024×1024 na mesma T4; integrado ao backend como
tnCudaMatmulWmma (binding Nim cuda.tnCudaMatmulWmma, fallback
float32 fora do alinhamento). Com scratch de conversão reusado
(sem cudaMalloc/cudaFree por chamada — era isso que segurava a
medição anterior em 2.066,2 GFLOPS), cache explícito de pesos half
(tnCudaHalfCacheCreate/Update/Free + tnCudaMatmulWmmaCachedB) e
dispatch automático opt-in (tnCudaMatmulAuto, FP16 declarado só
em matmul grande e alinhado; tnCudaMatmul não muda de precisão),
medido na T4 (examples/wmma_cache_bench.cu, erro máx vs float32
≤ 2,3e-4): 1024×1024 WMMA ~7.500 GFLOPS, com cache de pesos
~8.300 GFLOPS; 2048×2048 com cache ~10.700 GFLOPS (float32
comum: ~450–490). WMMA também dentro do megakernel (abaixo).

- GPT decoder-only (torchnim/transformer, estilo nanoGPT) treinando
Dom Casmurro em nível de caractere (381.456 caracteres, vocabulário 95,
821.888 parâmetros): na GPU, validação 4,50 → 2,50 em 400 steps
(batch 64, 0,43 s/step, memória plana) e → 1,71 em 1500 steps
(batch 32), gerando português reconhecível com ortografia antiga.

- Megakernel persistente de treino (torchnim/mega, examples/gpt_mega.nim):
o treino inteiro dentro da placa de vídeo — 1 launch de CPU executa
centenas/milhares de steps (amostragem do corpus residente na VRAM,
forward, backward, cross-entropy e AdamW em laço device-side com
barreiras globais, grid cooperativo). Na T4: 400 steps com validação
2,66 a 0,070 s/step (2,9× o caminho com CPU no meio, paridade de
loss) e 5000 steps em 365 s com validação 1,77. Config fixa v1
(batch 32, contexto 128, embd 128, 4 camadas/4 heads, vocabulário ≤ 128,
float32); erro de lançamento falha limpo sem travar a GPU.

- Megakernel configurável + otimizado (v0.6.0): dimensões variáveis
(--embd --layers --heads --ctx --batch, limites declarados e validação
antes de alocar), matmul 64×64 com register blocking e loads float4 —
modelo de 4,83M parâmetros (embd 256, 6 camadas, contexto 256) treinou
nas obras completas de Machado de Assis (11 obras, 3,68M caracteres,
--corpus machado) com 
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/torchnim/context.md)
