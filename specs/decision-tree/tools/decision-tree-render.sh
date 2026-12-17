#!/bin/sh
# Renders every decision tree .mmd in ../<stack>/assets to .png at native size (no 1568px max width).
cd "$(dirname "$0")/.." || exit 1
cfg=$(mktemp); echo '{"flowchart":{"useMaxWidth":false}}' > "$cfg"
for f in */assets/*.mmd; do npx -y @mermaid-js/mermaid-cli -i "$f" -o "${f%.mmd}.png" -c "$cfg" -s 2 -b white -q || echo "FAIL $f"; done
rm -f "$cfg"
