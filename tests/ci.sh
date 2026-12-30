#!/usr/bin/env bash
# Exercise the real planner and publisher against a disposable, local-only Pages remote.
set -euo pipefail
root=$PWD
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
export GIT_ALLOW_PROTOCOL=file GITHUB_REPOSITORY=example/directory GITHUB_EVENT_NAME=push
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0="url.file://$work/pages.insteadOf" GIT_CONFIG_VALUE_0=https://github.com/example/directory.git
export GITHUB_RUN_ID=17 GITHUB_RUN_ATTEMPT=2 GITHUB_OUTPUT="$work/output"
export GITHUB_SHA=1234567890123456789012345678901234567890
export pages="$work/pages" input="$work/input.json"
git init --bare -q "$pages"
git init -q -b master
mkdir -p scripts static/css src/browser
cp "$root/scripts/restore-snapshots.sh" scripts/
touch scripts/sources.ts static/css/style.css src/browser/package-id.ts
git add scripts static src

gh() {
  case "$1 $2" in
    'api '*/matching-refs/*)
      if head=$(git --git-dir="$pages" rev-parse --verify -q refs/heads/gh-pages); then
        echo '[{"ref":"refs/heads/gh-pages","object":{"sha":"'"$head"'"}}]'
      else echo '[]'; fi ;;
    'api '*/git/ref/heads/master) echo "${master:-$GITHUB_SHA}" ;;
    'api '*/git/commits/*) git --git-dir="$pages" log -1 --format=%B "${2##*/}" ;;
    'api '*/runs/17/attempts/2)
      jq -n --arg repo "$GITHUB_REPOSITORY" --arg sha "$GITHUB_SHA" --arg status "${status:-success}" \
        '{path:".github/workflows/build.yml",head_sha:$sha,head_branch:"master",head_repository:{full_name:$repo},event:"push",conclusion:$status}' ;;
    'run download')
      [[ $3 == 17 && $7 == catalogue-17-2 && -f $input ]] || return 1
      mkdir -p "$9"
      cp "$input" "$9/snapshot.json" ;;
    *) return 1 ;;
  esac
}
export -f gh
plan() {
  : > "$GITHUB_OUTPUT"
  bash "$root/scripts/plan-build.sh"
  grep -Fxq "replay=$1" "$GITHUB_OUTPUT"
}
site() {
  mkdir dist
  echo nimble.eu.org > dist/CNAME
  echo "$1" > dist/index.html
  echo stats > dist/stats.json.gz
  echo docs > dist/docs-snapshot.json.gz
}
plan false
export PREVIOUS=bootstrap INPUT_SHA INPUT_KEY
INPUT_KEY=$(sed -n 's/^key=//p' "$GITHUB_OUTPUT")
printf '{"asOfUtc":"%s"}' "$(date -u +%FT%TZ)" > "$input"
INPUT_SHA=$(sha256sum "$input" | cut -d' ' -f1)
site first
touch dist/old.html
bash "$root/scripts/publish-pages.sh"
mv dist first
PREVIOUS=$(git --git-dir="$pages" rev-parse gh-pages)
test "$(git --git-dir="$pages" show -s --format='%an <%ae>' "$PREVIOUS")" = \
  'gabbhack <43146729+gabbhack@users.noreply.github.com>'
test "$(git --git-dir="$pages" show -s --format='%cn <%ce>' "$PREVIOUS")" = \
  'github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>'
echo 'body {}' > static/css/style.css
mkdir tests
touch tests/browser.ts scripts/review-charts.ts ANALYTICS.md
git add static tests scripts ANALYTICS.md
plan true
grep -Fxq "digest=$INPUT_SHA" "$GITHUB_OUTPUT"
GITHUB_EVENT_NAME=schedule plan false
GITHUB_EVENT_NAME=workflow_dispatch plan false
status=failure plan false
input=missing plan false
echo invalid > wrong
input=wrong plan false
echo new > src/browser/package-id.ts
git add src
plan false
: > src/browser/package-id.ts
git add src
plan true
echo new > scripts/sources.ts
git add scripts
plan false

site second
echo '{"asOfUtc":"2000-01-01T00:00:00Z"}' > "$input"
INPUT_SHA=$(sha256sum "$input" | cut -d' ' -f1)
INPUT_KEY=$(sed -n 's/^key=//p' "$GITHUB_OUTPUT")
bash "$root/scripts/publish-pages.sh"
plan false
test "$(git --git-dir="$pages" rev-parse gh-pages^)" = "$PREVIOUS"
test "$(git --git-dir="$pages" show gh-pages:index.html)" = second
git --git-dir="$pages" cat-file -e gh-pages:.nojekyll
if git --git-dir="$pages" cat-file -e gh-pages:old.html 2>/dev/null; then exit 1; fi
mv dist second
site stale
if bash "$root/scripts/publish-pages.sh"; then exit 1; fi
mv dist stale
site obsolete
PREVIOUS=$(git --git-dir="$pages" rev-parse gh-pages)
if master=obsolete bash "$root/scripts/publish-pages.sh"; then exit 1; fi
test "$(git --git-dir="$pages" rev-parse gh-pages)" = "$PREVIOUS"
