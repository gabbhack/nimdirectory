#!/usr/bin/env bash
# Only the last deployment can supply a history baseline.
set -euo pipefail
repo="repos/$GITHUB_REPOSITORY"
pages=$(gh api "$repo/git/matching-refs/heads/gh-pages" --jq '.[] | select(.ref=="refs/heads/gh-pages") | .object.sha')
if [[ -z "$pages" ]]; then exit 0; fi
tree=$(gh api "$repo/git/trees/$pages")
mkdir -p .cache

restore_snapshot() {
  local name=$1 dest=$2 blob
  blob=$(jq -r --arg name "$name" '.tree[] | select(.path==$name) | .sha' <<< "$tree")
  if [[ -z "$blob" ]]; then return 0; fi
  # gh can try to transform raw gzip data as text. Decode the Git blob ourselves.
  gh api "$repo/git/blobs/$blob" --jq .content | base64 --decode |
    if [[ "$name" == *.gz ]]; then gzip -dc; else cat; fi > "$dest.tmp"
  mv "$dest.tmp" "$dest"
}

if [[ ! -s .cache/docs.json ]]; then
  restore_snapshot docs-snapshot.json.gz .cache/docs.json
fi
if [[ ${1:-} != --docs-only ]]; then
  restore_snapshot stats.json.gz .cache/stats.json
  if [[ ! -s .cache/stats.json ]]; then restore_snapshot stats.json .cache/stats.json; fi
fi
