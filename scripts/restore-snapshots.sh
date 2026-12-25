#!/usr/bin/env bash
# Only the last deployment can supply a history baseline.
set -euo pipefail
repo="repos/$GITHUB_REPOSITORY"
# Both restoration and deployment must distinguish an absent branch from an invalid reply.
pages=$(gh api "$repo/git/matching-refs/heads/gh-pages" | jq -er '
  if type == "array" and all(.[];
      (.ref | startswith("refs/heads/gh-pages")) and
      (.object.sha | test("^[0-9a-f]{40}$")))
  then map(select(.ref=="refs/heads/gh-pages"))
  else error("Invalid branch response") end
  | if length == 0 then "" elif length == 1 then .[0].object.sha else error("Multiple published revisions") end')
if [[ ${1:-} == --revision-only ]]; then
  echo "${pages:-bootstrap}"
  exit 0
fi
mkdir -p .cache .build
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
    elif [[ "$name" == review-2026.json ]]; then
      echo "Missing 2026 review on gh-pages." >&2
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
  elif [[ "$name" == review-2026.json ]]; then
    jq -e '(.day | startswith("2026-")) and (.closed | type=="boolean")' "$dest.tmp" >/dev/null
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
if [[ ${1:-} != --docs-only && ${NIMDIR_AS_OF:-} > 2027-01-01 ]]; then
  restore_snapshot review-2026.json .build/restored-review.json
fi
echo "$pages"
