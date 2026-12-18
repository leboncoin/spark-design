#!/bin/sh
# Asks the public Context7 MCP endpoint (tool query-docs) about a library, with no key.
# Usage: context7.sh <libraryId> <query>, for example: context7.sh /leboncoin/spark-ios "Package.swift products"
# Output: the text answer of Context7 on stdout.
# Exit codes: 0 on success, 2 for a wrong number of arguments, another non-zero code when the request or the parsing fails.
# Needs curl and python3.
[ "$#" = 2 ] || { echo "usage: $0 <libraryId> <query>" >&2; exit 2; }
q=$(printf '%s' "$2" | python3 -I -c 'import json,sys;print(json.dumps(sys.stdin.read()))')
curl -s -X POST https://mcp.context7.com/mcp -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
 -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"query-docs\",\"arguments\":{\"libraryId\":\"$1\",\"query\":$q}}}" \
 | sed -n 's/^data: //p' | python3 -I -c "import json,sys;print(json.load(sys.stdin)['result']['content'][0]['text'])"
