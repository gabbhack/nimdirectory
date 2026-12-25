import { nim } from './highlight.ts';
import { review2026 } from './review-model.ts';
import { esc } from './site.ts';

// Edited excerpts from the December 25 READMEs. Pipes mark inline code and the expression to highlight.
type Project = [name: string, description: string, excerpt: string];

export const projectGroups: [category: string, projects: Project[]][] = [
  [
    'Network',
    [
      [
        'breeze',
        'A route reads an integer from the query string, looks up the user and returns JSON.',
        `proc getUser(x: Exchange) {.passive.} =
  let id = Query[int](name: "id").get(x)
  let db = x.resolve(kDb)
  let u = db.query(users).where(users.id == id).findOne(User, db)
  x.|respondJson|(u)`,
      ],
      [
        'http',
        'The HTTP helpers in aoughwl/std can parse a request without opening a socket.',
        '“parseRequest is a pure string→Request parse. Consolidates what Nim 2 splits across std/httpcore and std/uri.”',
      ],
      [
        'net',
        'The socket library in aoughwl/std has separate calls for reading a line, a fixed number of bytes or the whole stream.',
        `|recv(sock, maxBytes)|
readAll
BufferedSocket
recvLine`,
      ],
      [
        'pulse',
        'When the room goes quiet, |recv| can suspend the chat handler. Other tasks keep running while it waits for a message.',
        `proc onChat(s: Session) |{.passive.}| =
  discard s.join("lobby")
  var msg = ""
  while true:
    let k = s.recv(msg)
    if k == kClose: break
    discard s.publish("lobby", k, msg)`,
      ],
      [
        'serve',
        'The HTTP server in aoughwl/std calls a handler for each request. This one always replies with the same greeting.',
        `import serve

serve(8080, proc(req: Request): Response {.closure.} =
  |ok|("hello"))`,
      ],
      [
        'stratus',
        'The health check is a passive procedure. Its response is just two letters.',
        `import stratus

proc health(x: Exchange) |{.passive.}| =
  x.respond(text("ok"))`,
      ],
      [
        'tcp',
        'This module in aoughwl/std exposes operating system sockets directly. The caller supplies the buffers.',
        '“Binds directly to the platform socket API (POSIX / Winsock), hands you raw TcpHandles and caller-owned buffers, and reports failures as status codes, not exceptions.”',
      ],
      [
        'tls',
        'One call resolves the host, connects to it and completes the TLS handshake. Now part of aoughwl/std.',
        `import net, tls

var ctx = newTlsClientContext(verify = true)
var c = |connectTls|(ctx, "example.com", 443)`,
      ],
      [
        'tsuru',
        'The WebSocket client calls |recv| in sequence. A timeout returns |None| and leaves the connection open.',
        `case |ws.recv()|
of Some(message): echo message.data
of None(): echo "Receive deadline expired"`,
      ],
      [
        'ws',
        'The server upgrades a connected socket to WebSocket and echoes each message back. Now part of aoughwl/std.',
        `var conn = |acceptWebSocket|(sock)
var msg: WsMessage
while conn.receive(msg):
  if msg.opcode == opClose: break
  discard conn.sendText("echo: " & msg.data)`,
      ],
    ],
  ],
  [
    'Data',
    [
      [
        'compress',
        'The same string interface supports gzip, Brotli and Zstandard. Now part of aoughwl/std.',
        `import compress

let gz = gzipCompress("...")
let back = |gzipDecompress|(gz)
let br = brotliCompress("...")
let zs = zstdCompress("...")`,
      ],
      [
        'jot',
        'This JSON constructor builds a nested value on top of the standard library’s NIF buffer.',
        `let doc = |%*|{
  "service": "billing",
  "retries": 3,
  "endpoints": ["/invoices", "/payments"],
}
echo $doc`,
      ],
      [
        'lattice',
        'JSON, TOML, YAML and TOON share one NIF token buffer. For compatible data, |asJson| reads the same bytes without making a copy.',
        `import lattice/json

let j = |asJson(root)|
echo j{"server"}{"port"}.getInt`,
      ],
      [
        'sersir',
        'An alias lets a model accept |name| as input for |firstName|. The model also supplies a default for missing visits.',
        `type User |{.serde.}| = object
  firstName {.aliases("name").}: string
  visits {.defaultValue: 0.}: int`,
      ],
      [
        'sersir_json',
        'A borrowed string is a range in the JSON document. The document resolves that range when the program reads the name.',
        `let doc = |fromJsonBorrowed|(input, User[TextSpan])
assert doc[doc.value.firstName] == "Ada"`,
      ],
      [
        'sersir_msgpack',
        'A packet carries a name and a byte sequence. The round trip checks that both survive the conversion.',
        `let bytes = toMsgPack(packet)
let row = |fromMsgPack|(bytes, Packet[string, seq[byte]])
assert row.name == "Ada" and row.raw == packet.raw`,
      ],
      [
        'tome',
        'A NIF plugin checks the TOML literal during compilation. The server starts with the values already parsed.',
        `let defaults = |toml|"""
[server]
host = "0.0.0.0"
port = 9000
"""`,
      ],
      [
        'yurt',
        'A YAML literal sets the server defaults. The parser accepts a subset of YAML 1.2 intended for configuration files.',
        `let defaults = |yaml|"""
server:
  host: 0.0.0.0
  port: 9000
"""`,
      ],
    ],
  ],
  [
    'Web UI',
    [
      [
        'aowlui',
        'The port kept all 1,739 CSS declarations. Comparing selectors caught a missing space that changed which elements a rule matched.',
        `.owner .part     /* descendant */
|.owner.part|      /* both classes on one element */`,
      ],
      [
        'css',
        'The CSS validator catches the missing third argument to |clamp| before the stylesheet reaches a browser.',
        `import css

|validateValue|("width", "clamp(1rem, 2vw)").error
# "clamp() expects 3 arguments, got 2"`,
      ],
      [
        'docs',
        'Each page in this documentation site is a module. Its exported procedure returns a tree of HTML elements.',
        `nav.aowl
layout.aowl
main.aowl
|pages/|
  index.aowl
  nimony/…
  backends/…
  stdlib/…`,
      ],
      [
        'folio',
        'One site definition can supply a live router or generate static HTML. A compile flag selects the static build.',
        `when |defined(folioStatic)|:
  import folio/build
  let report = writeSite(site())`,
      ],
      [
        'html',
        'The HTML registry knows that |href| belongs on a link. The same attribute on a |div| fails the check.',
        `import html

|isAttribute|("a", "href")   # true
isAttribute("div", "href") # false`,
      ],
      [
        'web',
        'A style block lives beside its HTML. The renderer gives the block its own CSS class.',
        `let page = web:
  box:
    |style:|
      color: red
      padding: 10.px 20.px
    h1 "Hello, nimony"`,
      ],
    ],
  ],
  [
    'Tools',
    [
      [
        'glyph',
        'The generator keeps its state between calls so version 7 UUIDs can sort in time order.',
        `var gen = initV7Generator()
case |newV7(gen)|
of Ok(id):
  echo $id
  echo version(id)    # uv7
of Err(e):
  echo e.message`,
      ],
      [
        'loam',
        'A schema assigns types and defaults to environment variables before the application reads them.',
        `import loam/schema

var builder = newSchema()
let portKey = |builder.port|("PORT", default = 8080'u16)
let debugKey = builder.boolean("DEBUG", default = false)`,
      ],
      [
        'obfuscate',
        'The author uses compiler data to test how much a program analysis tool depends on names.',
        `“It works entirely on the compiler's own IR — parsed or typed NIF/AIF — and never on source text.”`,
      ],
      [
        'smartcli',
        'A command’s help text defines its argument parser. The result exposes the selected command, options and arguments as fields.',
        `echo options.input
echo options.output
echo options.verbose
echo |options.command|
echo options.mode`,
      ],
      [
        'tide',
        'The first operation doubles a successful result. The second replaces a failed result with a fallback value.',
        `let doubled = ok[int, string](21).map(proc (v: int): int = v * 2)
let fallback = err[int, string]("nope").|orElse|(ok[int, string](7))`,
      ],
      [
        'vessel',
        'Each request gets its own child resolver. The application can check its service graph before serving requests.',
        `let r = resolver(g).child()
let users = r.need(kUsers)
discard |seal(g)|`,
      ],
    ],
  ],
  [
    'Auth',
    [
      [
        'aegis',
        'A role can grant permission to read and update posts while leaving deletion off limits.',
        `assert acl.can(p, "posts.update")
assert acl.can(p, "posts.read")
assert not acl.can(p, |"posts.delete"|)`,
      ],
      [
        'anchor',
        'This request handler reads a visitor’s theme preference from a cookie.',
        `proc remember(x: Exchange) {.passive.} =
  let jar = |cookies(x)|
  let theme = jar.get("theme")`,
      ],
      [
        'helm',
        'A server-side session remembers how many times a visitor has called a route.',
        `proc counter(x: Exchange) {.passive.} =
  let s = |sessionOf(x)|
  let n = s.getInt("n", 0) + 1
  s.putInt("n", n)
  x.respond(text($n))`,
      ],
      [
        'oath',
        'An access check returns a principal on success or an error. The caller handles both outcomes explicitly.',
        `case |verifyAccess|(token.token, key, cfg, now)
of Ok(p): discard
of Err(e): discard`,
      ],
      [
        'sigil',
        'The example builds a set of token claims that identifies the issuer, subject, audience and expiry time.',
        `let claims = %*{
  "iss": "example-api",
  "sub": "user-1",
  "aud": "example-web",
  |"exp"|: int(now + 900)
}`,
      ],
    ],
  ],
  [
    'SQL',
    [
      [
        'dokime',
        'The compiler checks a query against SQLite. The selected columns become named fields, with types taken from the database.',
        `let db = connect("myapp.db")
let row = query(db, "SELECT id, name FROM users WHERE id = ?", 42'i64)
echo row.id    # int64
echo |row.name|  # string`,
      ],
      [
        'siphon',
        'One schema defines the user model and the database columns. It records which fields must be unique and which can be null.',
        `|schema| users:
  model User
  id         increments
  email      text unique
  name       text
  active     bool default true
  bio        text nullable
  created_at timestamp default now`,
      ],
    ],
  ],
];

