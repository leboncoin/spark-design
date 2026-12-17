#!/bin/sh
# Renders every decision tree .mmd in ../<stack>/assets to .png at native size (no 1568px max width),
# then recompresses each rendered .png without loss when optipng is installed.
cd "$(dirname "$0")/.." || exit 1
cfg=$(mktemp); echo '{"flowchart":{"useMaxWidth":false}}' > "$cfg"
opt=1; command -v optipng >/dev/null 2>&1 || { opt=0; echo "optipng not found: PNGs are not optimised" >&2; }
for f in */assets/*.mmd; do
  if npx -y @mermaid-js/mermaid-cli -i "$f" -o "${f%.mmd}.png" -c "$cfg" -s 2 -b white -q; then
    [ "$opt" = 0 ] || optipng -quiet -o2 -strip all "${f%.mmd}.png" || true
  else
    echo "FAIL $f"
  fi
done
rm -f "$cfg"
