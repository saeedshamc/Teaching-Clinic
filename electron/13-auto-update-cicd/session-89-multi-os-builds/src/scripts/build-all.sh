#!/bin/bash
# Build for all platforms locally (run on each OS or use CI)
# This script is a helper — you still need to run it on each OS

set -e

echo "Building for all platforms..."
echo "Note: Each platform must be built on its own OS or via CI"

# Install dependencies
npm ci

# Build for current platform only
# For all platforms, use CI or run on each OS
npx electron-builder --publish never

echo "Build complete. Check dist/ for output."
echo ""
echo "For all platforms, use:"
echo "  GitHub Actions: .github/workflows/build-all.yml"
echo "  Or run on each OS separately"
