# refresher

> Background jobs for Nim 2, inspired by .NET's Hangfire. Supports PostgreSQL, MySQL/MariaDB or in-memory with a web dashboard

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/refresher.html)

[Repository](https://gitlab.com/aceoflaguna/refresher) · [Manifest](https://gitlab.com/aceoflaguna/refresher/-/blob/HEAD/refresher.nimble) · [External documentation](https://gitlab.com/aceoflaguna/refresher/-/blob/main/DOCS.md)

## Installation

Nimble: `nimble install refresher` · Atlas: `atlas use refresher`

## Metadata

- License: MIT
- Owner: aceoflaguna
- Author: Refresher contributors
- Development manifest: 0.1.0
- Requires Nim: >= 2.0.0
- Documentation: external

Tags: [scheduler](https://nimble.eu.org/categories/scheduler.md), [task](https://nimble.eu.org/categories/task.md), [job](https://nimble.eu.org/categories/job.md), [background](https://nimble.eu.org/categories/background.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/refresher/dependents.json)

## API and examples

[README examples (5)](https://nimble.eu.org/examples/refresher.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/refresher.json) · [versions](https://nimble.eu.org/api/v1/packages/refresher/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/refresher/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/refresher/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/refresher/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/refresher/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=refresher,taskman,metronome,schedules)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[refresher](https://nimble.eu.org/pkg/refresher.md) | Selected | — | >= 2.0.0 | MIT | — | 0
[taskman](https://nimble.eu.org/pkg/taskman.md) | #scheduler | — | >= 2.2.4 | MIT | 2026-11-19 | 0
[metronome](https://nimble.eu.org/pkg/metronome.md) | #scheduler | v0.5.2 | >= 2.2.10 | MIT | 2026-10-26 | 0
[schedules](https://nimble.eu.org/pkg/schedules.md) | #scheduler | v0.2.0 | >= 1.0.0 | MIT | 2021-07-23 | 1

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://gitlab.com/aceoflaguna/refresher/-/blob/HEAD/README.md)

```text
Refresher

Background jobs for Nim 2, in the spirit of .NET's Hangfire: fire-and-forget,
delayed, recurring and continuation jobs, automatic retries with back-off,
priority queues, middleware, persistence (PostgreSQL, MySQL/MariaDB or in-memory), and a web
dashboard. No Nim dependencies beyond the standard library; the database client libraries
are loaded at run time.

import std/times
import refresher

type EmailArgs = object
  to, subject: string

let storage  = newMemoryStorage("jobs.json")       # snapshot file: survives restarts
let registry = newJobRegistry()

# 1. Define job types (typed arguments travel as JSON)
let sendEmail = registry.define("sendEmail", proc(ctx: JobContext, a: EmailArgs) =
  ctx.log("sending to " & a.to)
  # ... raise on failure and Refresher retries with back-off ...
)

# 2. Create jobs from anywhere
let client = newClient(storage)
let id = client.enqueue(sendEmail, EmailArgs(to: "ada@example.com", subject: "Hi"))
discard client.schedule(sendEmail, EmailArgs(to: "later@example.com", subject: "Hi"),
                        initDuration(minutes = 5))
discard client.continueWith(id, sendEmail, EmailArgs(to: "boss@example.com", subject: "Done"))
client.addOrUpdateRecurring("digest", "0 8 * * *", sendEmail,
                            EmailArgs(to: "team@example.com", subject: "Digest"))

# 3. Run workers (+ optional dashboard)
let server = newServer(storage, registry, serverOptions(workerCount = 4))
server.start()
let dash = startDashboard(storage, dashboardOptions(port = 8080))

Compile with --mm:atomicArc (see Threading). Run
nim c -r examples/demo.nim for a complete tour with the dashboard.

Hangfire to Refresher

Hangfire | Refresher

BackgroundJob.Enqueue(() => ...) | client.enqueue(def, args)

BackgroundJob.Schedule(..., TimeSpan) | client.schedule(def, args, duration) / scheduleAt

RecurringJob.AddOrUpdate(id, ..., cron) | client.addOrUpdateRecurring(id, cron, def, args)

RecurringJob.Trigger / RemoveIfExists | client.triggerRecurring(id) / removeRecurring(id)

BackgroundJob.ContinueJobWith(id, ...) | client.continueWith(id, def, args, mode)

BackgroundJob.Delete / Requeue | client.delete(id) / client.requeue(id)

[AutomaticRetry(Attempts = n)] | define(..., maxAttempts = n) or JobOptions(maxAttempts: n)

[Queue("critical")] | define(..., queue = "critical"); server queues = @["critical", "default"]

IServerFilter | server.use(middleware)

PerformContext | JobContext (jobId, attempt, log, isStopping, keepAlive)

JobStorage | Storage (base class) and MemoryStorage

BackgroundJobServer | Server (start/stop, or tick/drain)

Dashboard | startDashboard

Nim has no runtime reflection, so Hangfire's expression trees become named, typed
job definitions: registry.define returns a JobDef[T], and the compiler checks
the arguments you enqueue. Arguments are stored as JSON, so T must round-trip
through std/json (objects, tuples, seqs, tables, strings, numbers, enums).
Use JobDef[NoArgs] (a handler with only ctx) for parameterless jobs.

Job lifecycle

          +-------- Scheduled <----- retry (back-off) ------+
          |             | (time reached)                    |
Awaiting -+-> Enqueued -+-> Processing --success--> Succeeded
(continuation)   ^                |
                 |                +--exhausted/aborted--> Failed
        requeue  +--------------------------------------------+
                                  any state --delete--> Deleted


- Retries. A handler that raises is retried until maxAttempts (default 10),
waiting attempt^4 + 15 seconds plus a small bounded jitter by default (override with
serverOptions(retryDelay = ...)). After the last attempt the job is Failed
and stays visible until you requeue or delete it (or its retention expires).
Raise JobAbortedError to fail immediately without retries. Defects such as
IndexDefect are caught as well.

- Continuations. OnSucceeded (default) runs after the parent succeeds and
is deleted if the parent fails or is deleted; OnAnyFinishedState always runs.
A parent that is only retrying does not release its children.

- Recurring jobs. Cron with 5 fields (min hour dom month dow) or 6 (leading
seconds), lists/ranges/steps (*/15, 9-17/2, 1,15), JAN-DEC, SUN-SAT, and the
macros @hourly @daily @weekly @monthly @yearly. If day-of-month and day-of-week
are both restricted either may match (Vixie semantics). Evaluated in UTC unless you
pass utcOffset. A scheduler that was down runs a missed job once, not once per
missed slot. addOrUpdateRecurring is idempotent, so call it on every startup.

- Queues. Each server lists queues in priority order; a worker always drains
earlier queues first.

- Retention. Succeeded/Deleted jobs are purged after 24h and Failed after 7 days
(serverOptions(retention = ...)).

- Abandoned jobs. If a worker dies mid-job, the job returns to the queue once
invisibilityTimeoutMs (default 30 min) passes without a heartbeat. Long jobs should
call ctx.keepAlive() periodically.

Threading

server.start() runs workerCount worker threads plus a scheduler thread that share
the storage and your handlers. That requires atomic reference counting: compile
with --mm:atomicArc (this repo's config.nims does it for you). Without it,
start() is a compile-time error with an explanation. The same applies to
startDashboard.

You do not need threads at all: server.tick() (maintenance + run everything ready)
and server.drain() run the same logic synchronously on your thread, under any
memory manager. Handlers run concurrently in start() mode, so protect shared
state they touch.

server.stop() finishes running jobs, joins the threads and flushes storage; long jobs
can poll ctx.isStopping.

Storage and persistence

Pick the backend with configuration, not code. Every backend implements the same Storage
interface, so client, server and dashboard code does not change.

Backend | Use for | Multi-process | Needs

PostgreSQL | production | yes | libpq (libpq5)

MySQL 8 / MariaDB 10.6+ | production | yes | libmysqlclient or libmariadb

MemoryStorage | tests, dev, single-process apps | no | nothing

your own Storage subclass | Redis, SQLite, ... | up to you | 

Choosing a database from .env

Copy .env.example to .env and set REFRESHER_DB. The URL scheme picks the backend:

REFRESHER_DB=postgresql://user:password@localhost:5432/mydb     # PostgreSQL
# REFRESHER_DB=mysql://user:password@localhost:3306/mydb        # MySQL or MariaDB

import refresher

let settings = loadSettings()                 # .env + environment (environment wins)
echo describeStorage(settings)                # safe to log: never prints the password
let storage = openStorage(settings)           # PostgreSQL, MySQL/MariaDB or in-memory
let server  = newServer(storage, registry, serverOptionsFrom(settings))

Resolution order: REFRESHER_DB_PROVIDER (postgres, mysql, mariadb, memory, or a
registered custom name) → the scheme of REFRESHER_DB → REFRESHER_DB_NAME (PostgreSQL) →
in-memory. Real environment variables override .env; REFRESHER_ENV_FILE points at another
file. Instead of one URL you can use REFRESHER_DB_HOST/PORT/NAME/USER/PASSWORD/SSLMODE
(set REFRESHER_DB_PROVIDER=mysql for MySQL). Switching databases is just a settings change.

Settings shared by both SQL backends: REFRESHER_DB_POOL_SIZE (10; keep it above your worker
count), REFRESHER_DB_CONNECT_TIMEOUT (10 s), REFRESHER_DB_AUTO_MIGRATE (true).
PostgreSQL adds REFRESHER_DB_SCHEMA (default refresher) and REFRESHER_DB_APPLICATION_NAME.
MySQL adds REFRESHER_DB_TABLE_PREFIX (default refresher_), REFRESHER_DB_SOCKET,
REFRESHER_DB_CHARSET (utf8mb4) and REFRESHER_DB_READ_TIMEOUT (60 s). The full list, with
server and dashboard keys, is in .env.example.

Both SQL backends:

- Load their client library at run time, so nothing is linked at build time and apps that do not
use a database do not need one installed.

- Create and upgrade their tables automatically under a cross-process lock (set
REFRESHER_DB_AUTO_MIGRATE=false to forbid it).

- Claim jobs with FOR UPDATE SKIP LOCKED, so any number of servers, processes or machines can
share one database without blocking each other or receiving the same job. Continuations are
resolved in the transaction that finishes the parent; recurring jobs fire once even when
several servers see the same due slot.

- Use a bounded connection pool. A dropped connection is replaced on the next call (the failing
call raises StorageError; an interrupted job is re-queued after the invisibility timeout).
MySQL additionally retries deadlocks and lock-wait timeouts transparently.

- Bind or escape every value (nothing is concatenated into SQL) and keep passwords out of error
messages and describeStorage.

PostgreSQL keeps its tables in their own schema. Install the client with apt install libpq5.

MySQL / MariaDB needs MySQL 8.0.1+ or MariaDB 10.6+ (for SKIP LOCKED) with InnoDB, and the
database named in the URL must already exist. Tables get the case-sensitive utf8mb4_bin
collation, so queue and recurring-job ids behave exactly like in PostgreSQL. Install a client
with apt install libmysqlclient21 or libmariadb3 (or set REFRESHER_MYSQL_CLIENT_LIB to a
library file). TLS follows REFRESHER_DB_SSLMODE (disabled, preferred, required,
verify_ca, verify_identity) with libmysqlclient; libmariadb negotiates TLS by itself. Note
that libmariadb cannot log in to a MySQL 8 account that uses caching_sha2_password: use
libmysqlclient, or create the account WITH mysql_native_password. Queue order uses the database
server's microsecond clock; a large backwards clock step there can briefly reorder jobs queued at
that moment (nothing is lost).

Run the suites against real databases (they only touch *_test schemas/databases):

REFRESHER_DB=postgresql://...  nimble testpg
REFRESHER_DB=mysql://...       nimble testmysql        # database name must contain "test"


Your own backend

Subclass Storage (about 25 methods, each atomic) and register it; no other code changes:

registerStorageProvider("redis", proc(s: Settings): Storage = newRedisStorage(s.get("REFRESHER_DB")))
# .env:  REFRESHER_DB_PROVIDER=redis

In-memory

MemoryStorage is thread-safe and fast. With newMemoryStorage("jobs.json") (or
REFRESHER_SNAPSHOT_PATH when nothing else is configured) it loads the file at startup and the
server writes a snapshot (atomically) on every scheduler pass when something changed and on
stop(). Jobs that were Processing at snapshot time are re-queued on load. It is
single-process, and a hard crash can lose up to one scheduler interval.

Execution is at-least-once with every backend, so make handlers idempotent.

Middleware

server.use(proc(ctx: JobContext, next: proc()) =
  let t0 = epochTime()
  try: next()                       # runs the rest of the chain and the handler
  finally: ctx.log("took " & $int((epochTime() - t0) * 1000) & " ms"))

Dashboard

startDashboard(storage, dashboardOptions(port = 8080)) serves a single-page UI:
live state counts, queues, servers, paged job lists, job details (arguments, errors,
logs, history), requeue/delete, and recurring jobs with "trigger now".
It binds to 127.0.0.1; set username/password for HTTP Basic auth and readOnly = true
to disable mutations. Put TLS in front of it before exposing it beyond localhost. The
JSON API (/api/stats, /api/jobs?state=Failed, /api/jobs/{id}, ...) is available to
scripts, and Dashboard.handle can be embedded in your own HTTP server.

Testing your jobs

Inject a clock and drive the server by hand; no sleeping or threads:

var now = 1_800_000_000_000'i64
let clock = proc(): int64 = now
let client = newClient(storage, clock)
let server = newServer(storage, registry, serverOptions(clock = clock))

discard client.schedule(sendEmail, args, initDuration(minutes = 5))
doAssert server.tick() == 0
now += 5 * 60 * 1000
doAssert server.tick() == 1          # ran the delayed job

Layout

src/refresher.nim            import this
src/refresher/types.nim      Job, states, options, errors
src/refresher/cron.nim       cron parser + next-occurrence
src/refresher/storage.nim    Storage interface + MemoryStorage
src/refresher/env.nim        .env parsing + Settings
src/refresher/dbconfig.nim   which backend the settings ask for
src/refresher/provider.nim   openStorage + registerStorageProvider
src/refresher/postgres.nim   PostgreSQL storage (+ pglib.nim libpq binding, pgconfig.nim)
src/refresher/mysql.nim      MySQL/MariaDB storage (+ mylib.nim client binding, myconfig.nim)
src/refresher/pool.nim       bounded connection pool shared by the SQL backends
src/refresher/registry.nim   JobRegistry, JobDef[T], JobContext
src/refresher/client.nim     enqueue / schedule / recurring / continuations
src/refresher/server.nim     workers, schedulers, retries, middleware
src/refresher/dashboard.nim  HTTP dashboard (+ dashboard_ui.nim)
examples/demo.nim            full tour
tests/                       cron, storage, engine, threads, dashboard, config, postgres, mysql


nimble test runs everything (needs Nim 2.0+).

Not included

Batches/batch continuations, rate limiting, per-job timeouts (threads cannot be
killed; use ctx.isStopping), SQLite/Redis backends (plug your own in, see above), and
exactly-once execution.

See DOCS.md for User Guide

Real world example

- Foodswarm
```
