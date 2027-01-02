# cps\_bittorrent

> BitTorrent client with DHT, uTP, trackers and disk storage for the CPS Nim runtime

Nim Directory · 2027-01-02 UTC · [Package page](https://nimble.eu.org/pkg/cps_bittorrent.html)

[Repository](https://github.com/gabearro/cps-bittorrent) · [Manifest](https://github.com/gabearro/cps-bittorrent/blob/HEAD/cps_bittorrent.nimble)

## Installation

Nimble: `nimble install cps_bittorrent` · Atlas: `atlas use cps_bittorrent`

## Metadata

- License: MIT
- Owner: gabearro
- Author: Gabriel Arrouye
- Stable release: v1.2.4
- Latest tag: v1.2.4
- Development manifest: 1.2.4
- Requires Nim: >= 2.0.0
- Last commit date: 2027-01-01
- Stars: 1
- Documentation: unavailable

Tags: [bittorrent](https://nimble.eu.org/categories/bittorrent.md), [dht](https://nimble.eu.org/categories/dht.md), [networking](https://nimble.eu.org/categories/networking.md), [torrent](https://nimble.eu.org/categories/torrent.md), [tracker](https://nimble.eu.org/categories/tracker.md), [utp](https://nimble.eu.org/categories/utp.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)
- [https&#58;//github.com/gabearro/cps-runtime == 2.1.5](https://nimble.eu.org/pkg/cps_runtime.md)
- [https&#58;//github.com/gabearro/cps-tls == 2.1.5](https://nimble.eu.org/pkg/cps_tls.md)
- [https&#58;//github.com/gabearro/cps-http == 2.1.6](https://nimble.eu.org/pkg/cps_http.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/cps_bittorrent/dependents.json)

## API and examples

[README examples (2)](https://nimble.eu.org/examples/cps_bittorrent.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/cps_bittorrent.json) · [versions](https://nimble.eu.org/api/v1/packages/cps_bittorrent/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/cps_bittorrent/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/cps_bittorrent/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/cps_bittorrent/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/cps_bittorrent/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=cps_bittorrent,cps_quic,cps_irc,libp2pdht)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[cps\_bittorrent](https://nimble.eu.org/pkg/cps_bittorrent.md) | Selected | v1.2.4 | >= 2.0.0 | MIT | 2027-01-01 | 0
[cps\_quic](https://nimble.eu.org/pkg/cps_quic.md) | #networking | v3.0.0 | >= 2.4.4 | MIT | 2027-01-01 | 1
[cps\_irc](https://nimble.eu.org/pkg/cps_irc.md) | #networking | — | >= 2.0.0 | MIT | 2026-12-23 | 0
[libp2pdht](https://nimble.eu.org/pkg/libp2pdht.md) | #networking | v0.6.4 | >= 2.2.4 & < 3.0.0 | Apache-2.0 | 2026-08-03 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/gabearro/cps-bittorrent/blob/HEAD/README.md)

```text
CPS BitTorrent

A Nim library for downloading and seeding v1, v2 and hybrid torrents on
the CPS runtime. Use the full
client for transfers or import individual modules for metainfo, peer
protocols, discovery and storage. For the native macOS app and its own
settings, see Swell.

- Get started · Install · Inspect a torrent · Run a transfer · Defaults · Client events

- Connect · Routes · Magnets and shared services · DHT · Local discovery · NAT and hole punching

- Manage transfers · Peers and uploads · Selection and verification · Playback and storage · Trackers and web seeds

- Develop · Protocol coverage · Modules · Tests and CI · Benchmarks

Requirements

- Git, Nimble and a C toolchain. The manifest
declares Nim 2.0 or newer. Use the latest stable Nim for the development
branch to match CI.

- OpenSSL 3 with libssl and libcrypto. BEP 44 uses the
Ed25519 provider.

- Python 3 for the documentation checks and selected integration tests.

Install

For the APIs and examples in this guide, start with a clean checkout.

git clone https://github.com/gabearro/cps-bittorrent.git
cd cps-bittorrent
nimble install -d -y
nimble setup -y

nimble.lock selects the exact revisions of
cps-runtime,
cps-tls and
cps-http. Setup writes
nimble.paths locally. Sibling repositories are optional.
config.nims gives source trees in ../cps-runtime,
../cps-tls and ../cps-http priority when their modules exist. Use a parent directory
without those checkouts to reproduce the locked build.

On macOS the linker looks in /opt/homebrew/opt/openssl@3/lib. On Linux
install the OpenSSL development package. When embedding the engine in
another project, use the same OpenSSL 3 defines and linker settings as
config.nims. For a versioned dependency, use
requires "https://github.com/gabearro/cps-bittorrent == 1.2.4".

The checkout enables threads and deep copies in nim.cfg.
For a consuming project that can form cycles, use ORC.

--threads:on
--mm:orc
--deepcopy:on


Use --mm:arc for acyclic ownership graphs, or --mm:atomicArc when the
application itself deliberately shares managed references across raw OS
threads.

Inspect a torrent

Save this as inspect.nim in the repository root and run
nim c -r inspect.nim with example.torrent in the same directory.
Parsing the file starts no network services.

import cps/bittorrent

let metainfo = parseTorrentFile("example.torrent")

echo metainfo.info.name
echo metainfo.info.totalLength
echo metainfo.info.pieceCount
echo metainfo.info.infoHashHex()

infoHashHex() prints the 20-byte routing key in hex. This is the v1
info hash for v1 and hybrid torrents, or the first 20 bytes of the v2
hash for a v2-only torrent. Use metainfo.info.infoHashV2 for the
complete v2 identity.

Start a client

Save this as download.nim in the repository root and run
nim c -r download.nim. It opens peer sockets on an OS-selected port
and downloads into downloads/<torrent name>/. For a normal single-file
torrent named demo, the file is downloads/demo/demo. The example
leaves the gateway alone and exits when the entire torrent is verified.

import cps
import cps/bittorrent
import cps/io/nat

proc download(path: string): CpsVoidFuture {.cps.} =
  let metainfo = parseTorrentFile(path)

  var config = defaultConfig()
  config.downloadDir = "downloads"
  config.listenPort = 0
  config.sharedNatMgr = newNatManager()  # No automatic port mapping.

  let client = newTorrentClient(metainfo, config)
  let running = client.start()
  while true:
    let event = await client.events.recv()
    case event.kind
    of cekStarted:
      if client.state == csSeeding: client.stop()  # Already complete on disk.
    of cekProgress:
      echo event.completedPieces, " / ", event.totalPieces, " pieces"
    of cekCompleted:
      client.stop()
    of cekError:
      stderr.writeLine(event.errMsg)
    of cekStopped:
      break
    else:
      discard
  await running

let transfer = download("example.torrent")
runCps(transfer)
transfer.read()  # Propagate any terminal error from the void future.

Use one client per run. Its public event channel is unbounded, so drain
it while the transfer is running. To keep seeding, omit both calls to
stop() and provide an explicit stop action. See Client events
for shutdown, errors and selective downloads.

Client behavior

The client schedules blocks across peers and web seeds. It tracks verified
pieces separately from requests, partial pieces and pending checks. You
can set file priorities, stream verified ranges or share upload, download
and disk budgets across transfers.

Library defaults

Start with defaultConfig() and override fields before constructing the
client. A zero-initialized ClientConfig() leaves many features off.

Setting | Engine default

Storage | Current working directory, ordinary writable downloads. Peer history and resume checkpoints are off.

Listeners | TCP and uTP on port 6881, automatic gateway mapping on unconstrained direct routes.

Connections | Up to 200 peers per torrent. Prefer encrypted connections and allow plaintext fallback.

Bandwidth | Zero caps mean unlimited. The default 80% applies to nonzero byte-per-second limits.

Discovery | DHT, PEX, local discovery and hole punching enabled for eligible public swarms.

Sources | Tracker scrapes and web seeds enabled. Tracker exchange is opt-in.

Scheduling | Block racing with up to three sources per block. Adaptive upload slots. Super-seeding and share mode off.

Verification | Optimistic verification and the disk pipeline off. Providing sharedDisk enables the pipeline.

Swell supplies its own configuration. A new library requests up to 100 peers
per transfer, admits four downloads at a time and uses 100% of any configured
speed limits. Swell also enables the disk pipeline and optimistic verification.
See its bridge
for the settings applied to each client.

Network routes

Set config.route to | Effect

NetworkRoute() | Direct connections with the operating system's default routing

NetworkRoute(bindInterface: name, bindAddress: ip) | Pin sockets and DNS to one local address on macOS or Linux. Either selector can be omitted.

NetworkRoute(proxyKind: pkSocks5, proxyHost: host, proxyPort: port) | Outbound TCP peers, HTTP and HTTPS trackers and web seeds through SOCKS5. Use pkHttpConnect for HTTP CONNECT.

Use availableBindings() to list choices. An interface alone prefers IPv4.
Binding uses the runtime's resolveScoped and needs OS permission to pin
sockets. A missing binding raises RouteError. Recreate the client to
change its route. Shared listeners must match the bound address. Pass the
same route to newDhtService and newUtpManager when sharing them.

Both binding and proxying disable multicast discovery and gateway mapping.
A proxy can itself use a binding. Supply proxyUsername and proxyPassword
together for authentication. The local resolver handles the proxy host.
The proxy resolves destination hostnames. A proxied client disables
incoming sockets, UDP trackers, uTP, hole punching, DHT and tracker exchange.
It skips hostname-based magnet peer hints. Numeric peer hints and PEX can
still provide outbound TCP candidates.

On an unbound direct route the engine tries a dual-stack listener first and
can fall back to IPv4 or an OS-selected port. Read client.config.listenPort
after setup for the bound port. With config.disableIncomingPeers = true,
the engine skips the TCP listener and rejects unsolicited uTP connections.
Outbound dials and uTP connections with a matching hole-punch introduction
can still work. Turning off router mapping alone leaves the listeners open.
An IPv4 mapping says nothing about reachability over native IPv6.

If your app owns the listeners, close or open the shared TCP listener
yourself. Update the shared uTP manager with
manager.setIncomingPeersEnabled(enabled) before passing nil or the
new listener to client.updateSharedPeerListener(listener) for each
participating client. This order lets each client restore pending
introductions. Established connections can stay up through the change.

Magnets, hybrid torrents and shared services

Pass the complete result of parseMagnet(uri) to newMagnetClient(magnet, config). This preserves a full BTIH, BTMH or dual identity for metadata
verification. A 20-byte wire ID alone cannot check a v2 magnet. The client
obtains missing v2 piece layers from peers and verifies them against file
roots. A hybrid torrent can use both swarms with one piece manager, one
selection and one set of files. Each tracker route retains its own announce
schedule, transfer accounting and stopped event. Padding contributes zeroes
to the piece stream and never creates a payload file. The v2 implementation
accepts power-of-two piece sizes from 16 KiB through 128 MiB.

Magnet tr entries name trackers. A ws entry supplies a web seed for file
bytes. An xs entry can point to an exact copy of the torrent metadata.
The client tries up to four public HTTPS sources within one eight-second
network budget. Each response is limited to 8 MiB. All supplied hashes must
match before the client imports filtered tracker tiers and web seeds. Manual
tracker overrides take precedence. A failed fetch falls back to peer discovery.

The source host sees the request, including during a metadata preview.
Set config.disableMagnetSources = true to skip automatic fetches. Known
private torrents and proxied sessions skip them. To refresh older cached
magnet metadata, call client.setMagnetSources(magnet) before starting.

Magnet x.pe entries supply up to 32 initial peer hints. Set
allowLocalMagnetPeers only for links allowed to name loopback or LAN peers.
For cached authenticated metainfo, call client.setMagnetPeers(magnet.peerHints)
before starting. Set metadataOnly to receive cekMetadataReady and stop
before opening payload storage. A magnet can contact discovery services
before its privacy flag is known. To restrict automatic peer discovery to
the supplied trackers, disable DHT, PEX, LSD, hole punching and tracker
exchange, leave peerCacheDir empty and set disableMagnetPeers and
disableMagnetSources before constructing the client.

For several clients on one executor, make a single newDhtService(statePath)
and assign it to each config.sharedDht. The first eligible transfer or
sampling lease starts discovery. The last departure
saves confirmed routes and closes the socket. An empty path keeps state
in memory. Call await service.shutdown() for final application shutdown.
Known private torrents skip this service. A magnet leaves it as soon as
authenticated metadata establishes that it is private.

For a shared rate cap, import cps/bittorrent/ratelimit and construct a
newBandwidthLimiter. Before starting a client, assign
client.bandwidthLimiter = newTransferLimiter(shared, weight = 4). Optional
uploadBps and downloadBps limit that transfer in bytes per second. Weights
from 1 through 64 divide capacity among waiting transfers. Idle transfers
reserve no bandwidth. Use setTransferWeight to change priority at runtime.

The limiter uses FIFO for direct requests. Child transfer limiters share
the parent budget by byte count divided by transfer weight, preserving
order within each transfer. The number of peers does not set the weight.
Each limiter has at most one active timer per direction. Changing the rate
preserves outstanding debt. Disabling a limit releases waiting consumers.
Cancelling an unused reservation returns its credit. Idle sockets wait for
a frame header before reserving payload bytes.

DHT operations

Constructing a service performs no network I/O. Use a shared service on the
clients' executor for the operations below. Keep an eligible transfer or
sampling lease active and check service.dhtHealth().ready before querying.
An explicit bootstrapNodes list replaces the public DNS roots. The
service checks saved contacts first and retries bootstrap after an outage.
The state file contains routing data only. With a known public IPv4
address from the gateway, the client can derive a local
BEP 42 node ID. It also
accepts peers using ordinary node IDs.

- Set readOnly = true on newDhtService or config.dhtReadOnly = true
on a standalone client. Read-only nodes mark queries, ignore inbound
queries and skip announcements, PORT exchange and publication.

- Configure DhtFeatures(disableScrape: true, disableItems: true, disableSampleReplies: true) to turn off all three optional extensions,
or set individual fields. Use features on a shared service or
config.dhtFeatures for a standalone client. Disabling sample replies
still permits explicit outbound sampling. The shared service owns
these choices and read-only mode for all its subscribers.

- service.dhtHealth() reports IPv4 and IPv6 node counts, pending requests,
bootstrap attempts and failures, last response time and storage counts.
The routing table retains up to eight healthy nodes per bucket.
recentContacts counts distinct endpoints that answered a matching
transaction in the last 15 minutes, up to 4,096. This includes confirmed
endpoints outside full buckets. sampleReplies counts valid BEP 51
replies, including empty samples. sampleFailures counts unsupported
or malformed replies and timeouts. Neither counter includes skipped
requests or local cancellations.

- client.dhtScrape() returns separate peer and seed estimates from active
lookups. A zero responses count means there is no recent estimate.
Fresh tracker scrapes suppress these requests, and estimates expire
after ten minutes.

- For a public torrent preview, call service.scrapeDhtSwarm(infoHash)
on the DHT executor. Pass the second routing key as alternate for a
verified hybrid. The lookup shares the service, combines filters across
replies and does not announce a peer. observed counts distinct IPs in
ordinary contact lists and can be nonzero even with no filter replies.
Exclude private hashes before calling. For an unconfirmed tracker URL,
scrape(url, infoHash, route, publicEndpointsOnly = true) restricts the
connection to public destinations.

- Build an item with immutableDhtItem(value) or
signedDhtItem(value, seed, sequence, salt). A bencoded value can occupy
at most 1,000 bytes. Mutable items use a 32-byte Ed25519 seed, an increasing
sequence and up to 64 bytes of optional salt.
await service.putDhtItem(item) publishes once. For a conditional update
pass cas = previousSequence. Check the result's stored count and
errorCode. The caller owns key storage and republication.

- Use await service.getDhtItem(item.dhtItemTarget(), salt = item.salt)
to read a verified value. A reader with just the public key can derive
mutableDhtTarget(publicKey, salt). An empty result.item.encoded means
no value was returned, including when afterSeq suppresses an old value.

- await service.sampleDhtInfohashes(node, target) queries one endpoint and
honors its refresh interval. A responding node samples at most 20 live
hashes from its local peer store. For an opt-in index, call
let lease = service.openDhtSampleLease(), then
await lease.sampleInfohashBatch(limit = 8). Opening the lease starts
ordinary DHT bootstrap. To start without polling, use
await lease.waitForSampleBootstrap() and check lease.active.
The caller schedules sampling. A batch can be
empty during bootstrap or cooldown, or while another query is active.
The lease returns at most one packet's worth of hashes per call and
drains unused hashes from one reply before requesting another.
Leases share the service's socket and request budget. The default
minimum between network samples is ten seconds. An index with spare
capacity can opt into minIntervalMs = 1000. One sample may be in
flight per service. Faster polling preserves existing deadlines and
each node's advertised refresh interval. Leases vary the target,
sample recent contacts outside full routing buckets
and can use a referral on a later request. A referral
enters the routing table only after that endpoint answers. When all
contacts are cooling down, the next maintenance tick can look for more.
Call await lease.close() to discard pending hashes, referrals and
duplicate history. The service keeps advertised cooldowns across
leases. Sampling replies and requesting samples are independent.
Treat every returned hash as unverified until its metadata has been
fetched and checked.

The service's routing counts describe DHT nodes. To measure transfers,
read client.dhtDials.attempts and client.dhtDials.handshakes under
client.mtx. A uTP dial and TCP fallback for the same peer generation
count as one attempt. Use client.recentPeerEvents() to inspect the last
operation and transport on a failed connection.

For a bounded metadata lookup, set config.sharedDht and call
newDhtMetadataClient(target, config) with a sampled 20-byte hash.
Check for nil when the service, route or peer budget prevents lookup.
Start the client, drain events, impose a deadline and call stop()
if necessary. On cekMetadataReady, inspect client.metainfo. This
outbound-only probe accepts public v1 metadata or the v1 side of a
hybrid, with a 4 MiB metadata limit. It skips trackers, DHT announcements,
gateway mapping, peer history and payload storage. Up to two of the
service's four lookup rounds can serve these background probes at once.
A probe starts with three nearby nodes and can expand the search if
a peer fails to deliver. Once discovery and all candidate connections
are exhausted, the probe stops early. A sampled hash alone cannot
identify or authenticate a complete v2-only torrent.

Local discovery and trackerless seeding

Local discovery uses IPv4 multicast on the default interface. To share
one socket among torrents, create newLsdDispatcher(nil) and pass it in
config.sharedLsd. After the last client stops, call dispatcher.close()
and await dispatcher.join(). The dispatcher groups public hashes into
bounded announcements and delivers incoming matches during initialization.
An unresolved magnet, private torrent, explicit network binding or proxy
cannot advertise through this dispatcher.

For legacy integrations borrowing only sharedLsdSock, supply a hash
lookup callback to newLsdDispatcher(lookup) and pass its socket to
each client. The callback returns a matching live client or nil.
With sharedLsd, the dispatcher handles registration and batching itself.

A public seed without trackers seeks up to two negotiated PEX contacts
per swarm, subject to its peer budget. When a downloader needs a slot,
idle seeds without peer exchange are considered first. A single-slot client can
still rotate its last contact. Losing a useful contact wakes DHT discovery
and lets seeders appear in the response while the client continues to
announce itself as a seed. The other end can still close the connection.

Seeds give small peer exchange updates priority over long lists. When
peers omit their seed flags, the client samples a new list and explores
the rest as capacity becomes available. It remembers recently disconnected
seeds to avoid repeating the same handshakes. Under a full connection
budget it rotates at most one idle seed per 30 seconds, protecting active
uploads, introductions and useful PEX contacts.

On a public swarm with at least two connected PEX contacts, a seed
gradually spaces out connection attempts to unclassified peers when
they bring no new interest. It keeps looking and returns to normal
pacing when a peer becomes interested or the swarm loses coverage.
Direct requests, fresh referrals and downloads retain their usual
connection budgets.

When a seed has spare capacity but few interested peers, DHT lookups
run more often. Repeated lookups can reuse a recent successful publication
for the same address, port and seed status. If a public tracker supplies
an explicit minimum interval, an idle seed can ask for more peers after
that interval or five minutes, whichever is later. Trackers for a swarm
share this extra request opportunity.

Port mapping and hole punching

Unbound direct clients discover the gateway in the background while starting
peer and tracker work. They request mappings for the TCP listener and
uTP socket that actually opened. Pass a sharedNatMgr to manage leases
once for the whole application. Supplying a fresh manager without calling
discover() or requesting leases leaves automatic mapping off, as in the
download example.

Public IPv4 announces and extension handshakes use the active external
TCP port, or the UDP mapping when incoming TCP is disabled. LAN and native
IPv6 peers use the listener port. If a mapping arrives late, the next scheduled
tracker announce picks it up. A gateway can assign separate TCP and UDP
ports, which can limit incoming uTP connections.

BEP 55 hole punching uses
a connected peer as a rendezvous point. Enable enableUtp and
enableHolepunch for this path. Enable enablePex to learn which peers
can introduce the client to a target. For a public DHT target the client
can also ask a different connected relay in the same swarm while trying
the direct connection. Private torrents disable this path.

The client tracks uTP and holepunch hints separately for each peer that
reports an endpoint. An explicit withdrawal, a dropped address or a
disconnect removes that peer's evidence. Missing flags leave the previous
report unchanged. The client checks the remaining reports when a queued
dial starts, including after a change to the router's port mapping.

The client prefers PEX routes and spreads requests across equally eligible
introducers. Each torrent queues at most three requests per relay in five
seconds. For contacts without a hint it tries one relay every five seconds
at most and waits 30 seconds before guessing through the same relay again.
After a connection closes, the same relay and target have a 30-second
cooldown. A matched refusal holds that pair for at least 90 seconds, up to
ten minutes after repeated failures. Fresh PEX snapshots and reconnects
preserve these limits. Other routes, direct connections and incoming
invitations can still succeed while an outbound request is on cooldown.

When verified magnet metadata marks a torrent private, the client also
removes queued and connected peers learned through decentralized discovery
and withdraws those extensions from existing handshakes.
Success depends on the relay, both remote endpoints and their routers.
The loopback test negotiates
extension IDs and exchanges PEX and rendezvous messages over TCP before
establishing a direct uTP connection. Separate cases cover port translation
and packet loss. An optional interoperability test
uses libtorrent as a sender, receiver and relay.

PeerConn.inbound indicates which side accepted the socket. A matching
relay exchange assigns srcHolepunch on IPv4 and IPv6, including a late
CONNECT after the uTP handshake. For a live uTP connection, a nonempty
introducedBy confirms the handshake and identifies the control endpoint.
An in-progress dial can have srcHolepunch before it is confirmed.
An introduction is checked against the exact UDP address and port and
the requested swarm, including v1 handshakes upgraded to v2. A peer can
advertise the extension without using it. TCP peers can introduce other
connections. Their data still flows over their own TCP sockets.
Read client.hp.exchange under the client mutex for local request, matched
reply, decline, invitation and direct-win counts. The probe fields cover
only DHT targets without a PEX hint. With or without a hint, introduction
credit requires a matching CONNECT and a verified uTP handshake. An
incoming peer can use its reserved slot while the relay reply is pending.

For applications that route several torrents on one UDP socket, set
UtpManager.sharedListener before accepting connections. When prefix
buffering or MSE wraps the stream, pass the original
UtpStream.incomingSynAt to handleIncomingPeer under the client mutex.
The listener can then select the correct torrent before retiring a
competing dial. The connection keeps its own relay and swarm identity
through queue delays, relay closure, a later BEP 10 withdrawal and
retries at the same endpoint.
The ordering tests cover
both direct and introduced winners, including TCP fallback.

Each uTP stream has a 1 MiB receive budget for unread and out-of-order
payload combined. A slow reader reduces the advertised window. The
sender can resume when space returns, even if a window update is lost.
The receive buffer grows on demand. A stream supports one outstanding
read and one outstanding write. A second read fails without taking
the first reader's bytes.

Consecutive writes from streams on one uTP manager share a packet and
elapsed-time budget. Even small writes can defer until the next event loop
turn. This gives timers and other sockets a chance to run when UDP sends
are slow. See the responsiveness benchmark.

The receive path acknowledges gaps with BEP 29 selective ACKs. Delivery
above a gap can trigger early repair. A timeout backs off the oldest
outstanding packet and an advancing ACK can release the next overdue
repair. Retransmitted packets do not supply RTT samples. The delay
baseline uses the difference observed at packet receipt, independently of
local reply latency. Graceful close can keep a bounded set of final DATA
and FIN packets for up to ten seconds. Use abort() for immediate teardown.

Import cps/bittorrent/utp_stream for newUtpManager. Pass receiveLimit in bytes to
choose a per-stream budget from 1,500 to 1,048,576 bytes. Low-level
newUtpSocket users can also set this limit. With bufferPayload = true,
check readableBytes(), call takeReceived(size), then send any nonempty
windowUpdate() packet. The receiveBuffer field now holds circular
storage and may contain already consumed bytes. The default low-level
processIncoming still returns ordered data directly in payload.

Peer controls and distribution

On macOS, the final TCP socket close can block a transfer worker. The
peer closes its stream and unregisters pending I/O on the owning worker.
The multithreaded runtime keeps one temporary socket descriptor so the
last close can run on its blocking pool. The runtime joins that pool on
shutdown. At most eight descriptors can be held this way. Single-threaded
clients close inline, as do peers that cannot reserve an extra descriptor.

Load local rules on a worker with loadPeerIpFilter(path) and
loadPeerLocations(path). Assign the immutable results to config.peerFilter
and config.peerLocations. Filters accept individual addresses, CIDR blocks
and inclusive ranges. Location rows use network,country,provider with
non-overlapping networks. No online lookup is involved. Both files have
a 32 MiB limit and allow up to 500,000 entries.

Use the client executor under client.mtx for live controls. Inspect
client.activePeers and copy any data needed elsewhere before releasing
the lock. For public swarms, client.addManualPeer(endpoint) accepts
numeric IPv4:port and [IPv6]:port endpoints.
client.disconnectPeer(endpoint, generation) checks the connection
generation and suppresses reconnection to that IP for 60 seconds.
Pass ban = true for an IP ban. Save client.config.bannedPeerIps() and
restore with config.setPeerBans(ips). Use client.updatePeerPolicy(list, ips)
to replace the live filter and ban list and recheck existing connections.

The client counts connected peers and connection attempts against
config.maxPeers. While draining pending peers it checks elapsed time
after each attempt and yields after eight attempts or about 2 ms of work.
It releases the transfer mutex between batches so other work can proceed.

Set config.peerCacheDir to a private directory outside the payload to
remember up to 64 routable contributors per public torrent for six hours.
Only outbound peers that contributed to verified pieces qualify.
Restored contacts go through ordinary admission checks.
client.forgetCachedPeer(ip) suppresses history for that address
during the session. Use a ban to block new discoveries too.

Optional policy | When to use it

config.superSeeding = true | Offer one piece per peer, starting with the fewest reported copies. Among ties, prefer a piece never offered before. A single recipient can stall while the seed waits for evidence of redistribution.

config.shareMode = true | Acquire one rare selected piece at a time when peers need it. Further downloads depend on upload credit. This mode skips racing, web seeds and playback ordering. The torrent may stay incomplete.

config.uploadPolicy | Choose uspReciprocal (default), uspRoundRobin or uspFastest for the regular upload slots.

config.uploadSlots | Use 0 (default) for automatic sizing or set a limit from 1 through 64 per torrent. Use 4 for the classic three regular slots and one optimistic slot.

Upload slots

Automatic sizing starts at four recipients, subject to the upload rate
limit. Vacancies are filled immediately. While seeding, the default and
uspFastest policies check unmet demand at one-second intervals and return
to the normal ten-second interval when settled. A peer can signal interest
without requesting data. After two silent observations its slot can go to a
waiting peer. A queued disk read or a pending write counts as demand.

The client tries more recipients while total payload throughput improves.
It holds off on growth when another torrent uses the shared bandwidth
budget. When more receivers are waiting, it checks each second for spare
capacity. Full local queues also inhibit growth. A full link with
productive receivers and healthy queues keeps its budget. At a bottleneck
the scheduler can keep a smaller set that retains at least 97% of the
throughput. The bandwidth limiter governs every write, including during
trials.

If existing writers all have work but some stop making progress, an
automatic seed can try up to four additional waiting receivers without
canceling the original writes. A completely stalled group gets one
such trial until progress resumes or the queues drain. Disk pressure,
bandwidth and configured slot limits still apply.

Reciprocity ranks useful incoming data during downloading and favors fast
receivers while seeding. An optimistic slot normally rotates every 30
seconds. On a full link, automatic seeding can rotate every ten seconds
when new and previously productive waiters outnumber the slots.
Equal rates favor peers that have received less so far. A single fixed
slot alternates two ranked rounds with one exploratory round. Fixed
budgets and round-robin scheduling keep their normal cadence. These
limits apply to uploads only.

While downloading, automatic reciprocity can reconsider a mutually
interested peer after it delivers useful data. These extra decisions
are spaced at least five seconds apart. Each peer controls its own
upload slots independently.

To diagnose low utilization, read client.uploadScheduling()
under client.mtx. It reports the last decision, including peers sending
payload, waiting for local work, holding idle grants and waiting for a turn.

For current upload demand, call client.seedStats() under the same lock.
The result includes interested, granted and waiting receivers, recent
service, disk and writer pressure, and a contribution estimate. The score
uses the fraction of demand served and the rarity of the last piece sent
to each receiver in the last ten seconds. observedCopies counts distinct
live peer IDs advertising every piece. This excludes the local client,
partial peers and tracker estimates. Peer reports cannot establish physical
independence. Use knownPeers to distinguish missing observations from zero
reported copies.

Share mode uses a target upload ratio of three by default. Set
shareModeTarget to an integer of at least two. Restore prior payload
totals through shareModeDownloaded and shareModeUploaded so restarting
a client preserves the budget.

Yield a download slot

A queue manager can call client.setDownloadStandby(true) before start or
under client.mtx. Standby keeps discovery, metadata exchange and uploads
available while suppressing new peer and web-seed payload requests. Pass the
latest payloadBytesReceived as expectedReceived when acting on an idle
sample. Release the slot only after the method returns true. Check
client.inDownloadStandby under the lock and reserve a slot before calling
client.setDownloadStandby(false) to resume.

If another download is waiting and no payload has arrived for at least
180 seconds, compare seedStats().readyPeers with retryPeers. When all
ready peers repeatedly time out, call client.tryYieldStalledDownload(expectedReceived)
under the lock. A false return keeps the slot reserved. Poll again on the
next queue tick. Outstanding requests get up to 45 seconds to drain without
refilling. Progress, a fresh source or expiry restores ordinary scheduling.
Call setDownloadStandby(false) if the queue no longer needs the slot.

File selection and verification

Call client.configureFiles(@["sequential", "high", "normal", "skip"]) before
start to restore one priority per file in metainfo order. This also works
before magnet metadata arrives. An empty snapshot preserves the magnet's
selection. Metadata requests are distributed across peers, with at most
four requests per peer and 16 for a torrent. The client retries incomplete
requests and accepts magnet metadata up to 64 MiB. During a transfer, use
await client.setFilePriority(0, "high") for one file. Use
await client.setFilePriorities(priorities) to replace the entire selection
in one pass. Each file needs a value of normal, high, sequential,
stream or skip. A mismatched list leaves the old selection intact.

Stream files get a rolling window in torrent order. Outside an active
window, sequential files take precedence. Other files use rarest-first
selection within their priority level, favoring partial pieces. Within an
ordinary download, a peer's BEP 6 suggestion can break one equal-rarity tie
per 16 new piece starts across the transfer. If the rarest pieces are all in
one region, the picker can still concentrate there. Files sharing a
piece are verified together. The storage manager reads existing skipped files
on resume and leaves them untouched. When a piece crosses a boundary, its
skipped bytes go into a hidden .cps-parts-<infohash> directory inside the
torrent folder. This also handles a few bytes at the end of a very large file
on drives that allocate the entire file when written at a high offset.
Selecting a file verifies the affected pieces and copies their cached ranges
into place. Missing or damaged pieces return to the download queue.
Overall progress and seeding status describe the complete torrent.
wantedBytes, wantedBytesRemaining and wantedProgress describe the selected
pieces, counting shared boundaries once. wantedComplete requires a nonempty
selection.

The client sends HAVE and completion events after both the piece hash and disk
write succeed. Block racing is limited to three peers by default. With
enableOptimisticVerification and racing enabled, a piece can enter the
background queue when distinct peer IDs deliver identical blocks. Defaults
require two peers including the original source (optimisticMinAgreePeers)
on three blocks (optimisticMinAgreeBlocks). The client never waits for a
missing match. Small pieces, insufficient agreement and a full queue use the
ordinary hash and write path.

The scheduler can spend one extra block request per 32 useful requests
on agreement samples. It can reduce this to one per 256 when the cost of
duplicates is high or few groups contribute to verified pieces. A single
group can start on queued credit. Later groups require useful replies.

Request scheduling

Download concurrency depends on the selected blocks, each peer's bitfield
and choke state, the remote request limit and local queue pressure.
An unchoked peer can have zero outstanding requests if it has no needed
block or every useful block already has an owner. The upload slot count
does not cap the number of sources.

Each peer starts with up to 16 outstanding requests, increases the window
in batches after fast deliveries and then adapts to measured rate and
response time. A first-reply measurement protects distant peers from
losing their request window when a small queue drains between batches.
The advertised request limit, local disk pressure and download budget can
lower that window. When a peer waits for bandwidth, the scheduler uses
that peer's share to bound queued requests. Pauses for the client inbox
or disk never count toward this estimate. The network estimate survives
a temporary cap so the peer can speed up again when capacity returns.

The client also checks the age of individual requests. A skipped block
can be reassigned even while other blocks from that peer keep arriving.
When the peer list is full, a pending replacement can displace an idle
or unreliable peer. The scheduler checks candidates in bounded batches
and protects active uploads, relay work and sole sources of missing
selected pieces.

At startup, up to four ordinary connections to peers with unknown
transport support can try TCP if uTP is still pending after 250 ms.
Both attempts share one peer slot. The first successful transport
continues into the handshake. During the first full peer pool, up to
four idle peers with explicitly empty inventories can give way to new
sources. A magnet waiting on its last metadata requests can ask another
provider for up to four overdue blocks while the originals stay valid.

When every missing selected block has an owner, faster peers can help finish
slow queues. The usual backup allowance is one block per 16 outstanding
blocks, rounded up. A proven fast helper can use the remaining allowance
of up to 16 total backup requests for clear stragglers. With four or fewer
blocks left the client can immediately race each one. The remote queue
limit and the per-block voter limit still apply.

Optimistic verification and piece maps

Slow-peer and endgame races can also produce matching blocks.
The pending verification queue, including the piece being hashed, is limited to
four pieces and 16 MiB per client. While all selected bytes await verification,
peers and web seeds can stop searching for blocks. A failed hash makes the
piece requestable again.

Pending candidates remain unavailable to peers and contribute no verified
progress. Read pieceMgr.optimisticCount and pieceMgr.optimisticBytes() for
pending work. The session counters optimisticAccepted, optimisticVerified
and optimisticFailed track scheduled candidates, successful commits and
failures, respectively. Cancelling work does not count as a failure.
For a map of the current run, pieceMgr.pieces[i].optimisticVerified
identifies successful background commits even when a check finishes
between polls. These pieces have state psVerified. Resetting, invalidating
or rechecking a piece from disk clears its marker.

For a compact view, read pieceMgr.pieceRevision and
pieceMgr.pieceRegions() while holding client.mtx. Cache the revision
with its manager. It changes when states move between pieces even if the
totals stay equal. The first call indexes the pieces once. Later calls
copy at most 768 consecutive regions in torrent order. Each region reports
the number of pieces and counts for verified, partial, pending and failed
states. The optimistic verified count is a subset of the verified count.
The region for piece i is i * regions.len div pieceMgr.totalPieces.

For the exact set of verified pieces use pieceMgr.generateBitfield().
It returns an independent snapshot in wire order, with spare bits cleared.
The first call scans all pieces. Later calls copy one bit per piece, rounded
up to the next byte. Compare pieceMgr.verifiedRevision within one manager
to detect membership changes, including equal-count swaps after a recheck.
Take both readings under client.mtx and modify states through the piece
manager so the indexes stay current.

Block tables allocate on demand. Use piece.blockAt(i) and
piece.blockEntries for inspection. Mutable piece.blocks access pins
that table so existing references remain valid. When constructing
PieceData by hand, assign blocks after construction.

config.partialBytes controls how many multi-block pieces can have live
requests. The default is 32 MiB per transfer, divided by the nominal piece
length, with a minimum of one piece. A seek or independent source can use
one extra slot. Large partial pieces keep individual blocks until half full.
Disconnected peers leave at most 512 idle partials in a separate cache
budgeted at half of partialBytes. The latest piece can exceed that budget
so clients with a single outstanding request can still finish it.
pieceMgr.partialBufferBytes() reports retained incomplete payload bytes.
Budget separately for metadata, merging blocks, web seeds and disk work.

Playback and storage

Use await client.setFilePriority(fileIndex, "stream") for a file you want
to play as it downloads. This works without an attached player. The client
starts at the first missing piece of the first stream file and looks ahead
up to 20 MiB at 1 MiB/s. It advances across assembled pieces, returns to
failed checks and moves to the next stream file in torrent order. When all
stream files are assembled, ordinary selection resumes. Change the priority
to "normal" to stop automatic streaming for that file.

For a player that knows its read position, call
await client.setStreamingWindow(fileIndex, offset, length, bytesPerSecond).
Update the window to advance or seek. The
libtorrent streaming algorithm
assigns the earliest deadlines across the swarm. Each block goes to a source
with a short estimated queue, accounting for outstanding bytes, partial
responses and recent delivery rates. Queues beyond two seconds wait for
another pass. With racing enabled, a piece taking longer than the moving
average plus half the mean deviation can receive another copy of a missing
block from a different peer. Request limits and the shared duplicate
budget still apply. The first valid response cancels the other copies.

Use await client.setPlaybackWindow(fileIndex, offset, length, bytesPerSecond)
to prioritize a selected file range. Offsets are file-relative. A zero rate
assumes 1 MiB/s. A seek replaces the window. This mode reserves some
capacity for other files while serving playback. Both explicit APIs
override file priorities until await client.clearPlaybackWindow()
restores them. Share mode keeps its own request policy.

Read verified data with
await client.readPlayback(fileIndex, offset, length) in chunks of 1 through
65,536 bytes. Retry PlaybackPendingError when those pieces become available.
Never serve provisional data to a player.

Under client.mtx, read playbackWindow().readyBytes for the verified
prefix from the playhead. The streaming flag identifies deadline-based
scheduling and automatic identifies a window driven by file priority.
pieceDeadline(i) returns a Unix timestamp or
zero when no deadline applies. The scheduler estimates delivery time from
each source's queue, measured responses and reliability. An imminent
deadline can trigger an early backup request when racing is enabled.
peerScheduling(peer) reports effective request depth and response data.
pieceRequests(i) identifies active owners, including duplicate requests.
recentPeerEvents() returns up to 64 recent events, newest first.

Disk resources and backpressure

Set config.enableDiskPipeline = true to allow parallel hashes, batched
writes and queued reads. The defaults are two hash workers and a 32 MiB
queue per client. The queue makes room for at least one piece. Use the
multithreaded runtime for off-executor work. diskStats(), requestStats()
and recentVerifications() expose pressure, rates and recent checks.

To share disk capacity, construct let disk = newDiskResources() on the
runtime and assign config.sharedDisk = disk for each transfer. This
enables the pipeline. Defaults allow two simultaneous verifications, one
write batch and 32 MiB of cached upload reads across the group. Startup
and recheck scans share the verification budget. Set cacheBytes = 0 to
disable upload read-ahead and retention. The default pendingBytes budget
shares 64 MiB of completed pieces awaiting verification or writing. An
oversized piece can proceed alone. Zero allows one piece at a time.
Per-transfer limits still apply. The read cache, partial downloads,
and network buffers are separate. Use disk.diskResourceStats() to inspect
slots, waits, hits, evictions and reserved bytes. cacheTargetBytes adapts
to the workload within cacheLimit. cacheProtectedBytes counts reused
windows prioritized for retention. pendingWaiters counts
producers waiting for space, including peer inboxes and web seeds.

The client's private incoming peer queue holds 512 events. If it fills,
peer readers wait for space while the client commits data. For ordinary
16 KiB block replies the queue holds 8 MiB of payload. Each peer can have
one additional frame waiting, and extension messages can be larger.

Use await client.recheckAllPieces() to
scan an active torrent and reschedule damaged or missing pieces. An I/O error
during commit stops that transfer and emits cekError. A corrupt block is
eligible for retry. A failed read of verified data stops the transfer until
the next start checks the files. The storage cache keeps at most 32 open
payload files per torrent and releases scan handles after verification.
To cap retained handles across clients, create one newFileCacheBudget(512)
and assign it to each config.fileCacheBudget before starting the clients.
Zero disables caching. A disk worker can temporarily open a file to finish
a request when the budget is full. Allow separate headroom for those opens,
fragment files, network sockets and session writes.

Before and after a write, the client checks
that the cached handle still belongs to the file at the download path.
An exFAT file can acquire a different ID as the first blocks reach disk.
On macOS this change is accepted only when the current path and the open
file agree. Across handle evictions the client retains and checks file
IDs on volumes that support persistent IDs.
If you move or replace a file during download, the transfer can stop with
a storage error. Recheck the files before resuming.

While a scan runs, client.storageMgr.verificationProgress() reports the
number of pieces examined and the number to check. It returns (0, 0) when
idle. An interrupted startup leaves client.initialCheckComplete false,
so a display can keep the last verified snapshot until a scan succeeds.

Resume, originals and removable volumes

Set config.resumeDir to a private checkpoint directory to reuse a clean
stop. The client consumes a checkpoint once and checks the torrent, file
identities, sizes and timestamps before reusing verified ranges. For newly
created sparse files, the client can also remember unwritten pieces that
cannot match zero-filled data. Pieces that might contain valid zeros still
require verification. An empty directory setting, coarse change timestamps
or an uncertain file identity disable reuse for affected data. Check
client.storageMgr.resumeStats() for hits, misses, bytes hashed and any
filesystem limitation. A forced recheck bypasses the checkpoint.
Even without a checkpoint, a scan compares payload file identities, sizes
and timestamps before and after checking the data. A detected change
causes one fresh scan. If the files keep changing, the check stops with a
storage error. Filesystems with coarse timestamps can miss in-place edits.

On macOS, exFAT downloads are fully hashed on every reopen, including
after a clean pause. A scan reads at explicit offsets and asks macOS to
read ahead. With AtomicARC and a shared disk scheduler, it can borrow
idle verification slots for up to three adjacent pieces at once, capped
at 8 MiB per parallel batch. It returns those slots after each batch.
The usual scan limit still reserves capacity for incoming downloads.
Only complete pieces that pass all applicable hashes can be shared.

When restoring a skipped file, the client also checks for changes to
the files and retained fragments used to verify it. If a change is
detected, the previous selection remains active. Run a full recheck
before retrying. Any verified data already written stays on disk.

For an original you only want to share, set config.downloadDir to its
parent and config.seedSource to sskFile or sskFolder. In file mode the
single file is <parent>/<name>. In folder mode the files are under that
directory. Both verify the entire source, including skipped and empty
files, before seeding. The engine opens the payload read-only, ignores
resume data and boundary fragments, and stops on a failed check. Keep the
files unchanged until the client stops. Coarse timestamps can hide edits
made between reads. The default sskNone keeps normal download behavior.

Clients on one CPS executor can share a single newDownloadDestinations()
in config.sharedDestinations. A client reserves its download folder once
it knows the real torrent name, including for a magnet. It holds that
reservation until its files are closed. The check compares normalized paths
and their parents. It does not resolve symlinks or coordinate separate processes.

On macOS, read storageVolumeId(path) on the blocking pool when adding an
external drive. Save a nonempty result and supply it in
config.expectedVolumeId on resume. Volumes without a UUID still get
mount checks. Use cekError.retrying to distinguish temporary tracker or
DHT errors from failures that need intervention.

On macOS, the storage manager checks for conflicting payload names on
case-insensitive volumes, including equivalent Unicode spellings. Writes
check the open file's identity against its path before and after each
region. A file replaced elsewhere stops the transfer so it can be rechecked.
On external drives that report no sparse file
support, new files start empty and grow to the end of each write. An
out-of-order piece near the end can still allocate the intervening space.
Set CPS_TORRENT_TEST_VOLUME to a writable test directory to include the
optional external-volume sizing and reopen checks in test_storage.

Client identification

The engine identifies itself as NimCPS/1.2.4 in the BEP 10 handshake and
the HTTP and WebSocket tracker User-Agent. An embedding application can
set -d:cpsBtProduct=Swell -d:cpsBtVersion=1.2.10 at build time. The
version is three decimal components, each encoded in one base-36 digit
in the shared NC peer ID. The last 12 bytes are random. For example,
1.2.4 produces the prefix -NC1240-. The prefix alone cannot distinguish
Swell from another application using the library.

WebTorrent

Compile with -d:cpsWebTorrent to use WebSocket trackers and reliable
WebRTC data channels. With this build, defaultConfig() enables WebTorrent
for public v1 torrents and the v1 swarm of hybrids with ws:// or wss://
trackers. The tracker introduces peers. BitTorrent handshakes, metadata,
blocks and uploads travel directly between peers over encrypted channels.
Use ptWebRtc to identify this transport. Each torrent opens at most eight
persistent WebSocket trackers and negotiates at most eight channels at once.

A download with no connected peers or pending negotiations can send up
to four offers per announce. Other announces send up to two. The client
shares capacity among trackers and sends ready offers after a short wait
for slower candidates. If a tracker allows it, a seed or downloader without
a WebRTC peer can send one extra batch of up to two offers after the
minimum interval. An active WebRTC connection or handshake defers that
retry. TCP and uTP connections can continue during setup.

A data channel becomes a peer only after the BitTorrent handshake matches
the swarm and the peer ID from the tracker. Use webTorrentStats() on
the client's executor for aggregate offers, answers, open channels,
handshakes, pending work, failures and skipped signals. These totals
cover the current run. Use activePeers for the current connections.

Use config.enableWebTorrent = false to opt out. Private torrents, v2-only
swarms, proxies, bound interfaces, IP filters and forced RC4 disable this
transport. Disabling incoming peers leaves outgoing offers available.
Prefer wss:// for authenticated signaling. Trackers and peers can learn
your public addresses. The default webTorrentIceServers list contains
stun:stun.l.google.com:19302. Set it to an empty list to avoid STUN
server requests. This can prevent connections behind NAT.

The CPS HTTP WebRTC implementation
uses Nim for ICE, SCTP, DCEP and signaling, with OpenSSL 3 for DTLS.
It gathers candidates before signaling and requires a direct UDP path.
TURN, trickle ICE and media streams are unsupported.

Trackers and web seeds

Tracker announces and scrapes have separate queues. A client runs at most
eight announces and four scrapes concurrently. Each tracker uses its own
announce interval and schedules its next scrape 120 seconds after a response.
In TrackerRuntime, a count of -1 means the tracker hasn't provided that
number. A next-update time of zero means there is no scheduled deadline.
externalIp records the address observed by the tracker. UDP announces
carry the tracker URL's escaped path and query in BEP 41 options. Use
client.forceReannounce() to wake active routes subject to the tracker's
minimum interval. Repeated requests coalesce.

On macOS, a multithreaded reactor shares up to 40 active announces and
eight scrapes across transfers. At most 16 announces can be extra routes
for swarms that already have an active request. Waiting swarms take turns
as slots become available. A queued request can time out or be cancelled.
This limit applies to announce() and scrape() on HTTP, HTTPS and UDP
trackers. WebSocket tracker sessions have their own lifecycle.

When an untried route can use a busy slot, a slow direct connection
attempt can yield after 1.2 seconds. It gets one more turn behind the
untried routes. If that attempt is also silent and another route needs
the slot, it can time out after 2.4 seconds. Uncontended connections keep
the normal 15-second timeout. Once connected, trackers keep their normal
response timeouts. Yielding never resends an announce or scrape.

All I/O workers in one runtime share a budget for opening and retiring sockets.
New tracker connections wait while the system catches up on pending closes.
UDP connect retries can reuse the same local port within one request and
address family. A new transaction ID and the remote address and port keep
late replies from satisfying a later attempt.

Set config.disableTrackerIpHints to ignore the external IP hint.
With config.disableTrackerUrlData, the client skips UDP trackers that
require path or query data. The original URLs stay in the tier list.

Call client.replaceTrackers(tiers) on the owning executor for a resolved
public torrent. A list can hold up to 128 URLs. An empty list disables
tracking. client.restoreTrackers() restores the originals. Save
client.trackerTiers() and the override flag to restore an explicit edit
through config.trackerTiers and config.overrideTrackers. Public URLs
announce concurrently within the queue limit. Tier order is preserved for
display and restore. Private torrents use one tracker URL at a time and
discard the previous peer set on failover.

Set config.enableTrackerExchange = true to negotiate lt_tex after
authenticating public metainfo. This can share eligible tracker URLs with
peers. Explicit overrides prevent additions. Peer suggestions are temporary,
limited to 32 per torrent and only forwarded after a successful announce.
After two consecutive announce failures a suggested route retires. A hybrid
keeps the suggestion while either wire swarm still has a live route.
Peer suggestions use public endpoints and allow no redirects. Configured
HTTP trackers and web seeds can follow up to five redirects on the original route.
HTTPS verifies the certificate chain and the destination hostname,
including on redirected requests through proxies. An HTTPS request cannot
redirect to HTTP. If the TLS dependency lacks verifyPeer, HTTPS fails
before connecting. HTTP and UDP are still available.

On the owning executor, use client.trackerExchangeStats() for negotiated
peer counts, actual messages, accepted and rejected URLs and recent
activity. Use client.trackerExchangePeerStats(peer) for one connection.
client.trackerSource(url) distinguishes Original, Magnet, Manual and
Peer Exchange. client.trackerContributor(url) identifies the first
contributor and client.trackerExchangeVerified(url) records whether
an accepted suggestion received a successful announce response.
Keep original URLs and query strings out of user-visible logs.

With enableWebSeed, the engine uses HTTP or HTTPS sources from both
url-list (BEP 19 file-relative ranges) and httpseeds (BEP 17
piece-relative script requests). Use disableUrlSeeds or
disableHttpSeeds to disable either family independently.
Web seeds reuse a connection for up to 64 responses from one
origin when supported. Under a bandwidth limit the scheduler targets 50 ms
of capacity per turn, in 16 KiB blocks up to 1 MiB. Short pieces and file
boundaries can shorten a request. Failed mirrors retry after 500 ms,
doubling the delay up to 60 seconds. Scripts can specify a delay in a 503
response. Other script failures start at 30 seconds. Idle seeds release the
socket and wait for a change in selection or piece availability.

Client events

Keep the future from client.start() and consume client.events as in
the download example. The public event channel and
the bounded peer inbox have different lifetimes and capacity limits.

Event | Meaning

cekStarted | A file-based startup scan may already have put the client in csSeeding. A magnet can still be fetching metadata.

cekMetadataReady | A metadata-only client has populated client.metainfo and is stopping.

cekProgress | Snapshot of piece counts, rates and connected peers. progressSampledAt is the engine's monotonic capture time.

cekPieceStateChanged / cekPieceVerified | A candidate changed state, or a piece passed verification and its write completed.

cekPeerConnected / cekPeerDisconnected | A peer connection changed. Read peerAddr for the event endpoint.

cekTrackerResponse | An announce reported peers, seeders or leechers.

cekInfo / cekError | Read errMsg and retrying. Keep draining even when an operation fails.

cekCompleted | Downloading transitioned to seeding after the whole torrent completed. A startup seed or a completed subset can produce no such event. Check client.wantedComplete for a selection.

cekStopped | Terminal notification. Await the original start future for the final outcome, including storage errors.

Progress events also cover magnet metadata exchange. A zero piece count
can mean the layout is still unknown. downloadRate and uploadRate include
protocol traffic. Use payloadDownloadRate and payloadUploadRate for file
data. client.payloadBytesReceived counts this session's payload, including
web seeds and retries. Existing verified files only affect disk progress.

The first rate check runs after about 500 ms. Each subsequent heartbeat
targets a one-second interval. A peer or rate change halfway through the
interval can trigger another update without moving the next heartbeat.
Use progressDueAt.ticks != 0 to select heartbeats for a graph. Other
events, including metadata refreshes, can update the row immediately.
Measure elapsed time with progressSampledAt and keep a separate wall
clock for date labels. When the executor falls behind, the client skips
missed ticks and reports the actual capture time.

Run live operations on the client executor. Hold client.mtx briefly
for synchronous peer controls and consistent snapshots. Release it before
awaiting file priority changes, playback window changes or
recheckAllPieces(). Those operations acquire the mutex internally.

Call client.stop() for an individual transfer. On application quit, call
client.stopForShutdown() on every active or stopping transfer before
awaiting their start futures and releasing shared resources. Each stopped
tracker request gets up to 500 ms for a reply, including time already spent
waiting during a pause. That wait can overlap resume and peer history
writes. Completion announces retain their own grace period, and shutdown
still waits for outstanding disk operations and checkpoints.

Protocol coverage

Area | Behavior | Specifications

Metainfo | v1, v2 and hybrid files, virtual padding and piece layer proofs | BEP 3, BEP 47, BEP 52

Magnets | Hex and base32 BTIH, BTMH, percent-encoded topics, tracker deduplication, peer hints and file selection | BEP 9, BEP 53

Peer wire | TCP, message stream encryption, fast extension, extension IDs, partial seed signals and piece withdrawals | BEP 6, BEP 10, BEP 21, BEP 54

Discovery | PEX, local discovery, private swarm restrictions and canonical peer priority | BEP 11, BEP 14, BEP 27, BEP 40

DHT | IPv4 and IPv6 routing, PORT exchange, scrape estimates and read-only mode | BEP 5, BEP 32, BEP 33, BEP 43

DHT data | Signed and immutable items, sample replies, single-node queries and sampling leases | BEP 44, BEP 51

Trackers | HTTP, HTTPS and UDP, IPv6 peers, tier metadata, observed IP, UDP URL data and scrape | BEP 7, BEP 12, BEP 15, BEP 24, BEP 41, BEP 48

Distribution | Optional super-seeding and tracker exchange, HTTP and HTTPS web seeds | BEP 16, BEP 17, BEP 19, BEP 28

Connectivity | uTP and relay-assisted hole punching | BEP 29, BEP 55

Module map

The package entry point re-exports the client,
metainfo, pieces, storage and several protocol modules. Import
cps/bittorrent/ratelimit, cps/bittorrent/utp_stream or
cps/bittorrent/peer directly for their lower-level APIs.

Module | Responsibility

bencode | Bencoding parser and encoder

metainfo / metadata | Torrent files, magnets and metadata exchange

magnet_fetch / magnet_sources | HTTPS metadata fetching and validated source hints

webtorrent / websocket_tracker | WebTorrent messages and WebSocket tracker sessions

merkle / hash_exchange | v2 roots, piece layers and peer proofs

peer / peer_protocol / peerid | Connection lifecycle, wire messages, handshake and client identification

pieces | Piece/block state and scheduling

peer_priority | Per-torrent connection order

peer_filter / peer_cache | Local IP rules, labels and verified contact history

network_route | Interface binding, routed DNS and TCP proxy tunnels

ratelimit | Shared upload and download budgets

storage / fast_resume | Multi-file disk I/O, verification and checkpoints

tracker / tracker_exchange | HTTP/HTTPS/UDP announces, scrapes and tracker exchange

webseed | File mirrors and HTTP seed scripts

dht / dht_cache | Kademlia routing, KRPC, items, samples and saved contacts

utp / utp_stream | uTP transport

extensions / pex / holepunch | Negotiation, peer lists and introductions

fast_extension / lsd | Allowed-fast sets and local discovery messages

mse | Message stream encryption

client | Long-running orchestrator

Development

Read the BitTorrent developer guide before changing public
APIs, ownership, protocol state, or execution behavior.

After setup, run the deterministic and loopback suite with
nimble test -y. No public swarm is required.

The optional Lean contracts check observable behavior
independently of the implementation. With Python 3 and the specified Lean
toolchain available, nimble testContracts -y runs the offline probes
against the engine in both replay orders.

The CI workflow installs the latest stable Nim
and logs the Nim and Nimble versions. Each memory manager runs four
parallel groups of offline tests. The worker suite runs in two groups.
ARC also checks documentation coverage. Separate jobs cover WebTorrent
on Linux and parallel file verification, peer shutdown, handshakes, tracker
retries and timer behavior on macOS. The Mac job uses the Homebrew bottle
when it matches the stable channel and falls back to the standard Nim installer.

CI caches the installed Nimble packages and registry index by OS,
architecture, tool versions, manifest, lockfile and setup files. Each job
verifies the cached files and regenerates its paths. An incomplete restore
falls back to a clean install. Test jobs also use ccache
for C compilation, with a 96 MB limit per job and separate caches for each
platform, compiler and test group. Every selected test runs on a cache hit.
The WebTorrent test reuses npm downloads for its lockfile and still runs
npm ci. Use Run workflow in GitHub Actions to repeat all checks.

Run the full suites locally with the commands below. To reproduce a single
CI group, set CPS_TEST_SHARD to its one-based index and group count.
For example, CPS_TEST_MM=arc CPS_TEST_SHARD=2/4 nimble testMms -y runs
the second, sixth and subsequent tests at that interval. Group one also
compiles the public API. Leave the selector unset to run every test.

nimble checkDocs -y
CPS_TEST_MM=arc nimble testMms -y
CPS_TEST_MM=orc nimble testMms -y
CPS_TEST_MM=atomicArc nimble testMms -y
nimble testMt -y
nimble testWebTorrent -y

The WebTorrent job also runs the independent WebTorrent peer test
in both directions. Node.js and the reference client's native WebRTC
package are test dependencies only. The library and Swell do not link them.

With CPS_TEST_MM unset, nimble testMms -y compiles the public API and
runs the offline suite under all three memory managers. nimble testMt -y
runs a separate selection on the worker pool. nimble docs regenerates
the HTML API reference.

Optional interoperability checks use Python 3 on loopback. The HTTPS
fixture creates a temporary local CA with the OpenSSL command-line tools
and supplies it to the test process only. The holepunch fixture requires
the Python bindings for libtorrent 2.x.

python3 tests/bittorrent/interop_https.py
python3 tests/bittorrent/interop_holepunch.py

Benchmarks

Run the cases relevant to your change from the repository root.
Keep the compiler version, flags, volume and host load comparable.

Request scheduling and peer throughput

nim c -d:release -o:/tmp/cps-piece-picker -r benchmarks/piece_picker.nim
nim c -d:release -o:/tmp/cps-requests -r benchmarks/request_pipeline.nim
nim c -d:release -o:/tmp/cps-scheduling -r benchmarks/peer_scheduling.nim
nim c --mm:atomicArc -d:release -o:/tmp/cps-peer-control -r benchmarks/peer_control.nim
nim c --threads:on --mm:atomicArc -d:release -o:/tmp/cps-swarm benchmarks/swarm_transfer.nim
python3 benchmarks/swarm_transfer.py --repeat 3 /tmp/cps-swarm far mixed capped multitail
nim c -d:release -o:/tmp/cps-queue -r benchmarks/connection_queue.nim
nim c -d:release -o:/tmp/cps-webpick -r benchmarks/webseed_picker.nim
nim c -d:release -o:/tmp/cps-candidates -r benchmarks/candidate_index.nim
nim c --threads:on --mm:atomicArc -d:release -d:useMalloc -o:/tmp/cps-unchoke -r benchmarks/unchoke.nim
nim c --threads:on --mm:atomicArc -d:release -d:useMalloc -o:/tmp/cps-seed benchmarks/seed_upload.nim
python3 benchmarks/seed_upload.py --bin /tmp/cps-seed --idle 4 0 2

The unchoke benchmark compares automatic sizing
and a fixed budget of four using the real scheduler and simulated traffic.
Pass trial numbers as arguments to vary arrival order and capacity changes.
The seed benchmark uses a
temporary torrent and independent TCP receivers on loopback. It checks
each block and reports time to first payload, throughput and grant changes.

The picker and request benchmarks measure piece selection, a 250-request
refill across 100,000 pieces and repeated four-block refills. The
scheduling benchmark exercises request
queues and seeks with synthetic peer traces. The control benchmark
checks frame ordering and measures writes per burst and time per frame.

The swarm benchmark
uses loopback TCP peers with controlled delays, rates and request limits.
It reports verified throughput, extra bytes and time spent on the last 10%.
The queue benchmark measures pending peer selection. The web seed benchmark
selects 500 pieces after verifying the first 95,000 of 100,000 in normal
and sequential modes. The candidate benchmark compares a linear scan with
the picker index as the remaining set shrinks.

Memory and storage

nim c -d:release -o:/tmp/cps-allocations -r benchmarks/piece_allocation.nim
nim c -d:release -o:/tmp/cps-bitfield -r benchmarks/verified_bitfield.nim
nim c --mm:atomicArc -d:release -o:/tmp/cps-cache -r benchmarks/cache_reuse.nim
nim c --mm:atomicArc -d:release -o:/tmp/cps-resume -r benchmarks/fast_resume.nim
nim c --mm:atomicArc -d:release -o:/tmp/cps-verify -r benchmarks/verification_scan.nim
nim c --mm:atomicArc -d:release -o:/tmp/cps-storage -r benchmarks/storage_responsiveness.nim
nim c --mm:atomicArc -d:release -o:/tmp/cps-shared-writes -r benchmarks/shared_writes.nim

The allocation benchmark compares lazy and eagerly populated block tables
and measures retained memory across interrupted partial pieces. The
cache benchmark feeds synthetic reads through
the shared upload cache. Its byte counts model storage demand without
accessing a drive. The resume benchmark times initial, unchanged and
modified-file scans. The storage benchmark times disk commits while
sampling a 1 ms timer. The shared writes benchmark
compares one and two writers over four simultaneous transfers. It reports
the median time for all four and for the three behind a write spanning
128 files, with ordinary batches for comparison. Each trial checks the
bytes read back. The resume, storage and shared writes benchmarks accept
a directory as the last argument to test a specific volume. Each uses a
fresh temporary directory and removes it when done.

The verification benchmark checks
every byte on opening and again on recheck. It reports elapsed time, CPU
time, throughput and process peak memory. Pass a parent directory, transfer
count, verification workers and piece size in KiB. For example,
/tmp/cps-verify /Volumes/External 3 4 256 uses three temporary 256 MiB
files and the same shared scheduler as the client.

Progress under load

The piece distribution benchmark
reports picks by file decile and time per refill for an 18,741-piece file.
It compares uniform availability and a scarce tail, with and without a peer
repeatedly suggesting low indices.

nim c --threads:on --mm:atomicArc -d:release -o:/tmp/cps-distribution -r benchmarks/piece_distribution.nim

The progress benchmark runs 18 private
clients on one worker without opening network connections. Six update
their upload counters, six change peer counts and six stay idle. Compare
the number of intervals within 50 ms of one second with the median, 95th
percentile and longest interval. The last argument gives the run time
in seconds.

nim c --threads:on --mm:atomicArc -d:release -o:/tmp/cps-cadence benchmarks/progress_cadence.nim
/tmp/cps-cadence quiet 18
/tmp/cps-cadence phase 7
/tmp/cps-cadence ready 18
/tmp/cps-cadence burst 18

phase changes the peer count between two heartbeats and blocks the
worker for 882 ms across the third deadline. ready adds a callback
that takes 4–132 ms per pass. burst queues 20 callbacks of 7–9 ms per
pass to show what happens when the reactor cannot run timers promptly.
These cases simulate contention inside the benchmark process only.

On macOS the TCP close benchmark starts 22
progress timers on one worker. It fills a loopback socket and sets a
one-second blocking linger for the benchmark only. It measures the ordinary
stream close and the peer close, both directly and through the encryption
and read-ahead wrappers. Compare blocked_us and longest_ms. The timing
depends on the kernel and host load.

The testTrackerPressure variant uses 23 progress timers. It holds the
blocking worker, starts eight announces and four scrapes per swarm against
a silent loopback tracker and cancels them together before closing a peer.
It reports the number of initial connect packets and the intervals within
50 ms of one second.

nim c -r --threads:on --mm:atomicArc -d:release benchmarks/tcp_close.nim
nim c -r --threads:on --mm:atomicArc -d:release -d:testTrackerPressure benchmarks/tcp_close.nim

TCP and uTP loopback

nim c --mm:atomicArc -d:release -o:/tmp/cps-loopback -r benchmarks/loopback_transfer.nim 128
/tmp/cps-loopback 128 --pipeline
nim c --mm:atomicArc -d:release -o:/tmp/cps-utp -r benchmarks/utp_backpressure.nim
nim c -d:release -o:/tmp/cps-utp-timer benchmarks/utp_responsiveness.nim
/tmp/cps-utp-timer 0
/tmp/cps-utp-timer 2
nim c --threads:on --mm:atomicArc -d:release -o:/tmp/cps-burst benchmarks/utp_burst.nim
/tmp/cps-burst
/tmp/cps-burst 1024 3
/tmp/cps-burst 8188 3
/tmp/cps-burst 0 0 -120000000
/tmp/cps-burst --requests 1400 1 0

The TCP benchmark runs a complete seeder and downloader on one worker.
It times the handshake through the final verified piece, then compares the
files byte for byte. The optional number selects the size in MiB. Add
--pipeline to use the asynchronous hash and write queue. Both
listeners bind to loopback and all discovery is disabled.

The uTP backpressure benchmark sends 8 MiB to a reader that pauses for
500 ms, then reads 4 KiB at a time. It checks every byte and reports
whether the writer was still waiting at the end of the pause.

The responsiveness benchmark starts
a 1 ms timer, sends 64 short writes over loopback UDP and checks the
received bytes in order. The argument adds 0–10 ms of simulated delay
per DATA send, defaulting to 2 ms. Compare timer_ms and the number of
immediate completions (inline) with and without delay. The simulated
delay applies only to this benchmark.

The burst benchmark runs two 8 MiB streams. The optional arguments
specify the offset in KiB at which to withhold DATA, the number of
consecutive packets to withhold and the receiver clock offset in
microseconds. The example runs cover clean delivery, midstream loss,
tail loss and a two-minute clock difference. The final example adds
17-byte requests, a 1,400-byte receive window and a 1 MiB stream per
writer. See the benchmark guide for loss and
slow-reader cases with traffic in both directions.
These measurements isolate local costs and do not predict swarm throughput.

License

MIT
```
