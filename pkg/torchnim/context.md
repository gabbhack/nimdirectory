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
--corpus machado) com validação 1,46 em 3000 steps a 0,203 s/step,
1 launch; o config pequeno caiu para 0,028 s/step.

let loss = mseLoss(forward(x), y)
zeroGrad(params)
loss.backward()
sgdStep(params, lr = 0.5)

Rodar: nim c -r -d:release examples/mnist.nim (e xor.nim, fase1.nim,
cnn_mnist.nim) · Testes: nim c -r -d:release tests/test_torchnim.nim e
tests/test_nn.nim ·
Bench: nim c -r -d:release benchmarks/bench_matmul.nim

Limitações conhecidas: só float32/float64 (sem int/bool ainda), sem
ops in-place com autograd (mutar tensor já no grafo não é rastreado), grad de
cada nó é contíguo na ordem lógica dele.

Exemplos PoE2 (v0.7.0)

Três exemplos reais treinando a IA do poe2-stockfish-ai na GPU, tudo em
Nim dentro do runtime (rodados numa Tesla T4):

- examples/poe2_nnue_cuda.nim — treina as cabeças ItemScorer e
PriceEstimator da NNUE P2NN replicando o treinador original (dataset,
split, perdas), com QAT (fake-quant STE + clipping ótimo de escala)
para a quantização int8 não destruir a regressão. Resultado quantizado
no holdout: item 95,52% de acurácia / MAE 2,11 e preço sintético
86,19% / MAE log 0,468, gerando o arquivo .poe2nn v2 de
281.096 bytes com verificação de ida-e-volta. Ressalva honesta: o
arquivo foi selecionado entre 6 execuções pela métrica do holdout, então
o holdout não é prova independente dele.

- examples/poe2_preco_real_cuda.nim — retreina a cabeça de preço
misturando o dataset sintético com preços reais de únicos do poe.ninja
(API pública de economia). No holdout real, o MAE log caiu de 3,29
para 1,45 e a acurácia de 10% para 21–24%: melhora grande, mas longe
do alvo, porque as features não incluem os mods dos únicos.

- examples/build_eval_cuda.nim — rede avaliadora de builds: MLP que
aprende a prever DPS/EHP/sobrevivência que o Path of Building calcularia,
para filtrar combinações na GPU antes do juiz exato. Dataset inicial de
156 builds rotuladas pelo PoB2; o gargalo é amostra, não a rede.

Backend CUDA + BitLinear 1,58-bit + GPT na GPU

Tensor ganhou device: t.cuda(), t.cpu(), t.device (devCpu/devCuda),
no espírito do PyTorch. Na GPU (float32 e float64, tensores contíguos) rodam:
elementwise + - * / (mesmo shape e bias/sufixo) e unárias
(relu/gelu/tanh/sigmoid/exp/log/sqrt/abs/neg/escalar),
matmul 2D (kernel com tiling em shared memory), softmax na última dim,
sum/mean (última dim e total), mseLoss e Linear — tudo com backward
na GPU; o gradiente é sincronizado para t.grad (seq CPU) no fim do
backward(), e zeroGrad/sgdStep são cientes de CUDA. Os kernels vivem em
src/torchnim/kernels.cu e o Nim carrega libcudart + a lib de kernels com
dlopen preguiçoso: importar e rodar na CPU não exige GPU nem CUDA.

nvcc -O3 -arch=sm_75 -shared -Xcompiler -fPIC \
  src/torchnim/kernels.cu -o libtorchnim_cuda.so
nim c -d:release --mm:orc --path:src -o:test_cuda tests/test_cuda.nim
LD_LIBRARY_PATH=. ./test_cuda          # sem GPU: SKIP limpo, exit 0
nim c -d:release --mm:orc --path:src -o:mlp_cuda examples/mlp_cuda.nim
LD_LIBRARY_PATH=. ./mlp_cuda
nim c -d:release --mm:orc --path:src -o:test_gpt_cuda tests/test_gpt_cuda.nim
LD_LIBRARY_PATH=.:/usr/lib64-nvidia ./test_gpt_cuda
nim c -d:release --mm:orc --path:src -o:gpt_cuda examples/gpt_cuda.nim
LD_LIBRARY_PATH=.:/usr/lib64-nvidia ./gpt_cuda --steps 400

Alternativa linkando direto (sem dlopen dos kernels):
nim c --passL:"-L. -ltorchnim_cuda -L/usr/local/cuda/lib64 -lcudart -lstdc++ -Wl,-rpath,." ...
— o caminho padrão continua dlopen preguiçoso para a CPU não exigir CUDA.

BitLinear (torchnim/nn): pesos ternários {-1, 0, +1} estilo BitNet
b1.58 — escala por linha (média dos |w|), treino com STE
(straight-through: forward ternário, gradiente direto pro peso mestre float),
inferência empacotada em 2 bits/peso (packWeights/forwardPacked;
camada 128×128: 5.120 B vs 66.048 B float32, ~7,8%). Funciona na CPU e na
GPU (dequant + matmul).

