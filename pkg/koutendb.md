# koutendb

> Locality-aware NoSQL document/vector database built around rings and orbit-inspired retrieval.

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/koutendb.html)

[Repository](https://github.com/puffball1567/koutendb) · [Manifest](https://github.com/puffball1567/koutendb/blob/HEAD/koutendb.nimble) · [External documentation](https://puffball1567.github.io/koutendb/)

## Installation

Nimble: `nimble install koutendb` · Atlas: `atlas use koutendb`

## Metadata

- License: Apache-2.0
- Owner: puffball1567
- Author: puffball1567
- Aliases: rochedb
- Stable release: v0.15.2
- Latest tag: v0.15.2
- Development manifest: 0.15.2
- Pre-release: v0.3.0
- Requires Nim: >= 2.0.0
- Last commit date: 2026-11-11
- Stars: 21
- Documentation: external

Tags: [database](https://nimble.eu.org/categories/database.md), [nosql](https://nimble.eu.org/categories/nosql.md), [document-store](https://nimble.eu.org/categories/document-store.md), [vector](https://nimble.eu.org/categories/vector.md), [cli](https://nimble.eu.org/categories/cli.md), [storage](https://nimble.eu.org/categories/storage.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)
- [nimsodium >= 0.2.0](https://nimble.eu.org/pkg/nimsodium.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/koutendb/dependents.json)

## API and examples

[README examples (5)](https://nimble.eu.org/examples/koutendb.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/koutendb.json) · [versions](https://nimble.eu.org/api/v1/packages/koutendb/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/koutendb/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/koutendb/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/koutendb/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/koutendb/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=koutendb,nimyottadb,njsdb,simpledb)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[koutendb](https://nimble.eu.org/pkg/koutendb.md) | Selected | v0.15.2 | >= 2.0.0 | Apache-2.0 | 2026-11-11 | 0
[nimyottadb](https://nimble.eu.org/pkg/nimyottadb.md) | #database | v0.5.4 | >= 2.2.4 | MIT | 2026-12-19 | 0
[njsdb](https://nimble.eu.org/pkg/njsdb.md) | #database | — | >= 2.0.0 | MIT | 2026-05-03 | 0
[simpledb](https://nimble.eu.org/pkg/simpledb.md) | #database | v0.1.2 | >= 2.0.0 | MIT | 2025-08-30 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/puffball1567/koutendb/blob/HEAD/README.md)

```text
KoutenDB: A Locality-First Database for RAG, AI Retrieval, and Related Data

KoutenDB is a locality-first document and vector database. It lets an
application place related data into explicit ring coordinates, then retrieves
the bounded nearby working set before vector ranking, filtering, reranking, or
LLM context construction.

The result is a database designed to reduce the records, bytes, candidate
memory, and tokens a request must process. KoutenDB is useful for RAG and AI
retrieval, but it is equally suited to tenant-scoped web systems, user detail
pages, product data, application state, and any service where related data is
known before a read begins.

Reduce RAG Search Space, Candidate Memory, and Token Use

KoutenDB's core claim is direct: do not rank, transfer, or send unrelated data
downstream when the application already knows the relevant locality. A ring
is a first-stage retrieval boundary, not merely a collection name or a filter
applied after a broad search.

Included, reproducible benchmarks show the effect of selecting the correct ring
before exact retrieval:

Workload | Result

100-ring working-set benchmark | scanned records/query 10,000 -> 100 (99% reduction)

100-ring memory-pressure benchmark | candidate memory/query 93.079 MiB -> 0.931 MiB (99% reduction)

synthetic RAG benchmark | recall 1.000, scanned/query 8,000 -> 1,000, estimated tokens/query 3,955 -> 657

generated AI/RAG JSONL case study | recall 1.000, scanned/query 400 -> 40, estimated tokens/query 615.2 -> 231.6

KoutenDB does not try to scan an entire corpus faster. It is built to make total
corpus size matter less when the request can name a meaningful scope such as a
tenant, repository, product, language, version, region, user, or document
family.

Measured Answer Quality, CPU Cost, and RAG Energy

Smaller working sets can reduce the energy and computation needed per answer.
The optional experiments now include measured RAG energy and trained internal
memory models that read learned latent vectors from KoutenDB rings:

Experiment | Observed result

Warm RAG pipeline, 100 held-out questions | CPU package energy/request 4.2715 → 3.7213 J (12.9% lower); token F1 0.571 → 0.582

Trained ring memory, three synthetic worlds | 100% single-fact accuracy; 99.28% held-out fact-comparison accuracy versus 93.29% for the matched dense baseline

Trained 10 MiB knowledge layer | Whole-model CPU time 6.005 → 5.314 ms/question (11.5% lower on the release-core recheck); ring accuracy 100% for facts and 99.61% for comparisons

The RAG energy result combines automatic ring routing and context compaction.
The additional ring-specific energy gain over an equally compact global control
was not established. The internal-memory result is a limited synthetic CPU
experiment; its electricity use has not been measured, and its dense baseline
was not tuned to full convergence. These are promising, scoped results rather
than a general LLM or data-center energy claim.

See RAG Energy,
Trained Memory Answer Quality, and the
Recorded Evidence for controls,
limitations and reproduction commands. Model weights and downloaded corpora are
not included in the repository.

The optional product-key ring router also reduces
the work of selecting rings inside the learned-memory model. It uses structured
representatives and bounded candidate combinations; its matched training and
CPU benchmark reports accuracy separately from routing cost and measured energy.
Batched latent aggregation also lowers whole-model CPU time by 16.4% for
the unchanged flat-router prototype in a controlled recheck, with its measured
answer accuracy preserved. Electricity use remains unmeasured for this feature.

Retrieve Related Data Without Join Shaping

Related records can be stored as nearby subrings and read as one bounded bundle.
This lets an endpoint state the shape it needs directly: one profile, a few
addresses, recent orders, and recent notifications, each with its own limit and
sort direction.

kouten get --ring=users/<id> \
  --subring=profile,addresses,career,preferences,orders,notifications \
  --subring-limit=profile:1,addresses:3,career:2,preferences:1,orders:10,notifications:5 \
  --subring-rsort=orders:time,notifications:time

In the included 1,050,000-record related-data benchmark, this KoutenDB subring
bundle read measured 196.859 us. The same logical result measured 515 us
through six indexed PostgreSQL queries and 236 us through a PostgreSQL JSON
aggregate query. The detailed workload, data shape, and reproduction helper are
documented in Benchmark Comparison.

Verified 72-Hour Strong-Durability Cluster Operation

KoutenDB v0.12.0 completed a 72-hour local three-node, disk-backed,
strong-durability run with 4,213,187 mixed operations and zero client
errors. After shutdown, all source stores and generation checkpoints passed
verification, restored stores matched the source data exactly, and every
cluster queue converged to zero.

See 72-Hour Soak Testing for the full workload,
operation counts, latency telemetry, recovery checks, and scope, or read the
v0.12.0 Release Notes for the release summary.

How Locality-First Retrieval Works

An application, import rule, or operator assigns a record to a meaningful
ring. That placement becomes part of the read plan. A retrieval can therefore
start from the known local scope, then apply exact vector ranking, structured
filters, projections, limits, and sorting only to eligible nearby data.

This differs from treating placement as an internal storage detail. In KoutenDB,
locality can also align authorization boundaries, dump units, migration units,
and application routing. The name comes from the Japanese word "kouten" (公転),
meaning orbital revolution: placement, rings, and orbit-inspired coordinates are
part of the data model rather than an afterthought.

Writes are intentionally light. A human, application, or import rule places data
into a ring. Reads use ring hierarchy, nearby subrings, retrieval profiles, 
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/koutendb/context.md)
