#!/usr/bin/env bash
# Semantic release — bump version + update CHANGELOG from conventional commits.
# Usage: ./release.sh [major|minor|patch|auto] [--dry-run]
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

MODE="${1:-auto}"; DRY="${2:-}"
LAST_TAG=$(git describe --tags --abbrev=0 2>/dev/null || echo "v0.0.0")
LAST_VER="${LAST_TAG#v}"
MAJOR=${LAST_VER%%.*}; REST=${LAST_VER#*.}; MINOR=${REST%%.*}; PATCH=${REST##*.}

# decide bump from commits since last tag
if [ "$MODE" = "auto" ]; then
  COMMITS=$(git log --format=%s "$LAST_TAG"..HEAD 2>/dev/null || git log --format=%s)
  if echo "$COMMITS" | grep -qE '^[a-z]+(\(.+\))?!:'; then MODE=major
  elif echo "$COMMITS" | grep -qE '^feat(\(.+\))?:'; then MODE=minor
  else MODE=patch; fi
fi

case "$MODE" in
  major) MAJOR=$((MAJOR+1)); MINOR=0; PATCH=0 ;;
  minor) MINOR=$((MINOR+1)); PATCH=0 ;;
  patch) PATCH=$((PATCH+1)) ;;
  *) echo "unknown mode: $MODE"; exit 1 ;;
esac
NEW="v$MAJOR.$MINOR.$PATCH"
echo "bump: $LAST_TAG → $NEW (mode=$MODE)"

# changelog section
{
  echo "## [$NEW] - $(date +%Y-%m-%d)"
  git log --format='- %s' "$LAST_TAG"..HEAD 2>/dev/null | grep '^feat' | sed 's/^- //' | sed 's/^/- /' || true
  echo ""
} > /tmp/changelog-section.md

if [ "$DRY" != "--dry-run" ]; then
  # prepend to CHANGELOG.md
  if [ -f CHANGELOG.md ]; then
    { cat /tmp/changelog-section.md; echo; cat CHANGELOG.md; } > CHANGELOG.md.new && mv CHANGELOG.md.new CHANGELOG.md
  else
    { echo "# Changelog"; echo; cat /tmp/changelog-section.md; } > CHANGELOG.md
  fi
  git add CHANGELOG.md
  git commit -qm "chore(release): $NEW"
  git tag -a "$NEW" -m "release $NEW"
  echo "tagged $NEW"
else
  echo "dry-run — would create $NEW and update CHANGELOG.md"
  cat /tmp/changelog-section.md
fi
