#!/bin/bash
# Create icon.icns from a PNG file
# Usage: ./make-icon.sh icon.png

set -e

if [ -z "$1" ]; then
  echo "Usage: $0 <png-file>"
  exit 1
fi

ICONSET="icon.iconset"
mkdir -p "$ICONSET"

# Generate all required sizes
for size in 16 32 128 256 512; do
  sips -z $size $size "$1" --out "$ICONSET/icon_${size}x${size}.png" >/dev/null
  sips -z $((size*2)) $((size*2)) "$1" --out "$ICONSET/icon_${size}x${size}@2x.png" >/dev/null
done

# Create icns
iconutil -c icns "$ICONSET" -o icon.icns
rm -rf "$ICONSET"
echo "Created icon.icns"
