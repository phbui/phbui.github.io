#!/bin/sh
# Builds the whole site into a new folder: the map at / and the academic page at /academic/.
# Run from the top of the repository: sh working-model/tools/site.sh dist
# It needs Node and Python 3.12 or later, and fetches esbuild and Pillow.
set -eu
out=$1
[ ! -e "$out" ] || { echo "$out exists already"; exit 1; }
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
npm install --silent --no-audit --no-fund --prefix "$tmp" @esbuild/linux-x64@0.28.2
python3 -m venv "$tmp/venv"; "$tmp/venv/bin/pip" install --quiet pillow==12.0.0
ESBUILD="$tmp/node_modules/@esbuild/linux-x64/bin/esbuild" "$tmp/venv/bin/python" working-model/tools/build.py "$out"
find "$out" -name '*.gz' -delete # GitHub Pages packs the files itself
cp -R public/academic "$out/academic"
