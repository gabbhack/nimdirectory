# weave devel API

Reference: [weave](https://nimble.eu.org/docs/weave/devel/) · source · 318 indexed declarations

Commit: b6255afa5816ee431dbf2f59cc6bc605d8d657b8 · Compiler: unknown · Coverage: 48%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/weave/state_machines/event_loop.nim(8, 8) Error: cannot open file: synthesis
```

## Declared requirements

```text
nim >= 1.2.0
synthesis
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [weave/config](https://nimble.eu.org/docs/weave/devel/m-e4a4b383e355.md): 25 declarations
- [weave/contexts](https://nimble.eu.org/docs/weave/devel/m-9faa386d085d.md): 38 declarations
- [weave/cross\_thread\_com/channels\_mpsc\_unbounded\_batch](https://nimble.eu.org/docs/weave/devel/m-c937ac17e788.md): 7 declarations
- [weave/cross\_thread\_com/channels\_spsc\_single](https://nimble.eu.org/docs/weave/devel/m-6b95574ba15d.md): 5 declarations
- [weave/cross\_thread\_com/channels\_spsc\_single\_ptr](https://nimble.eu.org/docs/weave/devel/m-980e9101a8d3.md): 6 declarations
- [weave/cross\_thread\_com/event\_notifiers](https://nimble.eu.org/docs/weave/devel/m-8ca8802612f1.md): 8 declarations
- [weave/cross\_thread\_com/flow\_events](https://nimble.eu.org/docs/weave/devel/m-669f9a1a138f.md): 12 declarations
- [weave/cross\_thread\_com/scoped\_barriers](https://nimble.eu.org/docs/weave/devel/m-5ea8bcc2b085.md): 8 declarations
- [weave/datatypes/binary\_worker\_trees](https://nimble.eu.org/docs/weave/devel/m-c7e7c6fc13e4.md): 7 declarations
- [weave/datatypes/bounded\_queues](https://nimble.eu.org/docs/weave/devel/m-20809f7e819a.md): 8 declarations
- [weave/datatypes/context\_global](https://nimble.eu.org/docs/weave/devel/m-dc6a8b500a4b.md): 3 declarations
- [weave/datatypes/context\_thread\_local](https://nimble.eu.org/docs/weave/devel/m-8599b4f2675a.md): 7 declarations
- [weave/datatypes/flowvars](https://nimble.eu.org/docs/weave/devel/m-527ae46cea1b.md): 13 declarations
- [weave/datatypes/prell\_deques](https://nimble.eu.org/docs/weave/devel/m-a5afbd210204.md): 12 declarations
- [weave/datatypes/sparsesets](https://nimble.eu.org/docs/weave/devel/m-bc8e0ce6351b.md): 11 declarations
- [weave/datatypes/sync\_types](https://nimble.eu.org/docs/weave/devel/m-c2f6628e28e1.md): 4 declarations
- [weave/executor](https://nimble.eu.org/docs/weave/devel/m-dd7354152ba7.md): 9 declarations
- [weave/instrumentation/contracts](https://nimble.eu.org/docs/weave/devel/m-c62569241fd1.md): 3 declarations
- [weave/instrumentation/loggers](https://nimble.eu.org/docs/weave/devel/m-007e5e6ce2f4.md): 1 declarations
- [weave/instrumentation/sanitizers](https://nimble.eu.org/docs/weave/devel/m-6324e78f8a6a.md): 3 declarations
- [weave/instrumentation/timers](https://nimble.eu.org/docs/weave/devel/m-caa27a493bab.md): 7 declarations
- [weave/loop\_splitting](https://nimble.eu.org/docs/weave/devel/m-54c098440a0a.md): 5 declarations
- [weave/memory/allocs](https://nimble.eu.org/docs/weave/devel/m-19af32d38daa.md): 10 declarations
- [weave/memory/lookaside\_lists](https://nimble.eu.org/docs/weave/devel/m-cf12d4fdc6c4.md): 8 declarations
- [weave/memory/memory\_pools](https://nimble.eu.org/docs/weave/devel/m-5cbc919ae339.md): 9 declarations
- [weave/memory/persistacks](https://nimble.eu.org/docs/weave/devel/m-375fb5da2bb0.md): 8 declarations
- [weave/parallel\_for](https://nimble.eu.org/docs/weave/devel/m-066e2ea5f9f8.md): 2 declarations
- [weave/parallel\_for\_staged](https://nimble.eu.org/docs/weave/devel/m-c3f5421a2020.md): 3 declarations
- [weave/parallel\_jobs](https://nimble.eu.org/docs/weave/devel/m-41bcdee107c3.md): 3 declarations
- [weave/parallel\_macros](https://nimble.eu.org/docs/weave/devel/m-c32d61d14806.md): 9 declarations
- [weave/parallel\_reduce](https://nimble.eu.org/docs/weave/devel/m-53b0f27f941e.md): 1 declarations
- [weave/parallel\_tasks](https://nimble.eu.org/docs/weave/devel/m-fe483cbe08b8.md): 3 declarations
- [weave/primitives/affinity\_posix](https://nimble.eu.org/docs/weave/devel/m-827b706d6048.md): 1 declarations
- [weave/primitives/affinity\_windows](https://nimble.eu.org/docs/weave/devel/m-f20e1c457774.md): 1 declarations
- [weave/primitives/barriers\_macos](https://nimble.eu.org/docs/weave/devel/m-5dbcd8539626.md): 7 declarations
- [weave/primitives/barriers\_windows](https://nimble.eu.org/docs/weave/devel/m-245af03b6c0f.md): 5 declarations
- [weave/primitives/compiler\_optimization\_hints](https://nimble.eu.org/docs/weave/devel/m-cdfaabe40291.md): 3 declarations
- [weave/primitives/futex\_linux](https://nimble.eu.org/docs/weave/devel/m-1bd96f0d1dea.md): 4 declarations
- [weave/primitives/futex\_windows](https://nimble.eu.org/docs/weave/devel/m-0b3e9cda0753.md): 4 declarations
- [weave/random/rng](https://nimble.eu.org/docs/weave/devel/m-ffafb2212169.md): 3 declarations
- [weave/runtime](https://nimble.eu.org/docs/weave/devel/m-58c9cd11775a.md): 6 declarations
- [weave/scheduler](https://nimble.eu.org/docs/weave/devel/m-b13929fb2fff.md): 4 declarations
- [weave/signals](https://nimble.eu.org/docs/weave/devel/m-5684ed09fab1.md): 2 declarations
- [weave/state\_machines/dispatch\_events](https://nimble.eu.org/docs/weave/devel/m-483c7aaf2d91.md): 3 declarations
- [weave/state\_machines/sync](https://nimble.eu.org/docs/weave/devel/m-458a781921ab.md): 1 declarations
- [weave/state\_machines/sync\_scope](https://nimble.eu.org/docs/weave/devel/m-b27faaafff92.md): 1 declarations
- [weave/targets](https://nimble.eu.org/docs/weave/devel/m-1d81b5079074.md): 1 declarations
- [weave/thieves](https://nimble.eu.org/docs/weave/devel/m-2e53ab8feebb.md): 6 declarations
- [weave/victims](https://nimble.eu.org/docs/weave/devel/m-fe85bd277785.md): 6 declarations
- [weave/workers](https://nimble.eu.org/docs/weave/devel/m-b351a60abb69.md): 2 declarations

## API diff

0.4.10 → devel: 0 added, 0 removed, 0 changed. [0.4.10](https://nimble.eu.org/docs/weave/0.4.10/index.md) → [devel](https://nimble.eu.org/docs/weave/devel/index.md)
