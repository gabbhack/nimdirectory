#!/usr/bin/env bash
set -euo pipefail
script="$PWD/scripts/restore-snapshots.sh"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
export GITHUB_REPOSITORY=example/directory

gh() {
  case "$2" in
    */matching-refs/*) echo pages ;;
    */trees/pages) echo '{"tree":[{"path":"docs-snapshot.json.gz","sha":"docs"},{"path":"stats.json.gz","sha":"stats"}]}' ;;
    */blobs/*) printf '%s' "${2##*/}" | gzip -c | base64 ;;
    *) return 1 ;;
  esac
}
export -f gh
bash "$script" --docs-only
[[ $(cat .cache/docs.json) == docs && ! -e .cache/stats.json ]]
echo newer > .cache/docs.json
bash "$script"
[[ $(cat .cache/docs.json) == newer && $(cat .cache/stats.json) == stats ]]
