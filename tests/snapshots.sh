#!/usr/bin/env bash
set -euo pipefail
script="$PWD/scripts/restore-snapshots.sh"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
export GITHUB_REPOSITORY=example/directory
unset NIMDIR_RESET_HISTORY
export tree='{"tree":[{"path":"docs-snapshot.json.gz","sha":"docs"},{"path":"stats.json.gz","sha":"stats"}]}'
export stats='{"history":{"7":{"points":[]}}}'

gh() {
  case "$2" in
    */matching-refs/*) echo "${pages_ref-pages}" ;;
    */trees/pages) echo "$tree" ;;
    */blobs/docs) echo docs | gzip -c | base64 ;;
    */blobs/stats) echo "$stats" | gzip -c | base64 ;;
    */blobs/legacy) echo "$stats" | base64 ;;
    *) return 1 ;;
  esac
}
export -f gh
bash "$script" --docs-only
[[ $(cat .cache/docs.json) == docs && ! -e .build/restored-stats.json ]]
echo newer > .cache/docs.json
bash "$script"
[[ $(cat .cache/docs.json) == newer && $(cat .build/restored-stats.json) == "$stats" ]]

bash "$script" --docs-only
[[ $(cat .cache/docs.json) == docs && $(cat .build/restored-stats.json) == "$stats" ]]

tree='{"tree":[{"path":"stats.json","sha":"legacy"}]}'
stats='{"history":{"8":{"points":[]}}}'
bash "$script"
[[ $(cat .build/restored-stats.json) == "$stats" ]]

# Neither a stale local copy, a missing blob nor an invalid snapshot may bootstrap.
if stats='{"history":{}}' bash "$script"; then exit 1; fi
tree='{"tree":[]}'
bash "$script" --docs-only
jq -e '.schema == 1 and .projects == []' .cache/docs.json >/dev/null
if bash "$script" 2> error.log; then exit 1; fi
grep -q 'Missing published history' error.log
[[ $(cat .build/restored-stats.json) == "$stats" ]]

NIMDIR_RESET_HISTORY=1 bash "$script"
jq -e '.initialize=="reset"' .build/restored-stats.json >/dev/null
pages_ref='' bash "$script"
jq -e '.initialize=="bootstrap"' .build/restored-stats.json >/dev/null
