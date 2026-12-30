#!/usr/bin/env bash
# Build the next tree directly from the verified artifact. The old tree is never checked out.
set -euo pipefail
[[ $PREVIOUS == bootstrap || $PREVIOUS =~ ^[0-9a-f]{40}$ ]]
[[ $INPUT_KEY =~ ^[0-9a-f]{64}$ && $INPUT_SHA =~ ^[0-9a-f]{64}$ ]]
test -s dist/CNAME
test -s dist/index.html
test -s dist/stats.json.gz
test -s dist/docs-snapshot.json.gz
test ! -e dist/.github
test ! -e dist/.git
touch dist/.nojekyll
git init -q --initial-branch=gh-pages dist
pages_git() {
  git -C dist -c credential.helper= -c 'credential.helper=!gh auth git-credential' "$@"
}
pages_git remote add origin "https://github.com/$GITHUB_REPOSITORY.git"
if [[ $PREVIOUS != bootstrap ]]; then
  pages_git fetch --no-tags --depth=1 origin refs/heads/gh-pages
  test "$(pages_git rev-parse FETCH_HEAD)" = "$PREVIOUS"
  pages_git update-ref HEAD "$PREVIOUS"
fi
pages_git add --force --all
if pages_git diff --quiet --cached; then
  echo 'The published tree is unchanged'
  exit 0
fi
pages_git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit -q --author='gabbhack <43146729+gabbhack@users.noreply.github.com>' \
  -m "deploy: $GITHUB_SHA" -m "Catalogue: $INPUT_KEY $GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT $INPUT_SHA"

test "$(gh api "repos/$GITHUB_REPOSITORY/git/ref/heads/master" --jq .object.sha)" = "$GITHUB_SHA"
test "$(bash scripts/restore-snapshots.sh --revision-only)" = "$PREVIOUS"
pages_git push origin HEAD:refs/heads/gh-pages
