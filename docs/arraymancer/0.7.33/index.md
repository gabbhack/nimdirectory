# arraymancer 0.7.33 API

Reference: [arraymancer](https://nimble.eu.org/docs/arraymancer/0.7.33/) · source · 1201 indexed declarations

Commit: 873ac940bd5df50e1f7d587a91eeb7cf4ebf4a7e · Compiler: unknown · Coverage: 60%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/arraymancer/tensor.nim(15, 8) Error: cannot open file: nimblas
```

## Declared requirements

```text
nim >= 1.6.0
nimblas >= 0.3.1
nimlapack >= 0.3.1
nimcuda >= 0.2.0
nimcl >= 0.1.3
clblast >= 0.0.2
stb_image
zip
untar
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [arraymancer/autograd/autograd\_common](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f27db944f26d.md): 16 declarations
- [arraymancer/autograd/gates\_basic](https://nimble.eu.org/docs/arraymancer/0.7.33/m-4af6779d6d71.md): 6 declarations
- [arraymancer/autograd/gates\_blas](https://nimble.eu.org/docs/arraymancer/0.7.33/m-6386058c99dc.md): 2 declarations
- [arraymancer/autograd/gates\_hadamard](https://nimble.eu.org/docs/arraymancer/0.7.33/m-5883cb71a744.md): 2 declarations
- [arraymancer/autograd/gates\_reduce](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d2bd11d4fdbe.md): 5 declarations
- [arraymancer/autograd/gates\_shapeshifting\_concat\_split](https://nimble.eu.org/docs/arraymancer/0.7.33/m-6fbe45bc74a4.md): 3 declarations
- [arraymancer/autograd/gates\_shapeshifting\_views](https://nimble.eu.org/docs/arraymancer/0.7.33/m-43d31e9efc56.md): 5 declarations
- [arraymancer/datasets/imdb](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d82d3cd80fbc.md): 1 declarations
- [arraymancer/datasets/mnist](https://nimble.eu.org/docs/arraymancer/0.7.33/m-df53bd3fac93.md): 4 declarations
- [arraymancer/datasets/util](https://nimble.eu.org/docs/arraymancer/0.7.33/m-fd8b477ecb97.md): 2 declarations
- [arraymancer/io/io\_csv](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b7ddbc5bf792.md): 2 declarations
- [arraymancer/io/io\_hdf5](https://nimble.eu.org/docs/arraymancer/0.7.33/m-5bbae2b3b6d7.md): 6 declarations
- [arraymancer/io/io\_image](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d04771291d45.md): 3 declarations
- [arraymancer/io/io\_npy](https://nimble.eu.org/docs/arraymancer/0.7.33/m-0a47c7211647.md): 2 declarations
- [arraymancer/io/io\_stream\_readers](https://nimble.eu.org/docs/arraymancer/0.7.33/m-273205bae969.md): 13 declarations
- [arraymancer/laser/compiler\_optim\_hints](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a71af34a5d07.md): 6 declarations
- [arraymancer/laser/cpuinfo\_x86](https://nimble.eu.org/docs/arraymancer/0.7.33/m-8d0ce0329b43.md): 65 declarations
- [arraymancer/laser/dynamic\_stack\_arrays](https://nimble.eu.org/docs/arraymancer/0.7.33/m-be1ea1d5b69d.md): 30 declarations
- [arraymancer/laser/openmp](https://nimble.eu.org/docs/arraymancer/0.7.33/m-97935fc07e5c.md): 22 declarations
- [arraymancer/laser/primitives/matrix\_multiplication/gemm](https://nimble.eu.org/docs/arraymancer/0.7.33/m-87b00ff6854c.md): 3 declarations
- [arraymancer/laser/primitives/matrix\_multiplication/gemm\_packing](https://nimble.eu.org/docs/arraymancer/0.7.33/m-212df5d201ed.md): 2 declarations
- [arraymancer/laser/primitives/matrix\_multiplication/gemm\_prepacked](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f480c2621897.md): 7 declarations
- [arraymancer/laser/primitives/matrix\_multiplication/gemm\_tiling](https://nimble.eu.org/docs/arraymancer/0.7.33/m-2514c309f468.md): 14 declarations
- [arraymancer/laser/primitives/matrix\_multiplication/gemm\_ukernel\_dispatch](https://nimble.eu.org/docs/arraymancer/0.7.33/m-64e625c964f6.md): 2 declarations
- [arraymancer/laser/primitives/matrix\_multiplication/gemm\_ukernel\_generator](https://nimble.eu.org/docs/arraymancer/0.7.33/m-e833d1676215.md): 3 declarations
- [arraymancer/laser/primitives/matrix\_multiplication/gemm\_ukernel\_generic](https://nimble.eu.org/docs/arraymancer/0.7.33/m-5ad153f93209.md): 5 declarations
- [arraymancer/laser/primitives/matrix\_multiplication/gemm\_utils](https://nimble.eu.org/docs/arraymancer/0.7.33/m-fb13f5252a80.md): 7 declarations
- [arraymancer/laser/private/align\_unroller](https://nimble.eu.org/docs/arraymancer/0.7.33/m-ccfacc8b5be1.md): 2 declarations
- [arraymancer/laser/private/memory](https://nimble.eu.org/docs/arraymancer/0.7.33/m-1e0a16db85a7.md): 1 declarations
- [arraymancer/laser/private/nested\_containers](https://nimble.eu.org/docs/arraymancer/0.7.33/m-28f78ce74d9a.md): 4 declarations
- [arraymancer/laser/strided\_iteration/foreach](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a3b77b082095.md): 6 declarations
- [arraymancer/laser/strided\_iteration/foreach\_common](https://nimble.eu.org/docs/arraymancer/0.7.33/m-7e5a8a889652.md): 4 declarations
- [arraymancer/laser/strided\_iteration/foreach\_staged](https://nimble.eu.org/docs/arraymancer/0.7.33/m-90cef192cadd.md): 1 declarations
- [arraymancer/laser/tensor/datatypes](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b4f055804830.md): 25 declarations
- [arraymancer/laser/tensor/initialization](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d838e9350fd2.md): 22 declarations
- [arraymancer/linear\_algebra/algebra](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b0d6d2edd461.md): 2 declarations
- [arraymancer/linear\_algebra/decomposition](https://nimble.eu.org/docs/arraymancer/0.7.33/m-89af19b1d3b4.md): 6 declarations
- [arraymancer/linear\_algebra/decomposition\_rand](https://nimble.eu.org/docs/arraymancer/0.7.33/m-db09f2c1ed66.md): 1 declarations
- [arraymancer/linear\_algebra/helpers/auxiliary\_blas](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b89731572bee.md): 2 declarations
- [arraymancer/linear\_algebra/helpers/auxiliary\_lapack](https://nimble.eu.org/docs/arraymancer/0.7.33/m-e717f8ebc51b.md): 3 declarations
- [arraymancer/linear\_algebra/helpers/decomposition\_lapack](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d3deb765d046.md): 6 declarations
- [arraymancer/linear\_algebra/helpers/init\_colmajor](https://nimble.eu.org/docs/arraymancer/0.7.33/m-4fe78c205919.md): 1 declarations
- [arraymancer/linear\_algebra/helpers/least\_squares\_lapack](https://nimble.eu.org/docs/arraymancer/0.7.33/m-13679c881dc1.md): 1 declarations
- [arraymancer/linear\_algebra/helpers/overload](https://nimble.eu.org/docs/arraymancer/0.7.33/m-1c7e8e9cfbd2.md): 1 declarations
- [arraymancer/linear\_algebra/helpers/solve\_lapack](https://nimble.eu.org/docs/arraymancer/0.7.33/m-826b04fd1346.md): 1 declarations
- [arraymancer/linear\_algebra/helpers/triangular](https://nimble.eu.org/docs/arraymancer/0.7.33/m-de562356d13f.md): 4 declarations
- [arraymancer/linear\_algebra/least\_squares](https://nimble.eu.org/docs/arraymancer/0.7.33/m-faf69529ec11.md): 1 declarations
- [arraymancer/linear\_algebra/linear\_systems](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f41e3773669c.md): 2 declarations
- [arraymancer/linear\_algebra/special\_matrices](https://nimble.eu.org/docs/arraymancer/0.7.33/m-ecd9a34894b4.md): 23 declarations
- [arraymancer/math\_ops\_fusion/math\_ops\_fusion](https://nimble.eu.org/docs/arraymancer/0.7.33/m-1d948edbbaad.md): 4 declarations
- [arraymancer/ml/clustering/dbscan](https://nimble.eu.org/docs/arraymancer/0.7.33/m-6fdb3c82b2e7.md): 1 declarations
- [arraymancer/ml/clustering/kmeans](https://nimble.eu.org/docs/arraymancer/0.7.33/m-8b6f7efbe25e.md): 2 declarations
- [arraymancer/ml/dimensionality\_reduction/pca](https://nimble.eu.org/docs/arraymancer/0.7.33/m-46f2cec908d4.md): 4 declarations
- [arraymancer/ml/metrics/accuracy\_score](https://nimble.eu.org/docs/arraymancer/0.7.33/m-ee54effe5657.md): 1 declarations
- [arraymancer/ml/metrics/common\_error\_functions](https://nimble.eu.org/docs/arraymancer/0.7.33/m-bb5684e1934d.md): 10 declarations
- [arraymancer/nlp/tokenizers](https://nimble.eu.org/docs/arraymancer/0.7.33/m-68f2204a4620.md): 1 declarations
- [arraymancer/nn\_primitives/backend/cudnn](https://nimble.eu.org/docs/arraymancer/0.7.33/m-ffcd50d1649d.md): 3 declarations
- [arraymancer/nn\_primitives/backend/cudnn\_conv\_interface](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a463a32fafd6.md): 9 declarations
- [arraymancer/nn\_primitives/backend/nnpack](https://nimble.eu.org/docs/arraymancer/0.7.33/m-61269c737938.md): 26 declarations
- [arraymancer/nn\_primitives/backend/nnpack\_interface](https://nimble.eu.org/docs/arraymancer/0.7.33/m-aae26678424b.md): 2 declarations
- [arraymancer/nn\_primitives/fallback/conv](https://nimble.eu.org/docs/arraymancer/0.7.33/m-81605cc225e6.md): 4 declarations
- [arraymancer/nn\_primitives/nnp\_activation](https://nimble.eu.org/docs/arraymancer/0.7.33/m-50c12f1f5d72.md): 9 declarations
- [arraymancer/nn\_primitives/nnp\_conv2d\_cudnn](https://nimble.eu.org/docs/arraymancer/0.7.33/m-7f7e26d8021f.md): 2 declarations
- [arraymancer/nn\_primitives/nnp\_convolution](https://nimble.eu.org/docs/arraymancer/0.7.33/m-048c061dc8f1.md): 3 declarations
- [arraymancer/nn\_primitives/nnp\_embedding](https://nimble.eu.org/docs/arraymancer/0.7.33/m-2e8a014b0411.md): 2 declarations
- [arraymancer/nn\_primitives/nnp\_gru](https://nimble.eu.org/docs/arraymancer/0.7.33/m-eb6076234230.md): 6 declarations
- [arraymancer/nn\_primitives/nnp\_linear](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f6971c7ec780.md): 4 declarations
- [arraymancer/nn\_primitives/nnp\_maxpooling](https://nimble.eu.org/docs/arraymancer/0.7.33/m-478f1f67fc73.md): 2 declarations
- [arraymancer/nn\_primitives/nnp\_numerical\_gradient](https://nimble.eu.org/docs/arraymancer/0.7.33/m-42f52859903d.md): 2 declarations
- [arraymancer/nn\_primitives/nnp\_sigmoid\_cross\_entropy](https://nimble.eu.org/docs/arraymancer/0.7.33/m-89bd13c74e51.md): 2 declarations
- [arraymancer/nn\_primitives/nnp\_softmax](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d8e6320221e4.md): 1 declarations
- [arraymancer/nn\_primitives/nnp\_softmax\_cross\_entropy](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c1b35db0e9db.md): 4 declarations
- [arraymancer/nn\_primitives/private/p\_activation](https://nimble.eu.org/docs/arraymancer/0.7.33/m-5a3c8480c943.md): 1 declarations
- [arraymancer/nn\_primitives/private/p\_logsumexp](https://nimble.eu.org/docs/arraymancer/0.7.33/m-ac6e30213ad0.md): 4 declarations
- [arraymancer/nn\_primitives/private/p\_nnp\_checks](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a935a47740e1.md): 1 declarations
- [arraymancer/nn\_primitives/private/p\_nnp\_types](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c765bbb11219.md): 4 declarations
- [arraymancer/nn/activation/relu](https://nimble.eu.org/docs/arraymancer/0.7.33/m-aba8257721d2.md): 2 declarations
- [arraymancer/nn/activation/sigmoid](https://nimble.eu.org/docs/arraymancer/0.7.33/m-57bec1286e45.md): 2 declarations
- [arraymancer/nn/activation/softmax](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b74ae513f5a6.md): 2 declarations
- [arraymancer/nn/activation/tanh](https://nimble.eu.org/docs/arraymancer/0.7.33/m-bccef34eaee9.md): 2 declarations
- [arraymancer/nn/init](https://nimble.eu.org/docs/arraymancer/0.7.33/m-3df68841fb1d.md): 6 declarations
- [arraymancer/nn/layers/conv2D](https://nimble.eu.org/docs/arraymancer/0.7.33/m-49b17e7494dd.md): 7 declarations
- [arraymancer/nn/layers/embedding](https://nimble.eu.org/docs/arraymancer/0.7.33/m-3ec905d1f816.md): 7 declarations
- [arraymancer/nn/layers/flatten](https://nimble.eu.org/docs/arraymancer/0.7.33/m-77a40d535188.md): 5 declarations
- [arraymancer/nn/layers/gcn](https://nimble.eu.org/docs/arraymancer/0.7.33/m-2e7394e53836.md): 7 declarations
- [arraymancer/nn/layers/gru](https://nimble.eu.org/docs/arraymancer/0.7.33/m-38cf1f181b61.md): 5 declarations
- [arraymancer/nn/layers/linear](https://nimble.eu.org/docs/arraymancer/0.7.33/m-394b320640ed.md): 7 declarations
- [arraymancer/nn/layers/maxpool2D](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c2e14e68af08.md): 7 declarations
- [arraymancer/nn/loss/cross\_entropy\_losses](https://nimble.eu.org/docs/arraymancer/0.7.33/m-744b58b4a972.md): 2 declarations
- [arraymancer/nn/loss/mean\_square\_error\_loss](https://nimble.eu.org/docs/arraymancer/0.7.33/m-dad9ed3b776c.md): 2 declarations
- [arraymancer/nn/nn\_dsl](https://nimble.eu.org/docs/arraymancer/0.7.33/m-0c5dbb38e24c.md): 1 declarations
- [arraymancer/nn/optimizers/optimizers](https://nimble.eu.org/docs/arraymancer/0.7.33/m-9231c36e73bc.md): 15 declarations
- [arraymancer/private/ast\_utils](https://nimble.eu.org/docs/arraymancer/0.7.33/m-630d328954fa.md): 10 declarations
- [arraymancer/private/deprecate](https://nimble.eu.org/docs/arraymancer/0.7.33/m-7a92958ae037.md): 1 declarations
- [arraymancer/private/functional](https://nimble.eu.org/docs/arraymancer/0.7.33/m-66eece969b92.md): 1 declarations
- [arraymancer/spatial/distances](https://nimble.eu.org/docs/arraymancer/0.7.33/m-deaa9b4d7c4d.md): 12 declarations
- [arraymancer/spatial/kdtree](https://nimble.eu.org/docs/arraymancer/0.7.33/m-723897389a53.md): 8 declarations
- [arraymancer/spatial/neighbors](https://nimble.eu.org/docs/arraymancer/0.7.33/m-50a8ee83f17b.md): 1 declarations
- [arraymancer/spatial/tensor\_compare\_helper](https://nimble.eu.org/docs/arraymancer/0.7.33/m-7c59bdc1b6b2.md): 1 declarations
- [arraymancer/stats/distributions](https://nimble.eu.org/docs/arraymancer/0.7.33/m-0cd5e27d7c48.md): 6 declarations
- [arraymancer/stats/kde](https://nimble.eu.org/docs/arraymancer/0.7.33/m-37de9d57ff5a.md): 6 declarations
- [arraymancer/stats/stats](https://nimble.eu.org/docs/arraymancer/0.7.33/m-0f2747739fa3.md): 1 declarations
- [arraymancer/tensor/accessors](https://nimble.eu.org/docs/arraymancer/0.7.33/m-25f04d0de2bf.md): 32 declarations
- [arraymancer/tensor/accessors\_macros\_read](https://nimble.eu.org/docs/arraymancer/0.7.33/m-e8030d4be94c.md): 1 declarations
- [arraymancer/tensor/accessors\_macros\_syntax](https://nimble.eu.org/docs/arraymancer/0.7.33/m-865e0f39ecfa.md): 22 declarations
- [arraymancer/tensor/accessors\_macros\_write](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f78c41b298dd.md): 2 declarations
- [arraymancer/tensor/aggregate](https://nimble.eu.org/docs/arraymancer/0.7.33/m-ddd851c746b4.md): 32 declarations
- [arraymancer/tensor/algorithms](https://nimble.eu.org/docs/arraymancer/0.7.33/m-957aed7d7519.md): 10 declarations
- [arraymancer/tensor/backend/blis\_api](https://nimble.eu.org/docs/arraymancer/0.7.33/m-8cc8a72a826c.md): 6 declarations
- [arraymancer/tensor/backend/cublas](https://nimble.eu.org/docs/arraymancer/0.7.33/m-4a222b59b9ac.md): 8 declarations
- [arraymancer/tensor/backend/cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-70e683e890a2.md): 4 declarations
- [arraymancer/tensor/backend/cuda\_global\_state](https://nimble.eu.org/docs/arraymancer/0.7.33/m-cfc6854dbed4.md): 2 declarations
- [arraymancer/tensor/backend/global\_config](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f2049d39edf1.md): 5 declarations
- [arraymancer/tensor/backend/memory\_optimization\_hints](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f4d75ba3866b.md): 2 declarations
- [arraymancer/tensor/backend/opencl\_backend](https://nimble.eu.org/docs/arraymancer/0.7.33/m-49e0122b7710.md): 7 declarations
- [arraymancer/tensor/backend/openmp](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c17974e23274.md): 4 declarations
- [arraymancer/tensor/bitops\_functions](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b4a9813977b4.md): 15 declarations
- [arraymancer/tensor/complex](https://nimble.eu.org/docs/arraymancer/0.7.33/m-7bde45805983.md): 11 declarations
- [arraymancer/tensor/data\_structure](https://nimble.eu.org/docs/arraymancer/0.7.33/m-5b1756e2e3ed.md): 20 declarations
- [arraymancer/tensor/display](https://nimble.eu.org/docs/arraymancer/0.7.33/m-e93fce5754e1.md): 6 declarations
- [arraymancer/tensor/display\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-7cca02992166.md): 2 declarations
- [arraymancer/tensor/einsum](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d4d3baeb4856.md): 1 declarations
- [arraymancer/tensor/exporting](https://nimble.eu.org/docs/arraymancer/0.7.33/m-4caded532fa5.md): 8 declarations
- [arraymancer/tensor/fallback/legacy/blas\_l3\_gemm](https://nimble.eu.org/docs/arraymancer/0.7.33/m-94b51ba7558c.md): 1 declarations
- [arraymancer/tensor/fallback/naive\_l2\_gemv](https://nimble.eu.org/docs/arraymancer/0.7.33/m-ee5fdf4da6af.md): 1 declarations
- [arraymancer/tensor/filling\_data](https://nimble.eu.org/docs/arraymancer/0.7.33/m-65b53b08881d.md): 1 declarations
- [arraymancer/tensor/higher\_order\_applymap](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f9184be74930.md): 15 declarations
- [arraymancer/tensor/higher\_order\_foldreduce](https://nimble.eu.org/docs/arraymancer/0.7.33/m-bc61ee53f054.md): 8 declarations
- [arraymancer/tensor/init\_copy\_cpu](https://nimble.eu.org/docs/arraymancer/0.7.33/m-0edf62f062b2.md): 1 declarations
- [arraymancer/tensor/init\_copy\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-2aa227c34cbc.md): 1 declarations
- [arraymancer/tensor/init\_cpu](https://nimble.eu.org/docs/arraymancer/0.7.33/m-88c2b0a5b7f8.md): 23 declarations
- [arraymancer/tensor/init\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c318c3e342e9.md): 4 declarations
- [arraymancer/tensor/init\_opencl](https://nimble.eu.org/docs/arraymancer/0.7.33/m-d008acb9eda1.md): 4 declarations
- [arraymancer/tensor/lapack](https://nimble.eu.org/docs/arraymancer/0.7.33/m-13e8e9732120.md): 1 declarations
- [arraymancer/tensor/math\_functions](https://nimble.eu.org/docs/arraymancer/0.7.33/m-2f33ab3c676a.md): 42 declarations
- [arraymancer/tensor/operators\_blas\_l1](https://nimble.eu.org/docs/arraymancer/0.7.33/m-f4b167105a1d.md): 19 declarations
- [arraymancer/tensor/operators\_blas\_l1\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-69df8672a0da.md): 10 declarations
- [arraymancer/tensor/operators\_blas\_l2l3](https://nimble.eu.org/docs/arraymancer/0.7.33/m-cc308ba4f168.md): 7 declarations
- [arraymancer/tensor/operators\_blas\_l2l3\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-94722e31b603.md): 1 declarations
- [arraymancer/tensor/operators\_blas\_l2l3\_opencl](https://nimble.eu.org/docs/arraymancer/0.7.33/m-9dc92c87020c.md): 1 declarations
- [arraymancer/tensor/operators\_broadcasted](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a997af9f358b.md): 39 declarations
- [arraymancer/tensor/operators\_broadcasted\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c4f4d93bd046.md): 15 declarations
- [arraymancer/tensor/operators\_broadcasted\_opencl](https://nimble.eu.org/docs/arraymancer/0.7.33/m-492d17c98069.md): 4 declarations
- [arraymancer/tensor/operators\_comparison](https://nimble.eu.org/docs/arraymancer/0.7.33/m-7882f21c223d.md): 21 declarations
- [arraymancer/tensor/operators\_logical](https://nimble.eu.org/docs/arraymancer/0.7.33/m-819aaee9e052.md): 4 declarations
- [arraymancer/tensor/optim\_ops\_fusion](https://nimble.eu.org/docs/arraymancer/0.7.33/m-085064356e3d.md): 4 declarations
- [arraymancer/tensor/private/p\_accessors](https://nimble.eu.org/docs/arraymancer/0.7.33/m-89e74595d5dd.md): 19 declarations
- [arraymancer/tensor/private/p\_accessors\_macros\_desugar](https://nimble.eu.org/docs/arraymancer/0.7.33/m-dacd19dbe335.md): 1 declarations
- [arraymancer/tensor/private/p\_accessors\_macros\_read](https://nimble.eu.org/docs/arraymancer/0.7.33/m-5898a53d8d68.md): 10 declarations
- [arraymancer/tensor/private/p\_accessors\_macros\_write](https://nimble.eu.org/docs/arraymancer/0.7.33/m-1b651801d612.md): 15 declarations
- [arraymancer/tensor/private/p\_checks](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c9adb831e9ae.md): 17 declarations
- [arraymancer/tensor/private/p\_checks\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-6bde2ea2fc98.md): 1 declarations
- [arraymancer/tensor/private/p\_checks\_opencl](https://nimble.eu.org/docs/arraymancer/0.7.33/m-3e7ba1735b29.md): 1 declarations
- [arraymancer/tensor/private/p\_complex](https://nimble.eu.org/docs/arraymancer/0.7.33/m-b0c6f0b88432.md): 5 declarations
- [arraymancer/tensor/private/p\_display](https://nimble.eu.org/docs/arraymancer/0.7.33/m-87e6064b8ccc.md): 6 declarations
- [arraymancer/tensor/private/p\_empty\_tensors](https://nimble.eu.org/docs/arraymancer/0.7.33/m-76c59b26928e.md): 2 declarations
- [arraymancer/tensor/private/p\_init\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-33130e1f5bef.md): 2 declarations
- [arraymancer/tensor/private/p\_init\_opencl](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a36d62f9ef55.md): 2 declarations
- [arraymancer/tensor/private/p\_kernels\_interface\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-81a602195aa0.md): 10 declarations
- [arraymancer/tensor/private/p\_kernels\_interface\_opencl](https://nimble.eu.org/docs/arraymancer/0.7.33/m-5ad55c42f1e2.md): 4 declarations
- [arraymancer/tensor/private/p\_operator\_blas\_l2l3](https://nimble.eu.org/docs/arraymancer/0.7.33/m-70f2d4f7cdf1.md): 3 declarations
- [arraymancer/tensor/private/p\_shapeshifting](https://nimble.eu.org/docs/arraymancer/0.7.33/m-8ffba77ebaea.md): 12 declarations
- [arraymancer/tensor/selectors](https://nimble.eu.org/docs/arraymancer/0.7.33/m-552825ad58bc.md): 21 declarations
- [arraymancer/tensor/shapeshifting](https://nimble.eu.org/docs/arraymancer/0.7.33/m-268ff30772aa.md): 31 declarations
- [arraymancer/tensor/shapeshifting\_cuda](https://nimble.eu.org/docs/arraymancer/0.7.33/m-a9c1ec083c8e.md): 8 declarations
- [arraymancer/tensor/shapeshifting\_opencl](https://nimble.eu.org/docs/arraymancer/0.7.33/m-527b5c2c6e98.md): 1 declarations
- [arraymancer/tensor/syntactic\_sugar](https://nimble.eu.org/docs/arraymancer/0.7.33/m-c713cbbd9ffb.md): 2 declarations
- [arraymancer/tensor/ufunc](https://nimble.eu.org/docs/arraymancer/0.7.33/m-5634e450f375.md): 4 declarations

## API diff

0.7.32 → 0.7.33: 24 added, 0 removed, 3 changed. [0.7.32](https://nimble.eu.org/docs/arraymancer/0.7.32/index.md) → [0.7.33](https://nimble.eu.org/docs/arraymancer/0.7.33/index.md)

```diff
- requires nim >= 1.0.0
- requires nimblas >= 0.3.0
- requires nimlapack >= 0.3.0
- requires nimcuda >= 0.1.4
+ requires nim >= 1.6.0
+ requires nimblas >= 0.3.1
+ requires nimlapack >= 0.3.1
+ requires nimcuda >= 0.2.0
- src/arraymancer/tensor/display.nim: proc pretty[T](t: Tensor[T], precision = -1): string
+ src/arraymancer/tensor/display.nim: proc pretty[T](t: Tensor[T], precision: int = -1, showHeader: static bool = true): string
- src/arraymancer/tensor/private/p_display.nim: func disp2d[T](t: Tensor[T], alignBy = 6, alignSpacing = 3, precision = -1): string
+ src/arraymancer/tensor/private/p_display.nim: func disp2d[T](t: Tensor[T], alignBy = 6, alignSpacing = 3, precision = -1, specifier: static string = ""): string
- src/arraymancer/tensor/private/p_display.nim: proc prettyImpl[T](t: Tensor[T], inputRank = 0, alignBy = 0, alignSpacing = 4, precision = -1): string
+ src/arraymancer/tensor/private/p_display.nim: proc prettyImpl[T]( t: Tensor[T], precision: int, specifier: static string): string
+ src/arraymancer/tensor/bitops_functions.nim: proc `shr`[T1, T2: SomeInteger](t: Tensor[T1], value: T2): Tensor[T1] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc `shr`[T1, T2: SomeInteger](value: T1, t: Tensor[T2]): Tensor[T2] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc `shr`[T: SomeInteger](t1, t2: Tensor[T]): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc `shl`[T1, T2: SomeInteger](t: Tensor[T1], value: T2): Tensor[T1] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc `shl`[T1, T2: SomeInteger](value: T1, t: Tensor[T2]): Tensor[T2] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc `shl`[T: SomeInteger](t1, t2: Tensor[T]): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitand[T](t: Tensor[T], value: T): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitand[T](value: T, t: Tensor[T]): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitand[T](t1, t2: Tensor[T]): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitor[T](t: Tensor[T], value: T): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitor[T](value: T, t: Tensor[T]): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitor[T](t1, t2: Tensor[T]): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitxor[T](t: Tensor[T], value: T): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitxor[T](value: T, t: Tensor[T]): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/bitops_functions.nim: proc bitxor[T](t1, t2: Tensor[T]): Tensor[T] {.noinit.}
+ src/arraymancer/tensor/display.nim: proc pretty[T](t: Tensor[T], specifier: static string = ""): string
+ src/arraymancer/tensor/display.nim: proc `$$`[T](t: Tensor[T]): string
+ src/arraymancer/tensor/display.nim: proc `$<>`[T](t: Tensor[T]): string
+ src/arraymancer/tensor/display.nim: proc formatValue[T](result: var string, t: Tensor[T], specifier: static string)
+ src/arraymancer/tensor/private/p_accessors.nim: template stridedIterationLoop(strider: IterKind, data, t, iter_offset, iter_size, prev_d, last_d: typed)
+ src/arraymancer/tensor/private/p_display.nim: func dispElement[T](value: T, precision = -1, specifier: static string = ""): string
+ src/arraymancer/tensor/private/p_display.nim: proc dispTensorAsTable[T](t: Tensor[T], inputRank = 0, alignBy = 0, alignSpacing = 4, precision = -1, specifier: static string = ""): string
+ src/arraymancer/tensor/private/p_display.nim: proc dispTensorAsSingleLineArray[T](t: Tensor[T], precision = -1, indentSpacing = 0, specifier: static string = "", sep = ", ", rowSep = "", showHeader = true
+ src/arraymancer/tensor/private/p_display.nim: proc dispTensorAsArray[T](t: Tensor[T], precision = -1, specifier: static string = "", showHeader = true): string
```
