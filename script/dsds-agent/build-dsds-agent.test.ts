import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { keepSectionsFor } from '../dsds-audience.ts'
import { buildAgentCopy } from './build-dsds-agent.ts'

const expect = (actual: any) => ({
  toBe: (expected: unknown) => assert.strictEqual(actual, expected),
  toEqual: (expected: unknown) => assert.deepStrictEqual(actual, expected),
  toHaveLength: (expected: number) => assert.strictEqual(actual.length, expected),
  toContain: (expected: string) => assert.ok(actual.includes(expected), `expected ${JSON.stringify(actual)} to contain ${JSON.stringify(expected)}`),
  not: { toContain: (expected: string) => assert.ok(!actual.includes(expected), `expected ${JSON.stringify(actual)} not to contain ${JSON.stringify(expected)}`) },
})

const sections = [
  { kind: 'guidelines', for: 'human', title: 'H' },
  { kind: 'guidelines', for: 'agent', title: 'A' },
  { kind: 'guidelines', for: 'all', title: 'T' },
  { kind: 'guidelines', title: 'D' },
]
const titles = (value: any) => value.sections.map((s: any) => s.title)

describe('keepSectionsFor', () => {
  test('keeps the sections for all, for the default and for the audience, and drops the other audience', () => {
    expect(titles(keepSectionsFor({ sections }, 'agent'))).toEqual(['A', 'T', 'D'])
    expect(titles(keepSectionsFor({ sections }, 'human'))).toEqual(['H', 'T', 'D'])
  })

  test('filters the entries of a document at every depth, and does not change the input', () => {
    const input = { entries: [{ id: 'a', sections }], shared: [{ id: 's', sections }] }
    const output = keepSectionsFor(input, 'agent') as any
    expect(titles(output.entries[0])).toEqual(['A', 'T', 'D'])
    expect(titles(output.shared[0])).toEqual(['A', 'T', 'D'])
    expect(input.entries[0].sections).toHaveLength(4)
  })
})

describe('buildAgentCopy', () => {
  test('writes the documents of the folder, with the same paths, without the sections for humans', () => {
    const root = mkdtempSync(join(tmpdir(), 'dsds-agent-'))
    mkdirSync(join(root, 'in', 'components'), { recursive: true })
    writeFileSync(join(root, 'in', 'spark.dsds.yaml'), 'entries: []\n')
    writeFileSync(
      join(root, 'in', 'components', 'a.dsds.yaml'),
      'kind: component\nid: a\nsections:\n  - {kind: guidelines, for: human, title: Humain, items: []}\n  - {kind: guidelines, for: agent, title: Agent, items: []}\n',
    )
    writeFileSync(join(root, 'in', 'notes.md'), 'not a document\n')
    expect(buildAgentCopy(join(root, 'in'), join(root, 'out'))).toBe(2)
    const copy = readFileSync(join(root, 'out', 'components', 'a.dsds.yaml'), 'utf8')
    expect(copy).toContain('Agent')
    expect(copy).not.toContain('Humain')
  })
})
