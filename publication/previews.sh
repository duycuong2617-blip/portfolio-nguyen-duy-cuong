#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/../docs/v7.0"
mkdir -p preview
for file in 0*.pdf; do
  pdftoppm -singlefile -f 1 -l 1 -scale-to-x 340 -scale-to-y -1 -jpeg -jpegopt quality=91 "$file" "preview/${file:0:2}"
done
