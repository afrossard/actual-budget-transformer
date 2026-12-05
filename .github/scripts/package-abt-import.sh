#!/usr/bin/env bash
# Packs the release asset the tap's formula installs, with abt-import's image
# pinned by digest (ADR 0008).
#
# Run from the repo root.
# Usage: .github/scripts/package-abt-import.sh <version> <digest> <out-file>

set -euo pipefail

version=$1
digest=$2
out=$3

script=scripts/abt-import
image_line='image=${ABT_IMAGE:-ghcr.io/afrossard/actual-budget-transformer:$version}'

if ! [[ $digest =~ ^sha256:[0-9a-f]{64}$ ]]; then
  echo "package-abt-import: '$digest' is not a sha256 digest" >&2
  exit 1
fi

# A script from another release would pin this release's digest under the
# wrong version, so the tree must be the release commit's.
if ! grep -qxF "version=\"$version\" # x-release-please-version" "$script"; then
  echo "package-abt-import: $script does not carry version $version" >&2
  exit 1
fi

if [[ $(grep -cxF "$image_line" "$script") -ne 1 ]]; then
  echo "package-abt-import: $script needs exactly one line: $image_line" >&2
  exit 1
fi

staging=$(mktemp -d "$(dirname "$out")/.package-abt-import.XXXXXX")
trap 'rm -rf "$staging"' EXIT

top=actual-budget-transformer-$version
mkdir -p "$staging/$top/scripts"
cp -p LICENSE "$staging/$top/"
# Copied first only for its execute bit; awk then rewrites the content.
cp -p "$script" "$staging/$top/$script"
pinned_line="${image_line%\}}@$digest}"
awk -v from="$image_line" -v to="$pinned_line" \
  '$0 == from { print to; next } { print }' \
  "$script" >"$staging/$top/$script"

tar -czf "$out" -C "$staging" "$top"
