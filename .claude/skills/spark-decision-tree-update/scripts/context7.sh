#!/bin/sh
# usage: c7.sh <libraryId> <query>  -> prints the Context7 text answer
q=$(printf '%s' "$2" | python3 -I -c 'import json,sys;print(json.dumps(sys.stdin.read()))')
curl -s -X POST https://mcp.context7.com/mcp -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
 -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"query-docs\",\"arguments\":{\"libraryId\":\"$1\",\"query\":$q}}}" \
 | sed -n 's/^data: //p' | python3 -I -c "import json,sys;print(json.load(sys.stdin)['result']['content'][0]['text'])"
