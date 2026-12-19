// Usage: node script/dsds-agent/build-dsds-agent.ts [--in dsds] [--out dist/dsds-agent]
//   --in   the folder of the DSDS documents, default dsds. --out: the folder to write, default dist/dsds-agent. Both resolve from the current folder.
// Writes a copy of every `.dsds.yaml` file of the input folder, with the same paths, without the sections that have `for: human`.
// The MCP server (`.mcp.json`) reads this copy, so that an agent gets the sections for `all` and for `agent`.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { parse, stringify } from 'yaml'
import { keepSectionsFor } from '../dsds-audience.ts'

export function buildAgentCopy(inDir: string, outDir: string): number {
  rmSync(outDir, { recursive: true, force: true })
  let count = 0
  for (const name of readdirSync(inDir, { recursive: true }) as string[]) {
    if (!name.endsWith('.dsds.yaml')) continue
    const document = keepSectionsFor(parse(readFileSync(join(inDir, name), 'utf8')), 'agent')
    mkdirSync(dirname(join(outDir, name)), { recursive: true })
    writeFileSync(join(outDir, name), stringify(document, { lineWidth: 0 }))
    count++
  }
  return count
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { in: { type: 'string', default: 'dsds' }, out: { type: 'string', default: 'dist/dsds-agent' } } })
  const count = buildAgentCopy(resolve(values.in), resolve(values.out))
  console.log(`${count} documents written to ${values.out}`)
}
