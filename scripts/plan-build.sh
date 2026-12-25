#!/usr/bin/env bash
# A renderer-only push may reuse the verified input named by the last deployment.
set -euo pipefail
revision=$(bash scripts/restore-snapshots.sh --revision-only)
echo "revision=$revision" >> "$GITHUB_OUTPUT"

# Hash the entire tracked tree except presentation files. Package IDs also feed collection.
key=$({
  git ls-files -s -z -- . ':(exclude)static/css' ':(exclude)static/img' ':(exclude)src/templates' \
    ':(exclude)src/browser' ':(exclude)scripts/render.ts' ':(exclude)scripts/review.ts' \
    ':(exclude)scripts/review-*.ts' ':(exclude)scripts/insights-pages.ts' ':(exclude)tests' ':(exclude,glob)*.md'
  git ls-files -s -z -- src/browser/package-id.ts
} | sha256sum | cut -d' ' -f1)
echo "key=$key" >> "$GITHUB_OUTPUT"

try_replay() {
  [[ $GITHUB_EVENT_NAME == push && $revision != bootstrap ]] || return 1
  local message pattern source run attempt
  message=$(gh api "repos/$GITHUB_REPOSITORY/git/commits/$revision" --jq .message) || return 1
  pattern="^deploy: ([0-9a-f]{40})"$'\n\n'"Catalogue: $key ([0-9]+)-([0-9]+) ([0-9a-f]{64})$"
  [[ $message =~ $pattern ]] || return 1
  source=${BASH_REMATCH[1]} run=${BASH_REMATCH[2]} attempt=${BASH_REMATCH[3]} digest=${BASH_REMATCH[4]}
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$run/attempts/$attempt" |
    jq -e --arg sha "$source" --arg repo "$GITHUB_REPOSITORY" '
      .conclusion == "success" and .head_branch == "master" and .head_sha == $sha and
      .head_repository.full_name == $repo and .path == ".github/workflows/build.yml" and
      (.event == "push" or .event == "schedule" or .event == "workflow_dispatch")' >/dev/null || return 1
  gh run download "$run" --repo "$GITHUB_REPOSITORY" --name "catalogue-$run-$attempt" --dir .build/input || return 1
  echo "$digest  .build/input/snapshot.json" | sha256sum --check || return 1
  # The scheduled refresh may have failed. Never extend the age by replaying a replay.
  jq -e '(.asOfUtc | sub("\\.[0-9]+Z$";"Z") | fromdateiso8601) as $t |
    $t <= now and now - $t < 86400' .build/input/snapshot.json >/dev/null
}

if try_replay; then
  echo "digest=$digest" >> "$GITHUB_OUTPUT"
  echo 'Reusing the last published catalogue'
  echo 'replay=true' >> "$GITHUB_OUTPUT"
else
  echo 'Collecting a fresh catalogue'
  echo 'replay=false' >> "$GITHUB_OUTPUT"
fi
