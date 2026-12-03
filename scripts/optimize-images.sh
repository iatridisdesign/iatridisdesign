#!/usr/bin/env bash
# Turns full-size photos in assets/originals/ into web-ready images in assets/img/.
#
#   For each photo it makes:
#     assets/img/<name>.webp      1600px on the long side (used in the zoom viewer)
#     assets/img/<name>-sm.webp    800px on the long side (used in grids)
#
# Usage (from the repo folder):   bash scripts/optimize-images.sh
# Needs: macOS `sips` (built in) and `cwebp` (brew install webp).
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=assets/originals
OUT=assets/img
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

shopt -s nullglob nocaseglob
for f in "$SRC"/*.jpg "$SRC"/*.jpeg "$SRC"/*.png "$SRC"/*.heic; do
  name=$(basename "${f%.*}" | tr '[:upper:]' '[:lower:]')
  [ "$name" = logo-bw-2 ] && continue      # unused (mostly blank) image
  for size in 1600 800; do
    suffix=""; [ "$size" = 800 ] && suffix="-sm"
    dest="$OUT/$name$suffix.webp"
    [ "$dest" -nt "$f" ] && continue          # already up to date
    sips -Z "$size" -s format jpeg "$f" --out "$TMP/$name.jpg" >/dev/null
    cwebp -quiet -q 80 -metadata none "$TMP/$name.jpg" -o "$dest"
    echo "made $dest ($(du -h "$dest" | cut -f1))"
  done
done
