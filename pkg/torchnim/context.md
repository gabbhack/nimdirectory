# torchnim

> PyTorch-style tensor, autograd and nn core in pure Nim, with CUDA backend and 1.58-bit BitLinear

Nim Directory · 2027-01-02 UTC · [Package page](https://nimble.eu.org/pkg/torchnim.html)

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
- Last commit date: 2027-01-01
- Stars: 12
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
[torchnim](https://nimble.eu.org/pkg/torchnim.md) | Selected | v0.6.0 | >= 2.0.0 | MIT | 2027-01-01 | 0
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

Foco: especialista em treinar redes ternárias

O centro do torchnim é treinar redes ternárias — pesos já em
-1/0/+1 durante o treino (estilo BitNet b1.58, com escala por
camada e STE), não quantizar depois de treinar em float. Em volta
disso: julgar rápido na CPU (kernel direto do pacote de
2 bits/peso, sem materializar o peso float) e especialista por
programa (a mini IA de cada programa ajusta só o próprio
programa, com log do que aprendeu).

Número medido que sustenta o foco: no comparativo, a rede ternária
(variante C) ficou com erro DPS de 8,1% ocupando ~3 MB contra
47 MB do professor float. É esse o terreno onde o torchnim quer
ser o melhor. Nas operações gerais (matmul, elementwise), o
PyTorch segue como régua de comparação onde couber — sem promessa
de empate geral: o centro declarado é ternário.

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
Embedding, LayerNorm, Dropout, crossEntropyLoss,
linearCrossEntropyLoss (cabeça+CE fundidos), mseLoss,
otimizadores SGD com momentum e Adam/AdamW, DataLoader com shuffle
determinístico e salvar/carregar pesos (saveStateDict/loadStateDict;
safetensors ler/escrever com saveSafetensors/loadSafetensors,
F32/F64, metadata, erro claro em dtype errado — fase 5)

- 75 testes CPU (17 tensor + 14 nn + 6 transformer + 6 safetensors + 11 ONNX + 12 elementwise/redução + 3 GEMM + 6 mini IA) (+ testes GPU em tests/test_cuda.nim, tests/test_gpt_cuda.nim e tests/test_mega_cuda.nim, com skip limpo sem GPU), incluindo gradcheck (analítico vs numérico, erro < 1e-6) de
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
com acumuladores em registrador via intrinsics AVX2/FMA e variante
AVX-512 6×32/6×16 escolhida por sonda de throughput no
primeiro GEMM grande (CPU com 1 unidade FMA de 512 bits + downclock
pode perder pro AVX2 — nesta máquina o teto FMA puro em cpu-time foi
~38–41 GFLOPS AVX-512 contra ~53 AVX2; TORCHNIM_GEMM=avx2|avx512
força, TORCHNIM_GEMM_DEBUG=1 mostra a sonda). Threads: no Linux um
pool próprio de pthreads com espera passiva (o spin do
OpenMP/libgomp queimava cpu-time e roubava núcleo em máquina
disputada; fora do Linux segue OpenMP), número via
OMP_NUM_THREADS ou núcleos online (-d:torchnimNoThreads/
-d:torchnimNoAvx2 desligam; sem AVX2 o mesmo desenho roda escalar).
Bench reproduzível em cpu-time + wall:
benchmarks/bench_gemm_cpu.nim (intercalar binários A/B por forma).
Um kernel só pros três sentidos: forward, dA=G@Bᵀ e dB=Aᵀ@G são o
mesmo GEMM com transposição no packing. Medido na mesma máquina
compartilhada (4 núcleos), melhor de 15/7 repetições, antes → depois:
matmul 512×512 float32 24,9 → ~45–59 GFLOPS, 1024×1024 float32
16,8 → ~73–107 GFLOPS, 1024×1024 float64 6,1 → ~55–64 GFLOPS;
forward+backward 512 f32 115,9 → ~23 ms, 1024 f32 892 → ~196 ms
(checksum idêntico). Com AVX-512 nesta máquina: 512 f32 até
149,7 GFLOPS, 1024 f32 até 141,0, 1024 f64 até 127,7,
fwd+bwd 1024 f32 ~85 ms (máquina livre, wall). Depois, com o
host bem disputado (steal + treino em paralelo; wall não comparável,
régua em cpu-time, A/B intercalado forma a forma, mediana de 2):
pool passivo + sonda AVX2/AVX-512 cortaram o cpu_ms por GEMM com
4 threads em 65% (512 f32: 28,8 → 10,1 ms), 36% (1024 f32:
105 → 67), 82–90% nos retangulares 64×1024×1024 e
1024×1024×64 e 97% no 128×512×128 (25,2 → 0,68; era quase tudo
spin do OpenMP); com 1 thread, a sonda escolhendo AVX2 cortou
23% no 512 f32 (10,6 → 8,2 ms) e 6–15% nas demais formas f32
(f64 ~empate). Ainda atrás do BLAS do PyTorch
(253,6 GFLOPS no 512, medido no Kaggle), mas o buraco caiu de
~13× para ~2–5× conforme o caminho.
Elementwise com threads foi medido e piorou (16M f32: ~35 ms
sem threads vs ~117 ms com 4, limitado por memória), então threads
ficam só no matmul (reconfirmado com pool passivo em protótipo:
cpu +10–30% por wall −10–15% em host disputado).
Elementwise/redução CPU (2026-12-30): o gargalo não era o
kernel — era o grafo. Toda op montava parents+closure e alocava
data+grad zerados mesmo sem gradiente; laço de inferência
acumulava ~96 MB/rep de add 8M f32 (RSS 322→3.203 MB em 30 reps).
Agora op sem gradiente na CPU não monta grafo nem aloca grad
(t.grad vazio, como .grad is None; ensureGrad sob demanda),
saída nasce sem zero, view sem gradiente não constrói mapa de
índices, kernels despachados fora do laço, transcendentais via
libmvec AVX2/dlopen no Linux/glibc (~1 ulp; TORCHNIM_NO_VEC_MATH=1
desliga), soma vetorial e sum/max/argmax primeira/última dim
diretos. Bench benchmarks/bench_elementwise_cpu.nim (cpu-time,
A/B intercalado, host disputado): add 8M 214,2 → 6,9 ms cpu,
relu 132,6 → 6,1, tanh 268,2 → 22,2, soma primeira dim
448,8 → 2,3, max última dim 291,7 → 1,3, mul fwd+bwd
54,8 → 18,3. Parte do ganho é a retenção do grafo sumir (com
freeGraph manual o add antigo já caía para ~10 ms).
Fusão gerada em compilação (2026-12-30, caminho Nim):
fused1/2/3(a, b, c, expressão) é template: a expressão vira um
laço especializado na forma/dtype da chamada, sem grafo, sem
dispatch em runtime e sem tensor intermediário — o que o eager
paga por op, o Nim resolve compilando. CPU, mesmo shape,
contíguo, sem gradiente (inferência). Bench
benchmarks/bench_fused_cpu.nim (cpu-time, 8M f32, host
disputado): a*b+c eager 17,1–19,2 → fundido 8,9–10,1 ms
cpu, relu(a+b) 15,1–16,4 → 8,7–10,1; já transcendente
fundido escalar perde (tanh(a+b) 27,0 eager libmvec vs
188–193 fundido) — para isso o kernel certo é a unária vetorizada
(nova silu: a*sigmoid(a) 27,2 → 18,3 ms cpu num kernel
só). empty (sem inicializar, como torch.empty) entrou junto.
Cópia escondida na saída da op (2026-12-30): a hipótese era
alocação nova por op (cache de buffers CPU por tamanho, estilo
caching allocator); implementado e medido, o cache piorou
(silu 4M 3,9 → 7,2 ms cpu; cadeia mul+add +18%) — o alocador do
Nim já reusa os chunks grandes e o cache só fixava as mesmas
páginas físicas contra os fluxos de entrada. O gargalo real era
outro: fromData/node recebiam o seq de saída sem
sink, copiando o buffer inteiro a cada op (32 MiB num add
8M f32). Com sink+move: alocar+liberar empty 8M em laço
4,8 → 0,0003 ms cpu/rep; bench elementwise intercalado A/B
(host disputado, mediana cpu_ms, checksum idêntico): relu 8M
13,0 → 6,9, silu 35,3 → 28,6, tanh 34,4 → 29,6;
add/mul+add/mul fwd+bwd dentro do ruído do host. Casos novos
silu/mul_add_eager no bench_elementwise_cpu (índices
13/14).
Cópia escondida no backward de nó customizado (2026-12-31):
a hipótese era backwardFn(outT.grad) copiar o grad por nó —
refutada: parâmetro seq imutável no Nim não copia (mesmo
endereço, conferido); a assinatura virou openArray[T] mesmo
assim, pra vista ficar explícita (LN fwd+bwd 4096×1024 mediana
33,0 → 31,4 ms cpu, RMSNorm 24,8 → 24,7, mul fwd+bwd controle
44,3 → 44,0; host disputado). As cópias reais estavam dentro
dos nós: conv/BitLinear faziam tensor(grad, shape) +
contiguous(g.t) no backward e node(..., t.data, ...)
copiando a saída do forward. Agora: takeData rouba o buffer
do intermediário, backward acumula direto no ponteiro do grad
(mmKernel/mmTaKernel exportados) e o permute do conv é um
passe só do openArray. A/B intercalado, mediana cpu_ms,
checksum idêntico: conv fwd+bwd 64×3×28×28→32 251,9 →
142,7 (−43%), 32×32×14×14→64 101,5 → 69,1 (−32%),
BitLinear fwd+bwd 64×1024 25,4 → 24,0 (−6%).
Transcendental AVX-512 + NT store (2026-12-31): onde ainda
perdíamos pro PyTorch (add/silu/tanh puros), dois achados. (1) A
libmvec tem variantes AVX-512 (16 vias f32, 8 f64) que não
usávamos — só as AVX2; agora dispatch por CPUID+símbolos via
dlopen (fallback AVX2/escalar; TORCHNIM_NO_VEC512=1 desliga),
cobrindo gelu/tanh/sigmoid/exp/log/silu fwd+bwd e o exp do
softmax/CE. (2) Binária mesmo-shape com faixa ≥ 1M elementos
escreve com NT store (streaming), evitando o
read-for-ownership da saída (TORCHNIM_NO_NT=1 desliga; em
protótipo o NT perde em cadeia ≤ 1M e ganha ≥ 4M, daí o
limiar por faixa). Bench elementwise A/B intercalado (8M f32,
host disputado, mediana cpu_ms): tanh 34,6 → 9,4, silu
31,1 → 14,0, sigmoid 48,7 → 13,1 (rodada única), add
14,5 → 12,3 (NT; sem NT 14,5), cadeia mul+add 28,9 →
26,3 com NT. Checksum de add/cadeia idêntico; o de
tanh/silu/sigmoid muda ~1 ulp (libmvec 512 vs 256). Régua
contra o PyTorch segue a do lote Kaggle de 2026-12-30 — falta
remediar lá com o binário atual pra declarar empate nesses
casos. NT também em unária e broadcast (2026-12-31): relu/
tanh/silu e bias grandes escrevem streaming igual à binária
(mesmo limiar/desligamento); A/B contra a fatia anterior,
mediana cpu_ms: relu 6,7 → 5,3, tanh 10,0 → 7,5, silu
12,4 → 11,3, add_bias ~11,4 → ~11,3 (primeira versão
do broadcast pagava i%mod por chunk e piorou +9%; fase
incremental corrigiu), add controle inalterado, checksum
idêntico. exp AVX2 próprio + NT só com AVX-512 (2026-12-31):
lote Kaggle CPU (Xeon 2,20 GHz, 4 threads, sem AVX-512,
PyTorch 2.11.0+cpu) mostrou tanh/relu empatados e silu
perdendo 0,48× — a libmvec AVX2 de exp é lenta contra o Sleef.
exp f32 AVX2 próprio (redução Cody-Waite + polinômio grau 7,
erro relativo máximo 1,17e-7 ≈ 1 ulp em [-80,80],
overflow→inf/underflow→0/NaN preservado;
TORCHNIM_NO_FAST_EXP=1 volta p/ libmvec) cortou silu 8M de
10,7 → 5,2–6,2 ms (0,85× do PyTorch). NT store virou
padrão só com AVX-512 (TORCHNIM_NT=1 força): na CPU do
Kaggle ele não ajudou o add. Binária mesmo-shape ganhou loop
AVX2 explícito unroll ×4 (neutro medido, determinístico).
Placar Kaggle da fatia (melhor ms torchnim × PyTorch, mesma
sessão): tanh 8,6×8,5, relu 2,5×2,5, silu 5,2×4,4, MLP step
1,75×1,79, cadeia a·b+a 19,3×18,2, matmul 0,79–0,86× e
add puro 9,7×3,6 (0,37×, ainda perdemos) — skew de
endereço, chunk menor, prefetch e NT ligado/desligado não
fecharam o add naquela CPU; causa segue aberta.
exp Estrin + softmax vetorizada (2026-12-31): bench Kaggle
ampliado (gelu/sigmoid/exp/softmax puros) achou softmax 0,50×
e exp 0,51×. Linha softmax vetorizada (max exato, soma com 4
acumuladores — ordem muda como na soma grande —, escala
vetorizada) cortou softmax 8000×1000 de 11,6 → 5,7 ms
(0,90×); exp em Estrin par/impar cortou exp 8M de 5,5 →
4,4 ms (0,62×, erro máx 1,65e-7), silu 0,89×, sigmoid
0,86×, gelu 1,40× ganhando, tanh 0,89–1,00×, relu
0,94–0,99×, MLP step 1,05–1,09×. Restam add puro (0,38×),
exp puro (0,62×) e matmul (0,78–0,87×) atrás naquela CPU.
Packed ternário paralelo (2026-12-31): bench ternário novo
contra Linear float do PyTorch (não há BitLinear lá; checksum
difere de propósito) achou o kernel empacotado serial:
paralelizar decode+FMA e unpack por faixas de linhas cortou
packed m=1 4096×4096 de 4,85 → 1,90 ms (1,32–1,49× contra
o Linear float, lendo 16× menos bytes de peso); m=256
1024×1024 com decode inteiro + GEMM B-transposto (sem
transposta materializada) foi de 9,2–11,1 → 5,61 ms
(0,79×). Adam/SGD CPU paralelizados por faixas (antes
seriais) cortaram o BitLinear step de treino 256×1024 de
19,0 → 15,6 ms (0,74× do Linear float+Adam, 11,5 ms) —
resto é GEMM (0,79–0,87×) + preparo ternário. Adam f32
virou AVX2 em float32 (1M params local 2,37 → 0,46 ms).
LN/RMS AVX2 (2026-12-31): bench novo de normas/CE achou
LayerNorm fwd+bwd 4096×1024 em 0,47×; kernels f32
vetorizados (reduções com 4 acumuladores) cortaram LN de
13,3 → 9,3 ms (0,66×) e RMSNorm de 9,9 → 9,0 ms
(4,43× contra o RMSNorm do PyTorch naquela CPU);
CrossEntropy/logSoftmax f32 vetorizados (max/soma/escala)
cortaram CE fwd+bwd 4096×1000 de 8,5 → 4,2 ms (1,58×
ganhando do PyTorch). Conv2d (2026-12-31): bench novo
8×32×32×32→64 k3 fwd+bwd achou 0,18× (52,8 ms contra 9,3 do
PyTorch): permute NHWC→NCHW ganhou hook de transposta AVX2
por imagem (cópia genérica com div/mod por elemento custava
3,6 ms local num tensor de 2 MB → 0,39) e o backward ganhou
transposta do grad em blocos + dbias em kernel C, cortando
para 24,1 ms (0,31×) — resto é im2col/col2im + GEMMs de
N pequeno, próximo alvo. Pool k2/s2 AVX2: MaxPool Kaggle
4,3 → 1,8 ms (2,2–2,8×) e AvgPool 7,3 → 1,5 ms
(4,1–5,6×); embedding paralelo 6,6 → 3,5–3,7 ms (0,63×);
transposta 4096² 2,53×; soma total paralela 2,19 →
0,78 ms (0,95×). Placar final do dia no Kaggle CPU
(torchnim × PyTorch, mesma sessão): ganhamos gelu, CE,
RMSNorm, pool, transposta, MLP step e packed m=1; empatamos
tanh/relu/soma; atrás add/mul/sub puros (~0,38×, causa
aberta), exp (0,59×), conv (0,36×), embedding (0,65×),
LayerNorm (0,72×) e matmul (0,82–0,89×). Suíte CPU 76/76.
Depois do placar: dropout fundido máscara byte (2,9–3,4×),
reduções (max_last 6,39×, mean_first 1,19×, mean/sum_last
~0,95×; bug de escrita fora do buffer no max grande achado e
corrigido com regressão) e cat paralelo (10,5/11,8 →
7,3/8,1 ms, 0,28–0,31×).
Fatia 2026-12-31 noite (alvos do placar): embedding backward
particiona por faixa de índice (destino contíguo por tarefa;
antes idx % nthreads espalhava o gradiente inteiro por
tarefa) + prefetch da linha seguinte no forward — A/B local
intercalado 2,76–3,15 → melhor tempo ~10–14% menor, checksum
idêntico (TORCHNIM_EMB_OLD=1 volta). LayerNorm f32 forward
em uma passada (soma e soma de quadrados de x - x0, com
fallback exato se houver cancelamento; teste com x≈1000) e
backward desenrolado (TORCHNIM_LN_OLD=1 volta). Grad
zerado conhecido (gradZero): depois de zeroGrad ou
alocação nova, backward binário/unário/LN/RMS/conv escreve sem
ler/acumular o grad (o PyTorch faz o equivalente com
grad=None); segundo ramo no mesmo pai volta a acumular.
Escrita manual em grad depois de zeroGrad exige
touchGrad(t). Conv2d f32 k3/s1 pad 0/1 ganhou kernel direto
(entrada copiada p/ buffer com borda zero, bloco de 16 saídas
em registrador, backward direto nos três lados; sem im2col
nem GEMMs por imagem; TORCHNIM_CONV_OLD=1 volta) — valores e
grads conferidos contra o caminho im2col em pad 0/1 e largura
ímpar. Host local muito disputado nesta fatia: A/B de conv/LN
local ficou em paridade/ruído. Lote Kaggle CPU da noite
(Xeon 2,20 GHz, 4 threads, mesma sessão, workloads _old):
conv direta 19,6 ms (0,44×) contra 23,0 do im2col na mesma
sessão (antes 0,36×); embedding 4,21 ms (0,71×) contra
5,06 do particionamento antigo; LN 8,42 ms (0,72×),
uma passada empatada com duas (8,89 × 8,91 na rodada 1) —
ganho da LN veio do grad zerado, não da passada. Add/mul/sub
seguem ~0,37× e exp 0,62×: causa do add segue aberta (relu
empata 0,97× no mesmo pool/alocador; skew, NT, chunk, prefetch
e loop explícito já descartados com número). Threads agora
respeitam afinidade do processo e cota cgroup v2
(cpu.max), não as CPUs do host — em container o pool não
superinscreve mais a cota. Resultado bruto em
colab/bench-pytorch/resultados/kaggle-cpu-2026-12-31-noite.json.
Suíte CPU 79/79.
Cat gradZero + diagnóstico do add (2026-12-31 noite): backward
do cat com grad zerado conhecido copia sem ler/acumular
(memcpy no lugar do axpy; segundo ramo acumula, teste de
regressão nos dois dims). Kaggle mesma sessão: cat dim1
9,11 → 8,03 ms (0,30× → 0,34×), dim0 8,14 → 7,83 ms.
Diagnóstico novo do add: a+a (2 fluxos) 8,82 ms contra
a+0 unary 2,84 ms e relu 2,84 ms — o gargalo é o caminho
binário em si, não o terceiro fluxo nem alocação/pool.
A/B no mesmo processo (interruptores de ambiente sem cache):
padrão 10,24, sem vec explícito 9,05, NT forçado 9,93,
serial 13,98 ms. Causa segue aberta; próximo passo é comparar
o assembly do kernel binário com o unary. Resultados brutos
kaggle-cpu-2026-12-31-noite2/3/4.json. Suíte CPU 80/80.
Broadcast vetorizado + cerco do add (2027-01-01): binária
broadcast (bias/escalar por linha) sem NT caía no laço escalar
— só o caminho NT tinha vec e NT fica desligado no AVX2 do
Kaggle. Kernel vec broadcast (fase/linha incrementais) cortou
add_bias 8M de 10,43 → 8,93 ms entre sessões comparáveis
(add cheio ~10,3–10,6 nas duas). Cerco do add cheio fechou sem
causa: assembly ymm normal; prefetch 2 KiB, unroll ×8, mult de
chunk 1/4/8, skew de 64 B e de 2 MiB, saída viva em anel e
alocação (0,003 ms) todos neutros (~10,1–10,5 ms contra 3,8–4,1
do PyTorch, relu empatado 2,76×2,77 no mesmo pool/alocador).
Interruptores diagnósticos ficam desligados por padrão
(TORCHNIM_BIN_PREFETCH, TORCHNIM_BIN_UNROLL8); granularidade
TORCHNIM_EW_MULT/EW_MIN agora sem cache p/ A/B. exp com 4
cadeias não ganhou e voltou p/ 2. Resultados brutos
kaggle-cpu-2027-01-01-{addab,adddiag2,biasexp,skew}.json.
Correção antes de subir: chunk que cruza a fronteira do mod
usava fase/linha velhas nos elementos da linha seguinte
(forward broadcast errado com mod não múltiplo do passo);
pego pelo teste elementwise, índice por elemento nesse chunk.
Cat multi (2027-01-01): forward e backward do cat agora
copiam TODOS os tensores num despacho só do pool (antes um
parfor por tensor: 2 fwd + 2 bwd no bench 2×4096×512, cada um
com barreira), tarefas ×4 threads. Teste novo: 3 tensores
desiguais grandes, dim 0 e 1, valor+grad+acúmulo. Kaggle CPU
mesma sessão: cat dim0 5,98 ms contra 2,31 do PyTorch
(0,39×), dim1 5,96 contra 2,46 (0,41×) — antes 0,34×;
ressalva: host Kaggle varia entre sessões (add fez 6,33 nesta
contra ~10,3 nas anteriores), ratio vale dentro da sessão.
Resultado bruto kaggle-cpu-2027-01-01-catmulti.json.
Redução paralela (2027-01-01): kernels de backward da
redução eram seriais (add_scalar, broadcast última/primeira
dim) — agora paralelizam acima de 2M elementos no pool, e o
backward de sum total com grad zerado conhecido escreve sem
ler (fill). Teste novo >2M: sobrescreve/acumula nos três
caminhos. Kaggle CPU: cat 0,37× na sessão (neutro dentro da
variação do host; o gargalo do cat não era esse fill),
mean_first 0,82×. Tentativa de paralelizar sum_first por
faixa de colunas regrediu mean_first 0,73→4,44 ms e foi
revertida (serial com saída em cache ganha). Brutos
kaggle-cpu-2027-01-01-redpar{,2}.json.
LayerNorm fundida + RMSNorm (2026-12-30): LN CPU virou
kernel de um passe por linha (fwd e bwd, mu/rstd salvos) em vez
de ~8 passes de ops compostas + grafo; RMSNorm nova no mesmo
desenho (bloco LLM). Bench benchmarks/bench_ln_cpu.nim
(cpu-time, 4096×1024 f32, host disputado): LN fwd+bwd
48,5 → 20,9 ms cpu, LN inferência 20,8 → 8,4, RMSNorm
fwd+bwd 14,7, inferência 4,8. Checksum igual a ~2e-6.
Placar contra o PyTorch, mesma máquina (2026-12-30): lote
Kaggle CPU (Xeon 2,20 GHz, 4 threads, PyTorch 2.11.0+cpu),
protocolo espelhado (formas/dtype/reps iguais, warmup 3,
mediana wall de 2 rodadas intercaladas;
benchmarks/bench_vs_torch.nim). Onde empatou/ganhou:
a*b+c fundido 25,7 vs 26,5 ms eager dele, relu(a+b) fundido
23,3–23,5 vs 25,5–25,7, RMSNorm fwd+bwd 28,9–30,4 vs 61,1,
AdamW 4M 15,3–15,4 vs 21,7–22,8, MLP step 1,23–1,46 vs
1,40–1,49. Onde ainda perde: matmul 512² 2,74–2,81 vs
1,97–2,00 ms (~96 vs ~135 GFLOPS; 1 thread 4,67 vs 3,90),
matmul 1024² 19,7–19,8 vs 15,2–15,4, add 8M 23,3 vs 13,3–13,4,
silu/tanh 8M ~36 vs 16,0/20,3, LayerNorm fwd+bwd 31,8–33,4 vs
22,1–22,8. Diagnóstico: ele paraleliza elementwise e o BLAS é
maduro; em resposta, elementwise/unária/softmax/LN/RMS grandes
(≥2M elementos) agora usam o pool de threads do GEMM
(TORCHNIM_EW_THREADS=0 desliga; em host disputado thread
extra queima cpu-time, por isso o limiar). Re-medição (lote 2,
mesma régua, máquina ~10% mais lenta pros dois): add 8M
18,8–19,3 vs 14,8–15,1 (buraco 1,75× → 1,28×), silu 26,0–27,8
vs 19,0–19,2, tanh 24,8–25,1 vs 23,0–23,4 (quase empate),
LayerNorm 25,1–25,6 vs 25,0–27,6 (empate), RMSNorm 21,8–22,0
vs 69,6–69,7, fundido a*b+c 25,7–26,0 vs eager dele
29,8–30,4 (perde pro addcmul dele, 16,4–16,6), MLP step
1,50 vs 1,51–1,59, AdamW 17,2–18,0 vs 22,8–22,9. Matmul segue
atrás: 512² 3,06–3,09 vs 2,17–2,19 (1,41×; 1 thread 5,16 vs
4,25), 1024² 21,5–22,1 vs 16,8–16,9 (1,29×) — BLAS maduro
contra kernel nosso; varredura local de MC/KC/MR não achou
ganho consistente (platô declarado nesta rodada).
Lote 4 (2026-12-30, após cópia strided/pool/conv/CE e a
correção da transposta; mesma régua): matmul 512² 2,54–2,60
vs 1,84–1,86 (1,38×; 1 thread 4,32 vs 3,64), 1024² 18,8 vs
14,7 (1,28×; 1 thread 37,1 vs 28,7); add 8M 17,9–18,0 vs
12,6–12,8; fundido a*b+c 24,0–24,2 vs eager dele 25,2–25,5
(ganha; perde pro addcmul 14,0–14,1); relu(a+b) fundido
21,9 vs eager 24,1–24,3 (ganha); silu 23,9–24,0 vs 15,4;
tanh 23,9–24,9 vs 19,5; LayerNorm 22,1–23,3 vs 20,9–21,3;
RMSNorm 18,7–18,8 vs 56,0–62,7 (ganha ~3×); MLP step 1,13 vs
1,27–1,29 (ganha); AdamW 15,0 vs 19,7–20,3 (ganha). Resumo
honesto: ganha em fundido vs eager, RMSNorm, MLP e AdamW;
perde em matmul (BLAS), add/silu/tanh puros e LayerNorm por
pouco. Lote 6 (fechamento, máquina mais lenta pros dois):
razões se mantêm — matmul 512² 2,56–2,61 vs 1,80–1,86,
fundido a*b+c 30,8–31,1 vs eager 30,8–31,3 (empate),
RMSNorm 25,4–27,6 vs 67,3–68,7, MLP 1,12–1,34 vs 1,29–1,33,
AdamW 14,9–15,1 vs 25,1–27,8.
Cópia strided/transposta (2026-12-30): contiguous/data
de view CPU virou kernel C (transposta 2D e permute das duas
últimas dims com shuffle AVX2 8×8, genérico até 4 dims, threads
acima de 262k elementos): transposta 1024×1024 f32
5,3 → 1,3–1,6 cpu_ms, permute 64×32×128 0,78 → 0,14
(host disputado, checksum idêntico).
Pooling (2026-12-30): max/avg pool CPU eram laço Nim com
ravel/getFlat por elemento; kernel C com threads por fatia:
64×32×28×28 k2 fwd+bwd max 61,0 → 3,8 cpu_ms, avg
102,8 → 5,2 (checksum idêntico; bench
benchmarks/bench_pool_cpu.nim).
Conv2d CPU (2026-12-30): im2col/col2im em kernel C com
threads e nó único de autograd (antes: vetor de índices montado
em Nim a cada forward + gather/scatter escalar): fwd+bwd
64×3×28×28→32 k3p1 675 → 252 cpu_ms, 32×32×14×14→64
1.354 → 71 cpu_ms (host disputado; checksum difere ~0,4%
pela ordem de soma do GEMM, gradcheck verde; bench
benchmarks/bench_conv_cpu.nim).
CrossEntropy CPU (2026-12-30): fundida num passe por linha
(exp vetorizado, probs guardadas pro backward, threads):
4096×1024 fwd+bwd 39,8 → 20,6 cpu_ms (bench
benchmarks/bench_ce_cpu.nim).
Correção + packed em blocos (2026-12-30): a cópia strided
tinha bug em transposta não-quadrada (índice trocado; quadrada
e permute estavam certos) — corrigido com teste de regressão
(64×256, 256×64, 100×50, 37×129, f32/f64). Com isso o checksum
do Conv2d volta a bater e o packed m=32 4096×4096 com decode
em blocos de 128 linhas faz 53,9 cpu_ms (antes 87,8–95,3,
checksum idêntico -59,746698).
Grad preguiçoso + dropout (2026-12-30): todo intermediário
com gradiente alocava e zerava um grad do tamanho dos dados —
um mul 4096×1024 com gradiente custava ~109 cpu_ms contra
~4 sem. Agora grad nasce vazio (como .grad is None) e
materializa no backward/zeroGrad/otimizador: mul com grad
~32 cpu_ms (host disputado; resto é ciclo do grafo no ORC).
Máscara de dropout virou kernel C (xorshift64* por bloco fixo,
determinística dado o seed sorteado do rng do chamador; fluxo
muda contra o laço Nim antigo, estatística igual).
Embedding backward (2026-12-30): scatter-add de linhas em
kernel C: 4096×768 fwd+bwd 20,9 → 13,4 cpu_ms, checksum
idêntico. Caminho Nim que NÃO ganhou (2026-12-30): matmul
com forma conhecida em compilação (matmulStatic[M,K,N] gerando
laço especializado) perdeu feio pro GEMM dinâmico — 64×784×128:
3,8–7,8 vs 0,24–0,30 cpu_ms; 32³: 0,025–0,029 vs 0,002. Laço
Nim puro não vetoriza/bloqueia como o microkernel; compile-time
ganha em fusão elementwise (template), não em matmul ingênuo.
MSE CPU (2026-12-30): fundido com parciais por tarefa:
4096×1024 fwd+bwd 127 → 5,9 cpu_ms, checksum idêntico.
gatherFlat CPU (2026-12-30): forward com threads e
backward scatter em kernel C: 1M índices fwd+bwd 27 → 18
cpu_ms, checksum idêntico.
pow/clamp CPU (2026-12-30): eram laço Nim escalar com
closure; kernel unário com threads (powf) + expoentes comuns
virando op barata (x² = x*x): pow2 4096×1024 fwd+bwd
266 → 11,9 cpu_ms, clamp 111 → 34, checksum idêntico.
Views/op em view (2026-12-30): backward de view era
indexMap construído em Nim por elemento e op binária/redução
em view não-contígua caía no caminho genérico escalar. Agora
scatter afim em kernel C (threads quando injetivo) e
binária/redução materializam via contiguous AVX2:
transpose 1024² sum(y*y) fwd+bwd 242 → 20 cpu_ms,
permute 32×128×64 61 → 5, expand+sum 669 → 137,
checksum idêntico.
logSoftmax CPU (2026-12-30): fundido um passe/linha com
probs guardadas pro backward: 4096×1024 fwd+bwd 51 → 33
cpu_ms.
cat CPU (2026-12-30): blocos contíguos via copyMem/axpy
em vez de mapa de índices em Nim: 2×4096×1024 fwd+bwd
298 → 13,8 cpu_ms, checksum idêntico.
Linear+CrossEntropy fundido (2026-12-30): a cabeça do GPT
fazia matmul(h, contiguous(w.t)) + CE — cópia transposta do
peso a cada step, logits/probs/dlogits em três buffers [N, V].
linearCrossEntropyLoss(x, weight, targets) (weight [classes, C],
layout do embedding/cabeça amarrada, sem bias) roda os mesmos
três GEMMs num buffer só: logits viram exp não-escalado no lugar
(1/total por linha entra no backward) e depois dlogits no lugar,
acumulando direto nos grads (cabeça amarrada soma com o embedding).
Loss idêntica à composição e checksum do bench idêntico; grads
podem diferir em ulps pela ordem de soma do GEMM. GPT.loss usa
o fundido; forward/geração não mudam; GPU cai na composição
(matmul + CE da GPU). Bench benchmarks/bench_linear_ce_cpu.nim
fwd+bwd, mediana, cpu-time 1 thread (host disputado, cota ~1,5
CPU: wall não é régua aqui): N=4096 C=128 V=96 7,1 → 6,4
cpu_ms, V=1024 74,3 → 69,4, C=256 V=1024 123,5 → 112,9.
Ganho modesto declarado: os GEMMs dominam e os flops são os
mesmos; o que sai é passe de memória, cópia transposta e grafo.
Treino ternário (2026-12-30): quantizar o peso era laço
escalar float64 + cópia do tensor (~24,9 cpu_ms num 1024²) e o
STE era grafo de ops compostas: step BitLinear 64×1024×1024
custava ~104 cpu_ms contra ~10 do Linear float. Agora
quantização vetorizada AVX2 com threads por linha
(0,65–1,03 cpu_ms) e forward/backward STE como nó único:
step 39,7 cpu_ms, checksum idêntico. Bench
benchmarks/bench_bitlinear_cpu.nim casos 4/5.
Otimizadores CPU (2026-12-30): Adam/AdamW/SGD eram laço Nim
escalar (Adam com matemática float64 por elemento); agora são
kernels C emitidos com restrict e variante resolvida fora do
laço, mesma fórmula e mesma ordem (checksum idêntico caso a
caso). Bench benchmarks/bench_optim_cpu.nim (cpu-time, A/B
intercalado, host disputado): AdamW f32 4M 70,6 → 13,0 ms
cpu, Adam L2 f32 4M 51,5 → 12,5, AdamW f64 2M 25,4 →
4,8, SGD momentum+wd f32 4M 26,7 → 5,4. Sem PyTorch nesta máquina para comparar —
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
GPU (dequant + matmul). Inferência empacotada CPU (2026-12-30):
kernel direto do pacote de 2 bits (decode fundido no FMA, m ≤ 4;
decode vetorizado + GEMM acima disso), sem materializar o peso
float via laço escalar. Bench benchmarks/bench_bitlinear_cpu.nim
(cpu-time, A/B intercalado, host disputado): 4096×4096 m=1
219,0 → 3,0 ms cpu, m=4 228,0 → 4,0, m=32 239,3 →
186,4 (ainda dominado por decode+transposta+GEMM; próximo
alvo), 512×1024 m=1 3,6 → 0,09. Checksum difere ~2e-5
(ordem de soma vetorial), declarado.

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
não determinística entre execuções. Fases não-matmul: perfil por
fase (TN_MEGA_PROF=1) mostrou atenção backward ~56% e forward ~25%
do step (matmul ~11%); otimizações ligadas por default, bitmask
TN_MEGA_OPT (0 = caminho original): balanceamento causal da atenção,
dK/dV e tile K/V em shared, fast-math e elementwise float4. Mesma
sessão T4: bench 38,8 → 26,7 ms/step (config v1), 412,7 → 303,9
(config maior), gpt_mega 100 steps 0,041 → 0,027 s/step com
validação igual (2,8235); test_mega_cuda verde com OPT=31 e OPT=0.
Detalhe e ressalvas em PROF-RESUMO.md, bench em
examples/mega_prof_bench.cu. Atenção backward warp-por-j
(2026-12-30, default): Q/dY/dQ do tile de t em shared, dK/dV em
registrador por warp, dot[t] dentro do bloco com T ≥ 256; mesma
sessão T4: v1 26,0 → 24,8 ms/step, config maior 304,7 →
279,8 ms/step, test_mega_cuda verde e validação do
gpt_mega comparável (2,82–2,84). Detalhe em ATTN-BWD-RESUMO.md.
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

Mini IA do torchnim (opt-in)

Módulo opcional src/torchnim/mini_ia.nim (não entra no
import torchnim): mini IA especialista somente neste programa,
pesos ternários -1/0/+1 (1,58 bit, 5 por byte). Lê a forma medida
do matmul (m, k, n, lote, contiguidade, elemento, núcleos) e
sugere caminho (simples/paralelo/GEMM em blocos), threads (1–16,
nunca acima dos núcleos) e bloco de linhas (16–512). Não conversa
e não toca nos kernels provados — é sugestão para quem chama;
o comportamento padrão não muda. Aprende com o tempo medido via
aprender. Teste: tests/test_mini_ia.nim.
Log da mini IA: cada aprendizado anexa uma linha legível em mini_ia.log (ts= entradas= ajuste= resultado= pesos=<hex ternário>), pra IA/programador ler depois; ao abrir com miniIaComLog() ela retoma os pesos da última linha válida e não perde o que coletou. Zerar: apagar o arquivo ou zerarLog(). Biblioteca não escreve sozinha: o log só liga quando o programa pede miniIaComLog(caminho).

Exemplo de ligação no loop: examples/mini_ia_loop.nim mede
uma multiplicação real e compara a saída e o tempo com a referência
ingênua. A rota sugerida não é aplicada explicitamente; portanto
registra uma observação JSONL, sem atribuir recompensa a essa rota
e sem alterar pesos. Rodar:
nim c -r -d:release examples/mini_ia_loop.nim [observacoes.jsonl].

Treinar dos logs: treinador offline em Nim puro
aceita logs rotulados e auditados de um projeto, separa treino e teste
cronologicamente e exporta somente um candidato ternário validado.
Observações sem ação aplicada não constituem rótulos de treinamento.

Mini IA: coleta em chamadas reais de matmul CPU

Para habilitar a coleta no aplicativo que usa TorchNim, compile-o
com -d:torchnimMiniIa. Cada matmul CPU concluído registra
dimensões reais, lote, contiguidade, bytes por elemento, CPUs lógicas,
tempo monotônico da operação (inclui construção do grafo, não a escrita
do log), caminho de execução externo (2D contíguo, lote contíguo ou
strided) e o regime sugerido pela mini IA. Não registra conteúdo
de tensores, gradientes ou dados do usuário. A sugestão não altera
kernels nem threads; não há aprendizado automático sem A/B real.

O log local mini_ia.observations.jsonl pode ser escolhido por
TORCHNIM_MINI_IA_OBSERVATIONS (vazio desativa) e limita-se a 16 MiB,
sem excluir dados anteriores. Os pesos existentes são lidos na primeira
observação da thread de TORCHNIM_MINI_IA_WEIGHTS (padrão
mini_ia.log). Uma falha de log não interrompe a operação. Sem a flag,
não há coleta nem I/O. CUDA não é instrumentado por este especialista
de CPU; isso evita confundir tempo de lançamento assíncrono com tempo
real de GPU.

nim c -r -d:release -d:torchnimMiniIa tests/test_matmul_observer.nim
```
