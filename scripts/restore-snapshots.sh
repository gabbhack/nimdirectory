#!/usr/bin/env bash
# Only the last deployment can supply a history baseline.
set -euo pipefail
repo="repos/$GITHUB_REPOSITORY"
mkdir -p .cache .build
# Return the revision on stdout so jobs can reject a change of publication between restores.
pages=$(gh api "$repo/git/matching-refs/heads/gh-pages" | jq -er '
  if type != "array" then error("Invalid branch response") else . end
  | map(select(.ref=="refs/heads/gh-pages"))
  | if length == 0 then ""
    elif length == 1 and (.[0].object.sha | test("^[0-9a-f]{40}$")) then .[0].object.sha
    else error("Invalid published revision") end')
if [[ -z "$pages" ]]; then
  if [[ ${1:-} == --docs-only ]]; then
    echo '{"schema":1,"projects":[]}' > .cache/docs.json
  else
    echo '{"initialize":"bootstrap"}' > .build/restored-stats.json
  fi
  echo bootstrap
  exit 0
fi
tree=$(gh api "$repo/git/trees/$pages")

restore_snapshot() {
  local name=$1 dest=$2 blob
  blob=$(jq -r --arg name "$name" '.tree[] | select(.path==$name) | .sha' <<< "$tree")
  if [[ -z "$blob" ]]; then
    if [[ "$dest" == .cache/docs.json ]]; then
      echo "Missing published documentation on gh-pages." >&2
    else
      echo "Missing published history on gh-pages. Use NIMDIR_RESET_HISTORY=1 only for an intentional reset." >&2
    fi
    exit 1
  fi
  # gh can try to transform raw gzip data as text. Decode the Git blob ourselves.
  gh api "$repo/git/blobs/$blob" --jq .content | base64 --decode |
    if [[ "$name" == *.gz ]]; then gzip -dc; else cat; fi > "$dest.tmp"
  if [[ "$dest" == .build/restored-stats.json ]]; then
    jq -e '.history | type=="object" and length>0' "$dest.tmp" >/dev/null
  else
    jq -e '.schema == 1 and (.projects | type=="array" and length>0)' "$dest.tmp" >/dev/null
  fi
  mv "$dest.tmp" "$dest"
}

if [[ ${1:-} == --docs-only ]]; then
  restore_snapshot docs-snapshot.json.gz .cache/docs.json
elif [[ ${NIMDIR_RESET_HISTORY:-} == 1 ]]; then
  echo '{"initialize":"reset"}' > .build/restored-stats.json
elif jq -e '.tree | any(.path == "stats.json.gz")' <<< "$tree" >/dev/null; then
  restore_snapshot stats.json.gz .build/restored-stats.json
else
  restore_snapshot stats.json .build/restored-stats.json
fi
echo "$pages"
