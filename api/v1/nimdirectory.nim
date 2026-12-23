## Read a package from the public directory. Compile with -d:ssl.
import std/[httpclient, json, strutils]

proc packageInfo*(id: string, origin = "https://nimble.eu.org"): JsonNode =
  if id.len == 0 or id[0] notin Letters + Digits + {'_'} or
      not id.allCharsInSet(Letters + Digits + {'_', '.', '~', '-'}):
    raise newException(ValueError, "Expected a package ID")
  let client = newHttpClient(timeout = 15_000)
  defer: client.close()
  result = parseJson(client.getContent(origin & "/api/v1/packages/" & id & ".json"))

when isMainModule:
  import std/os
  if paramCount() notin 1..2: quit("Usage: nimdirectory <package ID> [origin]")
  echo (if paramCount() == 2: packageInfo(paramStr(1), paramStr(2)) else: packageInfo(paramStr(1))).pretty