function example([name, description, excerpt]: Project) {
  const project = review2026.nimony.find(({ id }) => id.endsWith('~' + name));
  if (!project) throw Error('Unknown December 25 project: ' + name);
  const source = `https://github.com/gabbhack/nimdirectory/blob/${review2026.revision}/pkg/${esc(project.id)}.md`;
  const text = description
    .split('|')
    .map((s, i) => (i % 2 ? `<code>${esc(s)}</code>` : esc(s)))
    .join('');
  const sample = excerpt.startsWith('“')
    ? `<blockquote>${esc(excerpt)}</blockquote>`
    : '<pre><code>' +
      excerpt
        .split('|')
        .map((s, i) => (i % 2 ? `<mark>${esc(s)}</mark>` : nim(s)))
        .join('') +
      '</code></pre>';
  return `<section class="rv-example" id="example-${esc(name)}">
    <div><h3><a href="${source}">${esc(name)}</a></h3><p>${text}</p></div>${sample}</section>`;
}

export function projectChapter() {
  const headline = `${review2026.nimony.length} projects for Nimony`;
  const body = `${projectGroups[0][1].length} projects handle networking, from opening sockets with tcp to running WebSocket chat rooms with pulse.`;
  const link = (name: string, label = name) =>
    `<a href="#example-${esc(name)}">${esc(label).replace('_', '_<wbr>')}</a>`;
  const columns = projectGroups.map(
    ([category, projects]) =>
      `<div class="rv-column" role="group" aria-label="${esc(category)}">
      ${projects.map(([name]) => link(name)).join('')}
      <strong>${esc(category)} <span>${projects.length}</span></strong></div>`,
  );
  const graphic = `<figure class="rv-index"><figcaption><h2>${headline}</h2><p>${body}</p></figcaption>${columns.join('')}</figure>`;
  const examples = projectGroups.flatMap(([, projects]) => projects.map(example)).join('');
  const html = `<section id="nimony" class="rv-projects">${graphic}
    <nav class="rv-features" aria-label="Featured examples">
      ${link('pulse', 'Passive procedures')}${link('lattice', 'NIF buffers')}${link('tome', 'Compile-time TOML')}
      <span>From the READMEs</span>
    </nav>
    <div class="rv-examples">${examples}</div>
    <div class="rv-note">Projects grouped by their main use. <a href="/nimony/">Browse projects →</a></div>
  </section>`;
  return { id: 'nimony', label: 'Nimony', headline, html, graphic, description: headline + '. ' + body };
}
