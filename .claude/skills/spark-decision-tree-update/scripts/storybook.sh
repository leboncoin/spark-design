#!/bin/sh
# usage: storybook.sh <tool> [jsonArgs]   e.g. storybook.sh docs-list   |   storybook.sh docs-show '{"id":"components-menu"}'
curl -s -X POST https://main--69d967830091f4360fd30d22.chromatic.com/mcp -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
 -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"$1\",\"arguments\":${2:-{\}}}}" \
 | sed -n 's/^data: //p' | python3 -I -c "import json,sys;print(json.load(sys.stdin)['result']['content'][0]['text'])"
