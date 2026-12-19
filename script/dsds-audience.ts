// The audience of a DSDS section is its `for` field: `all` (the default), `human` or `agent`.
// The site is for humans and hides the sections for agents. The MCP server is for agents and hides the sections for humans.
export type Audience = 'human' | 'agent'

const OTHER: Record<Audience, string> = { human: 'agent', agent: 'human' }

/** Removes, at every depth, the sections that are only for the other audience. The input is not changed. */
export function keepSectionsFor(value: unknown, audience: Audience): unknown {
  if (Array.isArray(value)) return value.map((v) => keepSectionsFor(v, audience))
  if (value === null || typeof value !== 'object') return value
  const result: Record<string, unknown> = {}
  for (const [key, child] of Object.entries(value)) {
    const kept = key === 'sections' && Array.isArray(child) ? child.filter((s) => s?.for !== OTHER[audience]) : child
    result[key] = keepSectionsFor(kept, audience)
  }
  return result
}
