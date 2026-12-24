#!/usr/bin/env bash
# Only the last deployment can supply a history baseline.
set -euo pipefail
repo="repos/$GITHUB_REPOSITORY"
mkdir -p .cache
pages=$(gh api "$repo/git/matching-refs/heads/gh-pages" --jq '.[] | select(.ref=="refs/heads/gh-pages") | .object.sha')
if [[ -z "$pages" ]]; then
  if [[ ${1:-} != --docs-only ]]; then echo '{"initialize":"bootstrap"}' > .cache/stats.json; fi
  exit 0
fi
tree=$(gh api "$repo/git/trees/$pages")

restore_snapshot() {
  local name=$1 dest=$2 blob
  blob=$(jq -r --arg name "$name" '.tree[] | select(.path==$name) | .sha' <<< "$tree")
  if [[ -z "$blob" ]]; then
    if [[ "$dest" == .cache/docs.json ]]; then return 0; fi
    echo "Missing published history on gh-pages. Use NIMDIR_RESET_HISTORY=1 only for an intentional reset." >&2
    exit 1
  fi
  # gh can try to transform raw gzip data as text. Decode the Git blob ourselves.
  gh api "$repo/git/blobs/$blob" --jq .content | base64 --decode |
    if [[ "$name" == *.gz ]]; then gzip -dc; else cat; fi > "$dest.tmp"
  if [[ "$dest" == .cache/stats.json ]]; then
    jq -e '.history | type=="object" and length>0' "$dest.tmp" >/dev/null
  fi
  mv "$dest.tmp" "$dest"
}

if [[ ! -s .cache/docs.json ]]; then
  restore_snapshot docs-snapshot.json.gz .cache/docs.json
fi
if [[ ${1:-} == --docs-only ]]; then exit 0; fi
if [[ ${NIMDIR_RESET_HISTORY:-} == 1 ]]; then
  echo '{"initialize":"reset"}' > .cache/stats.json
elif jq -e '.tree | any(.path == "stats.json.gz")' <<< "$tree" >/dev/null; then
  restore_snapshot stats.json.gz .cache/stats.json
else
  restore_snapshot stats.json .cache/stats.json
fi
