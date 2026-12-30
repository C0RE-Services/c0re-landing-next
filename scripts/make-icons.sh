#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
magick -background none app/icon.svg -resize 180x180 -depth 8 PNG24:app/apple-icon.png
magick -background none app/icon.svg -define icon:auto-resize=64,48,32,16 app/favicon.ico
