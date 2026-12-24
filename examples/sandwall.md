# sandwall examples

[sandwall](https://nimble.eu.org/pkg/sandwall.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/capocasa/sandwall/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=sandwall-0b3cc6d91609fdeb)

```nim
restrict(rules)            # parsed policy: fs rules first, then the net wall
forkNimbox / exec          # fork a child, where you restrict() then exec()
```

## [Example 2](https://nimble.eu.org/examples/?example=sandwall-83359dfa46c725cf)

```nim
let rules = loadPolicy(path, projectDir)  # one file; discovery/cascade is the caller's job
let rules2 = parsePolicy(text, projectDir)
case rules.checkPath(somePath)   # akWritable / akReadOnly / akAsk / akDeny
let r = rules.resolve()   # writable, readonly, denied (+ *Self one-level
                          # roots), hosts
restrict(rules, projectDir, policyPath = path)   # fs + net, one call
```

## [Example 3](https://nimble.eu.org/examples/?example=sandwall-0c70df7f744c2713)

```nim
import sandwall

# fork a child, restrict it, exec the untrusted command, wait
let pid = forkNimbox()
if pid == 0:
  restrict(["/tmp", "/home/me/work"], read = ["/usr", "/bin", "/lib"])
  exec(["ls", "-la"])
  exitnow(127)   # only if exec failed
let code = wait(pid)

# the parent never called restrict, so it stays fully privileged
```

## [Example 4](https://nimble.eu.org/examples/?example=sandwall-6b6add6308a428d7)

```nim
restrict(["/tmp", "/home/me/work"])          # paths only
restrict(rules, projectDir, policyPath)       # full policy, fs + net
```

## [Example 5](https://nimble.eu.org/examples/?example=sandwall-c7afa097a0666df5)

```nim
proc restrict(writable: openArray[string]; read: openArray[string] = [])
```
