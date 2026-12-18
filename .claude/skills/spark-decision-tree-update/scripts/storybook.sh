#!/bin/sh
# Calls a tool of the public Spark Storybook MCP endpoint (Chromatic), with no key.
# Usage: storybook.sh <tool> [jsonArgs], for example: storybook.sh docs-list, or storybook.sh docs-show '{"id":"components-menu"}'
# Output: the text answer of the tool on stdout.
# Exit codes: 0 on success, 2 for a wrong number of arguments, another non-zero code when the request or the parsing fails.
# Needs curl and python3.
[ "$#" = 1 ] || [ "$#" = 2 ] || { echo "usage: $0 <tool> [jsonArgs]" >&2; exit 2; }
curl -s -X POST https://main--69d967830091f4360fd30d22.chromatic.com/mcp -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
 -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"$1\",\"arguments\":${2:-{\}}}}" \
 | sed -n 's/^data: //p' | python3 -I -c "import json,sys;print(json.load(sys.stdin)['result']['content'][0]['text'])"