Float64 na GPU (noite 2): kernels templados T=float/double,
allocator em bytes, Adam f64 — erro vs CPU no teste T4: loss 0,00,
gradiente máx 8,9e-16. ONNX (torchnim/onnx): exportar/importar
MLP (Linear+Relu/Tanh/Sigmoid, MatMul+Add ou Gemm, opset 13) com
protobuf escrito à mão em Nim puro, 11 testes de ida-e-volta com erro
0,0; grafo arbitrário fora do subconjunto falha com erro claro.
Megakernel flash: atenção com softmax online e recompute no
backward, sem materializar probs [B,H,T,T] — guarda só (max, soma)
por linha; no config maior (B32/H8/T256) isso corta 64 MiB/camada de
ativações para 0,5 MiB. WMMA no megakernel: matmul das fases em
tensor cores FP16 (staging f32→half em shared, acumulador f32; tile
128×128 com tiles bastantes, 64×128 + split-K atômico nos dW, variante
ragged p/ vocab não alinhado, fallback half2 fora do dispatch), medido
isolado nos shapes reais (examples/mega_wmma_bench.cu, T4, grid
residente): matmul/step 20,8 → 4,5 ms (config v1) e 91,1 → 26,2 ms
(config maior), erro RMS relativo vs f32 ~2,8e-4 (half2: ~3,5e-4).
Integrado e validado na mesma sessão T4: test_mega_cuda verde nas
duas configs, loss step50 1,1435 → 1,1360 (f32: 1,1361),
0,051 → 0,041 s/step (grid cooperativo 80 mantido com
launch_bounds(256,2)); gpt_mega 200 steps: validação 3,088 →
2,758. Ressalva: split-K usa atomicAdd no gradiente, ordem de soma
não determinística entre execuções.
BitLinear no transformer: initGPT(..., bitLinear = true) roda os
Linears dos blocos ternários 1,58-bit com STE; no teste de padrão,
loss 0,0050 vs 0,0031 do float (150 steps).
Benchmark vs PyTorch CPU (Kaggle, Xeon 4 threads, mesmo protocolo):
matmul 512 fwd torchnim 19,1 vs PyTorch 253,6 GFLOPS (BLAS
otimizado ganha de lavada — nosso kernel CPU é ingênuo perto do MKL);
MLP step 23,1 vs 85,5 GFLOPS; elementwise 8M 1,07 vs 8,08 GB/s.
Número honesto: em CPU o torchnim não compete com BLAS; o valor é
Nim puro/embutível e a GPU.

Limitações honestas: cat/max/clamp, pooling,
indexSelect fora da dim 0, broadcast de lote parcial no matmul e SGD com
momentum ainda são CPU; views GPU de mais de 4 dims caem para cópia via CPU
em contiguous; depois do backward()/freeGraph os dados dos
intermediários GPU voltam ao cache e não devem mais ser lidos (o loss raiz
sobrevive ao backward); o cache segura o pico de VRAM do treino até
devEmptyCache().

Por que não é "reescrever o PyTorch inteiro"

O PyTorch completo é milhões de linhas: milhares de kernels CPU/CUDA, distributed,
compilador (TorchInductor), ecossistema inteiro. Isso é trabalho de anos de uma
equipe grande — prometer isso seria mentira. O projeto viável e útil é o
núcleo que 90% do uso toca, crescendo em fases testáveis:

Fase | Entrega | Prova de que funciona

0 ✅ | Tensor 2D, autograd, Linear, SGD | gradcheck + XOR

1 ✅ | Tensor N-d shape/strides/views, broadcasting geral, float32/float64, elementwise/reduções/softmax/cat, matmul em lote | 15 testes com gradcheck das ops novas

2 ✅ | nn de verdade: Conv2d, pooling, Embedding, LayerNorm, Dropout, CrossEntropy, Adam/AdamW, DataLoader, salvar/carregar pesos | MNIST: MLP 97,41% teste em 5 epochs; CNN 90,40% em subconjunto

3 ✅ | Transformer: atenção multi-head, bloco GPT | GPT minúsculo em Dom Casmurro (CPU e GPU), geração de texto

4 ✅ | Performance: matmul register blocking + OpenMP + AVX2/FMA, elementwise medido sem threads | bench antes/depois na mesma máquina (512 f32: 8,6 → 16,4 GFLOPS); sem PyTorch na máquina, baseline declarada

5 ✅ | Interop: safetensors (F32/F64) + ONNX MLP exportar/importar | safetensors 6 testes + validado nos dois sentidos contra a biblioteca oficial; ONNX 11 testes ida-e-volta erro 0,0 + validado no onnxruntime oficial 1.32.0, erro máx 3,7e-09

3.5 ✅ | Backend CUDA v1 + BitLinear 1,58-bit | 6 testes GPU na T4, matmul 347–439 GFLOPS, MLP GPU, ternário 7,8% da memória

Como isso se diferencia do que já existe em Nim

- Arraymancer: tensor/autograd nativo e maduro no ndarray, mas a API de deep
learning é marcada como instável/experimental e pede BLAS/LAPACK do sistema.

- flambeau / NimTorch: bindings/front-end para o libtorch/ATen — poderosos,
mas arrastam o PyTorch junto; não é Nim puro nem binário leve.

- torchnim: zero dependência, API espelhando o PyTorch, foco em treino
pequeno/médio em CPU e em embutir em programa Nim (ex.: treinar a NNUE do
poe2-stockfish-ai sem sair do Nim).

Contribuir

Contribuições são bem-vindas: correção de bug, teste novo, exemplo,
documentação e recurso pequeno com teste. Comece pelo guia
CONTRIBUTING.md (English:
CONTRIBUTING.en.md) e pelas tarefas de entrada em
docs/good-first-issues.md. Projeto pessoal,
sem equipe de suporte e sem prazo de resposta garantido; código
contribuído entra sob a licença MIT.
```
