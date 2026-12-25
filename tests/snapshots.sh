#!/usr/bin/env bash
set -euo pipefail
script="$PWD/scripts/restore-snapshots.sh"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
export GITHUB_REPOSITORY=example/directory
unset NIMDIR_RESET_HISTORY NIMDIR_AS_OF
export revision=1234567890123456789012345678901234567890
export refs='[{"ref":"refs/heads/gh-pages","object":{"sha":"'"$revision"'"}}]'
export tree='{"tree":[{"path":"docs-snapshot.json.gz","sha":"docs"},{"path":"stats.json.gz","sha":"stats"}]}'
export stats='{"history":{"7":{"points":[]}}}'
export docs='{"schema":1,"projects":[{"id":"lib","repo":"org/lib","versions":[]}]}'

gh() {
  case "$2" in
    */matching-refs/*) echo "$refs" ;;
    */trees/"$revision") echo "$tree" ;;
    */blobs/docs) echo "$docs" | gzip -c | base64 ;;
    */blobs/stats) echo "$stats" | gzip -c | base64 ;;
    */blobs/legacy) echo "$stats" | base64 ;;
    */blobs/review) echo "$review" | base64 ;;
    *) return 1 ;;
  esac
}
export -f gh
[[ $(bash "$script" --revision-only) == "$revision" && ! -e .cache && ! -e .build ]]
prefix=${refs/gh-pages/gh-pages-preview}
[[ $(refs="$prefix" bash "$script" --revision-only) == bootstrap ]]
[[ $(bash "$script" --docs-only) == "$revision" ]]
[[ $(cat .cache/docs.json) == "$docs" && ! -e .build/restored-stats.json ]]
echo newer > .cache/docs.json
[[ $(bash "$script") == "$revision" ]]
[[ $(cat .cache/docs.json) == newer && $(cat .build/restored-stats.json) == "$stats" ]]

export review='{"day":"2026-12-31","closed":false}'
with_review=$(jq -c '.tree += [{"path":"review-2026.json","sha":"review"}]' <<< "$tree")
[[ $(tree="$with_review" NIMDIR_AS_OF=2026-12-31T23:59:59Z bash "$script") == "$revision" && ! -e .build/restored-review.json ]]
[[ $(tree="$with_review" NIMDIR_AS_OF=2027-01-01T00:00:00Z bash "$script") == "$revision" ]]
[[ $(cat .build/restored-review.json) == "$review" ]]
if NIMDIR_AS_OF=2027-01-01T00:00:00Z bash "$script" 2> error.log; then exit 1; fi
grep -q 'Missing 2026 review' error.log
if tree="$with_review" review='{}' NIMDIR_AS_OF=2027-01-01T00:00:00Z bash "$script" 2> error.log; then exit 1; fi
[[ $(cat .build/restored-review.json) == "$review" ]]

bash "$script" --docs-only
[[ $(cat .cache/docs.json) == "$docs" && $(cat .build/restored-stats.json) == "$stats" ]]
for invalid in 'not JSON' '{"schema":1,"projects":[]}' '{"schema":2,"projects":[{}]}'; do
  if docs="$invalid" bash "$script" --docs-only 2> error.log; then exit 1; fi
  [[ $(cat .cache/docs.json) == "$docs" ]]
done

tree='{"tree":[{"path":"stats.json","sha":"legacy"}]}'
stats='{"history":{"8":{"points":[]}}}'
bash "$script"
[[ $(cat .build/restored-stats.json) == "$stats" ]]

# Neither a stale local copy, a missing blob nor an invalid snapshot may bootstrap.
if stats='{"history":{}}' bash "$script"; then exit 1; fi
tree='{"tree":[]}'
if bash "$script" --docs-only 2> error.log; then exit 1; fi
grep -q 'Missing published documentation' error.log
if bash "$script" 2> error.log; then exit 1; fi
grep -q 'Missing published history' error.log
for malformed in '{}' '[{}]' '[{"ref":null}]' '[{"ref":"refs/heads/gh-pages-old"}]' '[null]'; do
  if refs="$malformed" bash "$script" 2> error.log; then exit 1; fi
  if refs="$malformed" bash "$script" --revision-only 2> error.log; then exit 1; fi
done
if refs='[{"ref":"refs/heads/gh-pages"}]' bash "$script" 2> error.log; then exit 1; fi
if refs='[{"ref":"refs/heads/gh-pages","object":{"sha":""}}]' bash "$script" 2> error.log; then exit 1; fi
[[ $(cat .cache/docs.json) == "$docs" && $(cat .build/restored-stats.json) == "$stats" ]]

NIMDIR_RESET_HISTORY=1 bash "$script"
jq -e '.initialize=="reset"' .build/restored-stats.json >/dev/null
refs='[]'
[[ $(bash "$script") == bootstrap ]]
jq -e '.initialize=="bootstrap"' .build/restored-stats.json >/dev/null
[[ $(bash "$script" --docs-only) == bootstrap ]]
jq -e '.schema == 1 and .projects == []' .cache/docs.json >/dev/null
