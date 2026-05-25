#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: $0 <major|minor|patch>"
  exit 1
}

[[ $# -ne 1 ]] && usage

BUMP="$1"
[[ "$BUMP" =~ ^(major|minor|patch)$ ]] || usage

# Get latest semver tag, default to v0.0.0 if none exists
CURRENT=$(git tag --sort=-v:refname | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | head -1 || true)
CURRENT="${CURRENT:-v0.0.0}"

MAJOR=$(echo "$CURRENT" | cut -d. -f1 | tr -d 'v')
MINOR=$(echo "$CURRENT" | cut -d. -f2)
PATCH=$(echo "$CURRENT" | cut -d. -f3)

case "$BUMP" in
  major) MAJOR=$((MAJOR + 1)); MINOR=0; PATCH=0 ;;
  minor) MINOR=$((MINOR + 1)); PATCH=0 ;;
  patch) PATCH=$((PATCH + 1)) ;;
esac

NEXT="v${MAJOR}.${MINOR}.${PATCH}"

echo "Current: ${CURRENT}"
echo "Next:    ${NEXT}"
echo ""
read -rp "Tag and push ${NEXT}? [y/N] " CONFIRM
[[ "$CONFIRM" =~ ^[Yy]$ ]] || { echo "Aborted."; exit 0; }

git tag "$NEXT"
git push origin "$NEXT"
echo "Done. GitHub Actions will build and publish the container."
