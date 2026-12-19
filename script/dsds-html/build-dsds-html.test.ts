// The own DSDS to HTML generator (script/dsds-html/build-dsds-html.ts): reading a project, addresses, inline links, reused rules, relations,
// pages, search, succession, loops, layout, images, the command line and the list of problem types.
import assert from 'node:assert/strict'
import { before as beforeAll, describe, test } from 'node:test'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { Window } from 'happy-dom'
import {
  addressesOf,
  buildSite,
  CONFLICT_SECTION,
  isNodeSupported,
  loadProject,
  MIN_NODE,
  renderMarkdown,
  renderSite,
  RULES_WITHOUT_EVIDENCE,
  slugify,
  successionOf,
  type Project,
} from './build-dsds-html.ts'

const ROOT = resolve(import.meta.dirname, '..', '..')

// The few matchers this suite uses, on top of node:assert.
const shown = (value: unknown) => JSON.stringify(value).slice(0, 200)
const expect = (actual: any) => ({
  toBe: (expected: unknown) => assert.strictEqual(actual, expected),
  toEqual: (expected: unknown) => assert.deepStrictEqual(actual, expected),
  toContain: (expected: unknown) => assert.ok(actual.includes(expected), `expected ${shown(actual)} to contain ${JSON.stringify(expected)}`),
  toBeLessThan: (expected: number) => assert.ok(actual < expected, `expected ${actual} to be less than ${expected}`),
  toBeGreaterThanOrEqual: (expected: number) => assert.ok(actual >= expected, `expected ${actual} to be at least ${expected}`),
  not: {
    toContain: (expected: unknown) => assert.ok(!actual.includes(expected), `expected ${shown(actual)} not to contain ${JSON.stringify(expected)}`),
  },
})

const BASE = `
schemaVersion: 0.25.1
entries:
  - kind: system
    id: sys
    name: Système <b>X</b>
    description: Le système.
    sections:
      - kind: section
        for: all
        title: À propos
        freeform:
          - title: Les plateformes
            body: Un texte.
            items:
              - title: Sous-partie
                body: Un détail.
    $extensions:
      com.figma:
        fileKey: SysKey
shared:
  - id: shared-a11y
    name: Accessibilité partagée
    sections:
      - kind: guidelines
        for: all
        items:
          - id: touch-target
            level: must
            statement: Une zone tactile de **44 px**.
            evidence:
              - href: https://example.com/wcag
                role: WCAG 2.5.5
            checks:
              - kind: programmatic
                href: https://example.com/test
                role: test
                note: Un test axe.
              - kind: manual
                note: Une revue.
          - id: label
            level: should
            statement: Un label visible.
refs:
  - href: ./components/button.dsds.yaml
    rel: file
  - href: ./components/link.dsds.yaml
    rel: file
  - href: ./components/icon-button.dsds.yaml
    rel: file
  - href: ../outside.dsds.yaml
    rel: file
  - href: ./components/missing.dsds.yaml
    rel: file
`

const BUTTON = `
kind: component
id: button
name: Button <img src=x onerror=alert(1)>
description: |-
  Voir <dsds:link> et [la règle](dsds:shared-a11y#touch-target).

  Code \`<dsds:nope>\` et [ref][r], <DSDS:link>, [encodé](dsds:shared-a11y%23label), [cassé](dsds:ghost).

  \`\`\`
  <dsds:in-fence>
  \`\`\`

  [r]: dsds:link
metadata:
  group: component.actions
  tags: [actions]
  status:
    status: deprecated
    deprecationNotice: Remplacé par le lien.
    replacedBy:
      - to: link
sections:
  - kind: definitions
    for: all
    items:
      - term: Primaire
        definition: L'action principale.
        usage: Une par écran.
  - kind: guidelines
    for: agent
    framing: how-to-use
    title: Pour un agent
    items:
      - level: must-not
        statement: "Ne pas écrire <script>alert(1)</script> ni le \`appearance\`."
        checks:
          - kind: programmatic
            href: npm:@spark-ui/components
            role: type-check
  - kind: guidelines
    for: human
    framing: when-to-use
    items:
      - level: should
        statement: Utiliser pour une action. Voir <dsds:link>.
        alternatives:
          - to: link
      - level: may
        statement: Un point facultatif.
      - level: should-not
        statement: Éviter ceci.
  - kind: guidelines
    for: all
    items:
      - level: must
        refs:
          - to: shared-a11y#touch-target
            rel: same-as
      - level: must
        id: chain
        refs:
          - to: button#reuse-one
            rel: same-as
      - id: reuse-one
        level: must
        refs:
          - to: shared-a11y#touch-target
            rel: same-as
      - level: should
        refs:
          - to: ghost#nothing
            rel: same-as
        statement: Une règle dont la cible manque.
  - kind: steps
    for: all
    ordered: true
    items:
      - title: Installer le paquet
        description: Lancer \`npm i\`.
        uses:
          - to: link
  - kind: examples
    for: all
    items:
      - id: simple
        title: Bouton simple
        description: |-
          Un bouton.

          \`\`\`tsx
          <Button>Ok</Button>
          \`\`\`
uses:
  - to: link
alternatives:
  - to: link
refs:
  - href: https://example.com/design
    rel: design
    role: Fichier Figma
source:
  - platform: web
    href: npm:@spark-ui/components/button
    role: Spark web
imports:
  - platform: web
    code: import { Button } from '@spark-ui/components/button'
    package: "@spark-ui/components"
specs:
  - href: npm:@spark-ui/components/button
    role: Les types
traits:
  - traitType: variant
    kind: enum
    id: design
    description: Le remplissage.
    values:
      - id: filled
        description: Plein.
      - id: ghost
        name: Fantôme
        description: Sans fond.
  - traitType: state
    kind: boolean
    id: isLoading
    description: Un spinner.
combos:
  - subject: design.ghost
    level: must
    items:
      - design.filled
    note: Jamais ensemble.
$extensions:
  com.figma:
    fileKey: AbC
    nodeId: 12:34
    specs:
      fileKey: SpecKey
      nodeId: 5:6
`

const LINK = `
kind: component
id: link
name: Lien
description: Un lien.
metadata:
  group: component.actions
sections:
  - kind: guidelines
    for: all
    items:
      - level: should
        statement: Un lien mène à une page.
`

const ICON_BUTTON = `
kind: token
id: icon-button
name: Icon button
extends:
  - to: button
metadata:
  group: other
`

const OUTSIDE = `
kind: component
id: outside
name: Dehors
`

/** Writes the files, by path, into a new temporary folder, and returns the folder. */
function writeTree(prefix: string, files: Record<string, string>): string {
  const root = mkdtempSync(join(tmpdir(), prefix))
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), text)
  }
  return root
}

function makeProject(extra: Record<string, string> = {}): string {
  const root = writeTree('dsds-html-', {
    'docs/spark.dsds.yaml': BASE,
    'docs/components/button.dsds.yaml': BUTTON,
    'docs/components/link.dsds.yaml': LINK,
    'docs/components/icon-button.dsds.yaml': ICON_BUTTON,
    'outside.dsds.yaml': OUTSIDE,
    ...extra,
  })
  return join(root, 'docs/spark.dsds.yaml')
}

/** The test project with one more component file, that the base document refers to. */
function makeProjectWith(name: string, yaml: string): string {
  const base = `${BASE}  - href: ./components/${name}.dsds.yaml\n    rel: file\n`
  return makeProject({ [`docs/components/${name}.dsds.yaml`]: yaml, 'docs/spark.dsds.yaml': base })
}

describe('reading a project', () => {
  let project: Project
  beforeAll(() => {
    project = loadProject(makeProject())
  })

  test('follows rel: file refs and reads every entry and shared entry', () => {
    expect(project.entries.map((e) => e.id).sort()).toEqual(['button', 'icon-button', 'link', 'shared-a11y', 'sys'])
  })

  test('never leaves the folder of the document, and reports the refs that it skipped', () => {
    expect(project.byId.has('outside')).toBe(false)
    expect(project.problems.some((p) => p.type === 'file-outside' && p.message.includes('outside.dsds.yaml'))).toBe(true)
  })

  test('reports a missing file, and a duplicate id', () => {
    expect(project.problems.some((p) => p.type === 'file-missing')).toBe(true)
    const dup = loadProject(makeProjectWith('other', LINK))
    expect(dup.problems.some((p) => p.type === 'duplicate-entry' && p.message.includes('link'))).toBe(true)
  })

  test('reports a document under the folder of the base document that no rel: file reaches, and shows it on the site', () => {
    expect(project.problems.some((p) => p.type === 'unlisted-file')).toBe(false)
    const unlisted = loadProject(makeProject({ 'docs/components/forgotten.dsds.yaml': 'kind: component\nid: forgotten\nname: Oublié\n' }))
    expect(unlisted.byId.has('forgotten')).toBe(false)
    const problem = unlisted.problems.find((p) => p.type === 'unlisted-file')
    expect(problem?.message.includes(join('components', 'forgotten.dsds.yaml'))).toBe(true)
    expect(renderSite(unlisted).files.get('index.html')).toContain('<strong>Fichier non listé</strong>')
  })

  test('gives each entry its kind, its group and the file that holds it', () => {
    expect(project.byId.get('button')?.kind).toBe('component')
    expect(project.byId.get('button')?.group).toBe('component.actions')
    expect(project.byId.get('shared-a11y')?.kind).toBe('entry')
    expect(project.byId.get('shared-a11y')?.shared).toBe(true)
    expect(project.byId.get('link')?.file.endsWith('components/link.dsds.yaml')).toBe(true)
  })
})

describe('addresses', () => {
  test('slugify follows the DSDS rule', () => {
    expect(slugify('Name it!')).toBe('name-it')
    expect(slugify('  --Éclair & Co 2--')).toBe('clair-co-2')
  })

  test('an id wins over text, text over a reused item, and a trait value is traitId.valueId', () => {
    const project = loadProject(makeProject())
    const button = addressesOf(project.byId.get('button')!)
    expect(button.get('chain')?.source).toBe('id')
    expect(button.get('primaire')?.source).toBe('text')
    expect(button.get('installer-le-paquet')?.source).toBe('text')
    expect(button.get('simple')?.source).toBe('id')
    expect(button.get('design.ghost')?.source).toBe('id')
    expect(button.get('isLoading')?.source).toBe('id')
    expect(button.get('touch-target')?.source).toBe('reused')
    expect(addressesOf(project.byId.get('sys')!).get('sous-partie')?.source).toBe('text')
  })

  test('two things with the same strongest source are ambiguous, and nothing is chosen', () => {
    const twin = `
kind: component
id: twin
name: Twin
sections:
  - kind: definitions
    items:
      - term: Un
        definition: a
      - term: un
        definition: b
`
    const project = loadProject(makeProjectWith('twin', twin))
    expect(addressesOf(project.byId.get('twin')!).get('un')?.ambiguous).toBe(true)
    const site = renderSite(project)
    expect(site.problems.some((p) => p.type === 'ambiguous-address')).toBe(true)
  })
})

describe('Markdown', () => {
  let project: Project
  beforeAll(() => {
    project = loadProject(makeProject())
  })

  test('renders the statement as Markdown and escapes raw HTML', () => {
    const { html } = renderMarkdown('Une **zone** et <script>x</script>', project)
    expect(html).toContain('<strong>zone</strong>')
    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
  })

  test('an autolink shows the name of the entry and links to its page, never to dsds:', () => {
    const { html, links } = renderMarkdown('<dsds:link>', project)
    expect(html).toContain('<a href="link.html">Lien</a>')
    expect(html).not.toContain('href="dsds:')
    expect(links[0]?.resolved).toBe(true)
  })

  test('[text](dsds:id#item) links to the page and the anchor of the item', () => {
    const { html } = renderMarkdown('[la règle](dsds:shared-a11y#touch-target)', project)
    expect(html).toContain('<a href="shared-a11y.html#i-touch-target">la règle</a>')
  })

  test('finds links with a CommonMark parser: not in code, yes by reference, case-insensitive, decoded', () => {
    const { html, links } = renderMarkdown('`<dsds:link>` [r][x] <DSDS:link> [e](dsds:shared-a11y%23label)\n\n```\n<dsds:link>\n```\n\n[x]: dsds:link', project)
    expect(links.map((l) => l.target)).toEqual(['link', 'link', 'shared-a11y#label'])
    expect(html).toContain('<code>&lt;dsds:link&gt;</code>')
    expect(html).toContain('href="shared-a11y.html#i-label"')
    expect(html).not.toContain('href="dsds:')
  })

  test('an autolink to an item shows its term, title or the address, and a broken link is flagged', () => {
    expect(renderMarkdown('<dsds:button#primaire>', project).html).toContain('>Primaire</a>')
    expect(renderMarkdown('<dsds:button#installer-le-paquet>', project).html).toContain('>Installer le paquet</a>')
    expect(renderMarkdown('<dsds:button#design.ghost>', project).html).toContain('>Fantôme</a>')
    expect(renderMarkdown('<dsds:shared-a11y#label>', project).html).toContain('>shared-a11y#label</a>')
    const broken = renderMarkdown('[x](dsds:ghost) [y](dsds:link#nothing)', project)
    expect(broken.html).toContain('class="broken-link"')
    expect(broken.html).not.toContain('href="dsds:')
    expect(broken.links.filter((l) => !l.resolved).length).toBe(2)
  })

  test('drops the URL of an unsafe link', () => {
    const { html } = renderMarkdown('[a](javascript:alert(1)) [b](https://example.com "t")', project)
    expect(html).not.toContain('javascript:')
    expect(html).toContain('href="https://example.com"')
  })
})

describe('the site', () => {
  let site: ReturnType<typeof renderSite>
  let files: Map<string, string>
  let button: string
  beforeAll(() => {
    site = renderSite(loadProject(makeProject()))
    files = site.files
    button = files.get('button.html') ?? ''
  })

  test('has an index, a page per entry, a stylesheet, the search script and its index as a script, not JSON', () => {
    const pages = ['index.html', 'sys.html', 'button.html', 'link.html', 'icon-button.html', 'shared-a11y.html']
    for (const f of [...pages, 'style.css', 'search-index.js', 'search.js']) expect(files.has(f)).toBe(true)
    expect(files.has('search-index.json')).toBe(false)
  })

  test('escapes every text of the document', () => {
    expect(button).not.toContain('<img src=x')
    expect(button).not.toContain('<script>alert')
    expect(files.get('index.html')).not.toContain('<b>X</b>')
    expect(files.get('index.html')).toContain('Système &lt;b&gt;X&lt;/b&gt;')
  })

  test('groups sections by kind, with when-to-use before how-to-use', () => {
    const order = ['Quand l’utiliser', 'Pour un agent', 'Définitions', 'Étapes', 'Exemples'].map((t) => button.indexOf(t))
    expect(order.every((i) => i >= 0)).toBe(true)
    expect(order).toEqual([...order].sort((a, b) => a - b))
  })

  test('shows the audience of each section', () => {
    expect(button).toContain('class="for for-agent"')
    expect(button).toContain('class="for for-human"')
    expect(button).toContain('class="for for-all"')
  })

  test('shows the levels as pills', () => {
    for (const level of ['must', 'should', 'may', 'should-not', 'must-not']) expect(button).toContain(`class="level level-${level}"`)
  })

  test('shows a freeform section and its nested entries', () => {
    const sys = files.get('sys.html') ?? ''
    expect(sys).toContain('Les plateformes')
    expect(sys).toContain('Sous-partie')
    expect(sys).toContain('id="i-sous-partie"')
  })

  test('shows definitions, steps and examples with their code', () => {
    expect(button).toContain('Primaire')
    expect(button).toContain('Une par écran.')
    expect(button).toContain('<ol')
    expect(button).toContain('Installer le paquet')
    expect(button).toContain('&lt;Button&gt;Ok&lt;/Button&gt;')
  })

  test('shows checks, with programmatic apart from manual, and evidence', () => {
    const shared = files.get('shared-a11y.html') ?? ''
    expect(shared).toContain('class="check check-programmatic"')
    expect(shared).toContain('class="check check-manual"')
    expect(shared).toContain('href="https://example.com/test"')
    expect(shared).toContain('Un test axe.')
    expect(shared).toContain('href="https://example.com/wcag"')
    expect(shared).toContain('WCAG 2.5.5')
  })

  test('shows a reusing rule with the effective content of the rule that it reuses, and a link to it', () => {
    const reuse = button.slice(button.indexOf('class="same-as"'))
    expect(reuse).toContain('<strong>44 px</strong>')
    expect(reuse).toContain('href="shared-a11y.html#i-touch-target"')
  })

  test('follows a same-as chain to the rule that states the content, and says which one', () => {
    const chain = button.slice(button.indexOf('id="i-chain"'))
    expect(chain).toContain('<strong>44 px</strong>')
    expect(chain).toContain('Énoncé par')
  })

  test('shows the rule text and a "cible introuvable" note when a same-as target is missing', () => {
    expect(button).toContain('Une règle dont la cible manque.')
    expect(button).toContain('introuvable')
    expect(site.problems.some((p) => p.type === 'unresolved-entry' && p.message.includes('ghost#nothing'))).toBe(true)
  })

  test('shows who reuses a rule', () => {
    expect(files.get('shared-a11y.html')).toContain('Reprise par')
  })

  test('shows uses and alternatives, and their reverse', () => {
    expect(button).toContain('Utilise')
    expect(button).toContain('Alternatives')
    const link = files.get('link.html') ?? ''
    expect(link).toContain('Utilisé par')
    expect(link).toContain('href="button.html"')
    expect(link).toContain('Alternative de')
  })

  test('shows extends, and extended by, without merging the extended entry', () => {
    const icon = files.get('icon-button.html') ?? ''
    expect(icon).toContain('Étend')
    expect(button).toContain('Étendu par')
    expect(icon).not.toContain('Primaire')
  })

  test('does not count an inline link as a relationship', () => {
    const dsds = files.get('shared-a11y.html') ?? ''
    expect(dsds).not.toContain('Utilisé par')
    expect(dsds).toContain('Mentionné dans')
  })

  test('shows the replacement of a deprecated entry, and what an entry replaces', () => {
    expect(button).toContain('Déprécié')
    expect(button).toContain('Remplacé par le lien.')
    expect(files.get('link.html')).toContain('Remplace')
  })

  test('shows the source, imports, specs, traits and combos of a component', () => {
    expect(button).toContain('https://www.npmjs.com/package/@spark-ui/components')
    expect(button).toContain('import { Button } from &#39;@spark-ui/components/button&#39;')
    expect(button).toContain('Les types')
    expect(button).toContain('design.ghost')
    expect(button).toContain('Fantôme')
    expect(button).toContain('isLoading')
    expect(button).toContain('Jamais ensemble.')
  })

  test('shows $extensions com.figma as an "Ouvrir dans Figma" link', () => {
    expect(button).toContain('<a href="https://www.figma.com/design/AbC?node-id=12-34">Ouvrir dans Figma</a>')
    expect(button).toContain('https://www.figma.com/design/SpecKey?node-id=5-6')
    expect(files.get('sys.html')).toContain('<a href="https://www.figma.com/design/SysKey">Ouvrir dans Figma</a>')
  })

  test('has an index by kind and by group', () => {
    const index = files.get('index.html') ?? ''
    expect(index).toContain('id="type-component"')
    expect(index).toContain('component.actions')
    expect(index).toContain('href="button.html"')
  })

  test('marks each kind with its hue in the navigation and on the home page', () => {
    expect(button).toContain('<details class="nav-kind" data-kind="component" open>')
    expect(files.get('index.html')).toContain('id="type-component" data-kind="component"')
    expect(button).toContain('kind kind-component')
  })

  test('leaves the link of a rule to a small script, and ships the optional script that copies code', () => {
    expect(button).not.toContain('class="permalink"')
    expect(files.get('enhance.js')).toContain("link.className = 'permalink'")
    expect(button).toContain('<script src="enhance.js" defer></script>')
    expect(files.get('enhance.js')).toContain('navigator.clipboard')
    expect(files.get('enhance.js')).toContain('side.scrollTop')
  })

  test('tells the browser about notches and colour schemes', () => {
    expect(button).toContain('viewport-fit=cover')
    expect(button).toContain('<meta name="theme-color" content="#202730" media="(prefers-color-scheme: dark)">')
  })

  test('has a search index that lists every entry, with the label of its kind', () => {
    const script = files.get('search-index.js') ?? ''
    expect(script).toContain('window.DSDS_INDEX = ')
    const entries = JSON.parse(script.replace('window.DSDS_INDEX = ', '')) as { id: string; url: string; label: string }[]
    expect(entries.map((e) => e.id).sort()).toEqual(['button', 'icon-button', 'link', 'shared-a11y', 'sys'])
    expect(entries.find((e) => e.id === 'link')?.url).toBe('link.html')
    expect(entries.find((e) => e.id === 'link')?.label).toBe('Composant')
  })

  test('the search script finds an entry by its name, its id or the text of a rule', async () => {
    const window = new Window({ url: 'file:///dist/dsds/index.html' })
    window.document.body.innerHTML = '<input id="q"><ul id="results" hidden></ul>'
    window.eval(files.get('search-index.js') ?? '')
    window.eval(files.get('search.js') ?? '')
    const input = window.document.getElementById('q') as unknown as HTMLInputElement & { dispatchEvent(e: unknown): boolean }
    const search = async (q: string) => {
      input.value = q
      input.dispatchEvent(new window.Event('input'))
      await delay(5)
      return [...window.document.querySelectorAll('#results a')].map((a) => a.getAttribute('href'))
    }
    expect(await search('lien')).toContain('link.html')
    expect(window.document.querySelector('#results a[href="link.html"] .result-kind')?.textContent).toBe('Composant')
    expect(await search('zone tactile')).toEqual(['shared-a11y.html'])
    expect(await search('icon-button')).toEqual(['icon-button.html'])
    expect(await search('nothing-like-this')).toEqual([])
  })

  test('loads the search index only when the search is used, not on every page', () => {
    expect(button).not.toContain('search-index.js')
    expect(files.get('search.js')).toContain("script.src = 'search-index.js'")
  })

  test('every page has the navigation of all entries, with the current one marked, and a table of contents', () => {
    expect(button).toContain('<nav class="side"')
    expect(button).toContain('<a href="button.html" class="current" aria-current="page">')
    expect(button).toContain('<a href="link.html">Lien</a>')
    expect(button).toContain('<aside class="toc">')
    expect(button).toContain('href="#component"')
    expect(files.get('index.html')).toContain('class="side-home current"')
  })

  test('puts the guidance first and the technical sheet after the rules', () => {
    expect(button.indexOf('Quand l’utiliser')).toBeLessThan(button.indexOf('Fiche technique'))
    expect(button.indexOf('id="section-')).toBeLessThan(button.indexOf('id="component"'))
  })

  test('warns without JavaScript that the search needs it', () => {
    expect(button).toContain('<noscript>')
  })
})

function singleProject(yaml: string): Project {
  return loadProject(join(writeTree('dsds-one-', { 'doc.dsds.yaml': yaml }), 'doc.dsds.yaml'))
}

// Cases from the conformance vectors of the spec, in node_modules/design-system-documentation-schema/schema/conformance-suite.json.
describe('conformance cases', () => {
  test('an example without an id has an address made from its title', () => {
    const project = singleProject(`
entries:
  - kind: component
    id: c
    name: C
    sections:
      - kind: examples
        items:
          - title: Button while saving
            description: A button.
`)
    expect(addressesOf(project.byId.get('c')!).get('button-while-saving')?.source).toBe('text')
    expect(renderSite(project).files.get('c.html')).toContain('id="i-button-while-saving"')
  })

  test('an inline link that is not shaped like a to is malformed, whatever the target', () => {
    const project = singleProject(`
entries:
  - kind: component
    id: c
    name: C
    description: Un [lien](dsds:c#a..b) et un autre <dsds:c#nope>.
`)
    const { problems } = renderSite(project)
    expect(problems.filter((p) => p.type === 'malformed-link').length).toBe(1)
    expect(problems.filter((p) => p.type === 'unresolved-item').length).toBe(1)
  })

  test('reports a loop of uses, extends, same-as and replaced-by once, at the first thing of the loop', () => {
    const project = singleProject(`
entries:
  - {kind: component, id: a, name: A, uses: [{to: b}]}
  - {kind: component, id: b, name: B, uses: [{to: a}]}
  - {kind: theme, id: light, name: L, extends: [{to: dark}]}
  - {kind: theme, id: dark, name: D, extends: [{to: light}]}
  - kind: entry
    id: one
    name: One
    sections:
      - kind: guidelines
        items:
          - {id: rule, refs: [{to: 'two#rule', rel: same-as}]}
  - kind: entry
    id: two
    name: Two
    sections:
      - kind: guidelines
        items:
          - {id: rule, refs: [{to: 'one#rule', rel: same-as}]}
  - {kind: component, id: old, name: Old, metadata: {status: {status: deprecated, replacedBy: [{to: older}]}}}
  - {kind: component, id: older, name: Older, metadata: {status: {status: deprecated, replacedBy: [{to: old}]}}}
`)
    const loops = renderSite(project).problems.filter((p) => p.type === 'cycle').map((p) => p.at)
    expect(loops).toEqual(['a', 'light', 'old', 'one#rule'])
  })

  test('a part that uses its whole is not a loop', () => {
    const project = singleProject(`
entries:
  - kind: component
    id: tabs
    name: Tabs
    sections:
      - kind: definitions
        context: anatomy
        items:
          - {id: tab, term: Tab, definition: One, uses: [{to: tab-part}]}
  - {kind: component, id: tab-part, name: Tab, uses: [{to: tabs}]}
`)
    expect(renderSite(project).problems.filter((p) => p.type === 'cycle')).toEqual([])
  })

  test('reports a problem at the item that holds it', () => {
    const project = singleProject(`
entries:
  - kind: component
    id: c
    name: C
    sections:
      - kind: guidelines
        items:
          - {id: ok, level: must, statement: One}
          - {id: wrong, level: should, refs: [{to: 'c#ok', rel: same-as}]}
          - {id: gone, level: should, statement: Two, uses: [{to: nowhere}]}
          - id: link
            level: may
            statement: Voir <dsds:c#nope>.
`)
    const at = renderSite(project).problems.map((p) => `${p.type}@${p.at}`).sort()
    expect(at).toEqual([
      'level-mismatch@c#wrong',
      'rule-without-evidence@c#gone',
      'rule-without-evidence@c#ok',
      'unresolved-entry@c#gone',
      'unresolved-item@c#link',
    ])
  })

  test('follows replaced-by to the last successor, and says when a reader must choose', () => {
    const project = singleProject(`
entries:
  - {kind: component, id: old, name: Old, metadata: {status: {status: deprecated, deprecationNotice: Use v2., replacedBy: [{to: v2}]}}}
  - {kind: component, id: v2, name: V2, metadata: {status: {status: deprecated, replacedBy: [{to: new}]}}}
  - {kind: component, id: new, name: New}
  - kind: component
    id: pick
    name: Pick
    traits:
      - traitType: variant
        kind: enum
        id: color
        description: Colour.
        values:
          - id: green
            description: Green.
            status: {status: deprecated, deprecationNotice: Choose.,  replacedBy: [{to: 'pick#color.red'}, {to: 'pick#color.blue'}]}
          - {id: red, description: Red.}
          - {id: blue, description: Blue.}
`)
    expect(successionOf(project, project.byId.get('old')!.data.metadata.status)).toEqual({ successors: ['new'], choose: false })
    const green = project.byId.get('pick')!.data.traits[0].values[0].status
    expect(successionOf(project, green)).toEqual({ successors: ['pick#color.red', 'pick#color.blue'], choose: true })
    const files = renderSite(project).files
    expect(files.get('old.html')).toContain('À utiliser à la place')
    expect(files.get('old.html')).toContain('href="new.html"')
    expect(files.get('pick.html')).toContain('Plusieurs successeurs : choisir selon l’avis de dépréciation')
  })
})

describe('the words of the site', () => {
  test('writes a date in French, a problem with a name and a link to where it is', () => {
    const project = singleProject(`
entries:
  - {kind: component, id: a, name: A, metadata: {updated: {date: 2026-12-16}}, uses: [{to: b}]}
  - {kind: component, id: b, name: B, uses: [{to: a}]}
`)
    const files = renderSite(project).files
    expect(files.get('a.html')).toContain('Mis à jour le 16 décembre 2026')
    expect(files.get('index.html')).toContain('<strong>Boucle</strong> uses : a → b → a')
    expect(files.get('index.html')).toContain('<li>2 entrées</li><li>1 fichier</li>')
    expect(files.get('index.html')).toContain('<a class="note" href="a.html">a</a>')
  })

  test('keeps a date that does not start with an ISO date as it is', () => {
    const project = singleProject('entries:\n  - {kind: component, id: a, name: A, metadata: {updated: {date: "December 16, 2026"}}}\n')
    expect(renderSite(project).files.get('a.html')).toContain('Mis à jour le December 16, 2026</li>')
  })

  test('names the audience of a section in full', () => {
    const project = singleProject('entries:\n  - {kind: entry, id: a, name: A, sections: [{kind: guidelines, for: agent, items: []}]}\n')
    expect(renderSite(project).files.get('a.html')).toContain('>Agents</span>')
  })
})

describe('previous and next links', () => {
  test('links the previous and the next entry of the same group, and nothing for a lone entry', () => {
    const project = singleProject(`
entries:
  - {kind: component, id: a, name: A, metadata: {group: g}}
  - {kind: component, id: b, name: B, metadata: {group: g}}
  - {kind: component, id: c, name: C, metadata: {group: g}}
  - {kind: component, id: lone, name: Lone, metadata: {group: alone}}
`)
    const files = renderSite(project).files
    expect(files.get('b.html')).toContain('rel="prev" href="a.html"')
    expect(files.get('b.html')).toContain('rel="next" href="c.html"')
    expect(files.get('a.html')).not.toContain('rel="prev"')
    expect(files.get('lone.html')).not.toContain('class="pager"')
  })
})

describe('odd documents', () => {
  test('two ids that give the same file name keep two pages', () => {
    const project = singleProject(`
entries:
  - {kind: component, id: 'a/b', name: Slash}
  - {kind: component, id: a_b, name: Underscore}
  - {kind: component, id: index, name: Index}
`)
    const files = renderSite(project).files
    const pages = [...files.keys()].filter((f) => f.endsWith('.html') && f !== 'index.html')
    expect(pages.length).toBe(3)
    expect(files.get('index.html')).toContain('Slash')
    expect(files.get('index.html')).toContain('Underscore')
  })

  test('an id with a space or a quote still makes a valid anchor', () => {
    const project = singleProject(`
entries:
  - kind: component
    id: c
    name: C
    sections:
      - kind: guidelines
        items:
          - {id: 'two words"x', level: must, statement: One}
`)
    const html = renderSite(project).files.get('c.html') ?? ''
    expect(html).toContain('id="i-two_words_x"')
  })

  test('reads a broken, empty or odd document without failing, and reports only the one that is not valid YAML', () => {
    const dir = writeTree('dsds-odd-', {
      'base.dsds.yaml': 'entries:\n  - {kind: entry, id: ok, name: Ok}\nrefs:\n  - {href: ./bad.yaml, rel: file}\n' +
        '  - {href: ./empty.yaml, rel: file}\n  - {href: ./scalar.yaml, rel: file}\n  - {href: ./nested.yaml, rel: file}\n',
      'bad.yaml': 'a: [unclosed\n',
      'empty.yaml': '',
      'scalar.yaml': 'just text\n',
      'nested.yaml': 'kind: component\nid: odd\nname: 12\ndescription: {a: 1}\nuses: button\nsections: nope\ntraits: 3\n',
    })
    const project = loadProject(join(dir, 'base.dsds.yaml'))
    const site = renderSite(project)
    expect(project.problems.map((p) => p.type)).toEqual(['file-unreadable'])
    expect(project.problems[0]?.message.startsWith('bad.yaml')).toBe(true)
    expect(project.byId.has('odd')).toBe(true)
    expect(site.files.get('odd.html')).toContain('odd')
    expect(site.files.has('index.html')).toBe(true)
  })

  test('lets a long word wrap and a wide table scroll', () => {
    const css = renderSite(singleProject('entries:\n  - {kind: entry, id: a, name: A}\n')).files.get('style.css') ?? ''
    expect(css).toContain('overflow-wrap: anywhere')
    expect(css).toContain('.table-wrap')
    expect(css).toContain('@media print')
  })

  test('wraps the table of traits so that it scrolls inside the page', () => {
    const project = singleProject(`
entries:
  - kind: component
    id: c
    name: C
    traits:
      - {traitType: variant, kind: boolean, id: on, description: x}
`)
    expect(renderSite(project).files.get('c.html')).toContain('<div class="table-wrap"><table>')
  })
})

describe('anatomy label and icon', () => {
  test('shows an anatomy section as a label, not as the raw word', () => {
    const project = singleProject(`
entries:
  - kind: component
    id: c
    name: C
    sections:
      - {kind: definitions, title: Anatomie, context: anatomy, items: [{term: Label, definition: Le texte.}]}
      - {kind: definitions, title: Autre, context: Un **contexte**, items: [{term: A, definition: b}]}
`)
    const html = renderSite(project).files.get('c.html') ?? ''
    expect(html).not.toContain('<p>anatomy</p>')
    expect(html).toContain('<span class="framing">Anatomie</span>')
    expect(html).toContain('<strong>contexte</strong>')
  })

  test('has an icon, so that a browser does not ask for a missing file', () => {
    const html = renderSite(singleProject('entries:\n  - {kind: entry, id: a, name: A}\n')).files.get('a.html')
    expect(html).toContain('<link rel="icon" href="logo-icon.svg" type="image/svg+xml">')
  })

  test('shows the Spark logo of the repository in the header, one per theme, and ships the files', () => {
    const { files } = renderSite(singleProject('entries:\n  - {kind: entry, id: a, name: A}\n'))
    const html = files.get('a.html') ?? ''
    expect(html).toContain('<img class="logo-light" src="spark-logo-light.svg" alt="Spark"')
    expect(html).toContain('<img class="logo-dark" src="spark-logo-dark.svg" alt="Spark"')
    for (const logo of ['spark-logo-light.svg', 'spark-logo-dark.svg', 'logo-icon.svg']) expect(files.get(logo)).toContain('<svg')
  })

  test('has a skip link to the main content and a target for it', () => {
    const html = renderSite(singleProject('entries:\n  - {kind: entry, id: a, name: A}\n')).files.get('a.html') ?? ''
    expect(html).toContain('<a class="skip" href="#main">')
    expect(html).toContain('<main id="main" tabindex="-1">')
  })

  test('puts the sections of a page in tabs under its header, and none on a page with a single section', () => {
    const many = renderSite(singleProject(`entries:
  - kind: entry
    id: a
    name: A
    sections:
      - {kind: guidelines, title: Un, items: [{level: must, statement: x}]}
      - {kind: guidelines, title: Deux, items: [{level: must, statement: y}]}
`)).files.get('a.html') ?? ''
    expect(many).toContain('<nav class="tabs" aria-label="Sections de la page"><a href="#section-0">Un</a><a href="#section-1">Deux</a></nav>')
    expect(many.indexOf('class="entry-head"')).toBeLessThan(many.indexOf('class="tabs"'))
    const one = renderSite(singleProject('entries:\n  - {kind: entry, id: a, name: A}\n')).files.get('a.html') ?? ''
    expect(one).not.toContain('class="tabs"')
  })
})

describe('buildSite', () => {
  test('writes the site into the output folder', () => {
    const out = join(mkdtempSync(join(tmpdir(), 'dsds-out-')), 'dsds')
    const result = buildSite(makeProject(), out)
    expect(existsSync(join(out, 'index.html'))).toBe(true)
    expect(readFileSync(join(out, 'button.html'), 'utf8')).toContain('Button')
    expect(result.pages).toBe(5)
  })

  test('builds the real dsds project: no unresolved link, duplicate, loop, unlisted file or unusable image, and the decision-tree image', () => {
    const base = join(ROOT, 'dsds', 'spark.dsds.yaml')
    const out = join(mkdtempSync(join(tmpdir(), 'dsds-real-')), 'dsds')
    const result = buildSite(base, out)
    expect(result.pages).toBeGreaterThanOrEqual(result.files)
    const broken = ['duplicate-entry', 'cycle', 'unlisted-file']
    expect(result.problems.filter((p) => p.type.startsWith('unresolved') || broken.includes(p.type))).toEqual([])
    const all = readdirSync(out).filter((f) => f.endsWith('.html')).map((f) => readFileSync(join(out, f), 'utf8')).join('\n')
    expect(all).not.toContain('href="dsds:')
    expect(result.problems.filter((p) => p.type === 'image-not-embedded')).toEqual([])
    expect(readFileSync(join(out, 'decision-tree.html'), 'utf8')).toContain('<img src="assets/decision-tree-web-data-entry.png"')
  })
})

describe('the command line', () => {
  const SCRIPT = join(import.meta.dirname, 'build-dsds-html.ts')
  const run = (cwd: string, ...args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { cwd, encoding: 'utf8' })
  const clean = 'entries:\n  - {kind: component, id: a, name: A}\n'
  const broken = 'entries:\n  - {kind: component, id: a, name: A, uses: [{to: nowhere}]}\n'

  test('reads dsds/spark.dsds.yaml and writes dist/dsds by default, with the summary on stdout', () => {
    const cwd = writeTree('dsds-cli-', { 'dsds/spark.dsds.yaml': clean })
    const result = run(cwd)
    expect(result.status).toBe(0)
    expect(existsSync(join(cwd, 'dist', 'dsds', 'index.html'))).toBe(true)
    expect(existsSync(join(cwd, 'dist', 'dsds', 'a.html'))).toBe(true)
    expect(result.stdout).toContain('1 fichier, 1 page')
    expect(result.stdout).toContain('0 problème →')
    expect(result.stderr).toBe('')
  })

  test('prints each problem on stderr, and exits with 1 only under --strict', () => {
    const cwd = writeTree('dsds-cli-', { 'docs/base.dsds.yaml': broken })
    const loose = run(cwd, '--base', 'docs/base.dsds.yaml', '--out', 'site')
    expect(loose.status).toBe(0)
    expect(loose.stderr).toContain('unresolved-entry: Cible introuvable : nowhere (a)')
    expect(existsSync(join(cwd, 'site', 'a.html'))).toBe(true)
    expect(run(cwd, '--base', 'docs/base.dsds.yaml', '--out', 'site', '--strict').status).toBe(1)
  })

  test('exits with 2 and a short message on an unknown flag or a missing base document', () => {
    const cwd = writeTree('dsds-cli-', { 'dsds/spark.dsds.yaml': clean })
    for (const args of [['--nope'], ['--base', 'missing.dsds.yaml']]) {
      const result = run(cwd, ...args)
      expect(result.status).toBe(2)
      expect(result.stderr).toContain('Usage: node script/dsds-html/build-dsds-html.ts')
      expect(result.stderr).not.toContain('    at ')
    }
  })

  test('isNodeSupported accepts Node 24.2 and later only', () => {
    for (const version of ['24.0.0', '24.1.9', 'v24.1.9', '22.18.0']) expect(isNodeSupported(version)).toBe(false)
    for (const version of ['24.2.0', 'v24.2.0', '24.22.3', '25.0.0']) expect(isNodeSupported(version)).toBe(true)
  })

  test('exits with 2 and names both versions when Node is too old, before it builds anything', () => {
    const cwd = writeTree('dsds-cli-', { 'dsds/spark.dsds.yaml': clean })
    // The running Node is new enough, so a preload makes it report an older version.
    const fake = "data:text/javascript,Object.defineProperty(process.versions,'node',{value:'24.1.0'})"
    const result = spawnSync(process.execPath, ['--import', fake, SCRIPT], { cwd, encoding: 'utf8' })
    expect(result.status).toBe(2)
    expect(result.stderr).toContain(`Node ${MIN_NODE} ou plus récent`)
    expect(result.stderr).toContain('Node 24.1.0')
    expect(existsSync(join(cwd, 'dist'))).toBe(false)
  })
})

describe('checks of this repository', () => {
  const problemsOf = (yaml: string, type: string) => renderSite(singleProject(yaml)).problems.filter((p) => p.type === type)
  const conflicts = (links: string) => `
entries:
  - kind: system
    id: spark
    name: Spark
    sections:
      - kind: definitions
        title: Les conflits entre les sources
        items:
          - {id: by-same-as, term: A, definition: A.}
          - {id: by-text, term: B, definition: B.}
          - {id: by-self, term: C, definition: "C, voir <dsds:spark#by-self>."}
          - {term: Sans id, definition: D.}
  - kind: component
    id: c
    name: C
    description: ${links}
    sections:
      - kind: definitions
        title: Conflit entre les sources
        items:
          - refs: [{to: 'spark#by-same-as', rel: same-as}]
`

  test('reports a conflict that no other entry links, and a conflict without an id', () => {
    const found = problemsOf(conflicts('Rien.'), 'conflict-not-linked')
    expect(found.map((p) => p.at).sort()).toEqual(['spark#by-self', 'spark#by-text', 'spark#sans-id'])
    expect(found.find((p) => p.at === 'spark#by-text')?.message).toBe('Le conflit by-text n’est relié depuis aucune entrée')
    expect(found.find((p) => p.at === 'spark#sans-id')?.message).toContain('n’a pas d’id')
  })

  test('accepts a conflict linked by same-as, or by a dsds: link in a description or a reference definition of another entry', () => {
    const links = '"Voir <dsds:spark#by-text> et [C][c].\\n\\n[c]: dsds:spark#by-self"'
    const found = problemsOf(conflicts(links), 'conflict-not-linked')
    expect(found.map((p) => p.at)).toEqual(['spark#sans-id'])
  })

  test('accepts a conflict linked by a to of another relation or by the evidence of a rule of another entry', () => {
    const yaml = conflicts('Rien.').replace(
      '          - refs: [{to: \'spark#by-same-as\', rel: same-as}]\n',
      "          - refs: [{to: 'spark#by-same-as', rel: same-as}, {to: 'spark#by-text', rel: relates-to}]\n" +
        '      - kind: guidelines\n        items:\n' +
        "          - {level: should, statement: S., evidence: [{to: 'spark#by-self', role: Conflit}]}\n",
    )
    expect(problemsOf(yaml, 'conflict-not-linked').map((p) => p.at)).toEqual(['spark#sans-id'])
  })

  test('credits a dsds: link to the entry that owns the text, not to an entry that reuses it with same-as', () => {
    const yaml = `
entries:
  - kind: system
    id: spark
    name: Spark
    sections:
      - kind: definitions
        title: ${CONFLICT_SECTION}
        items:
          - {id: a, term: A, definition: "A, voir <dsds:spark#b>."}
          - {id: b, term: B, definition: B.}
  - kind: component
    id: c
    name: C
    sections:
      - kind: definitions
        items:
          - refs: [{to: 'spark#a', rel: same-as}]
`
    expect(problemsOf(yaml, 'conflict-not-linked').map((p) => p.at)).toEqual(['spark#b'])
  })

  test('the real base document has the conflict section that the check reads, with items', () => {
    const base = loadProject(join(ROOT, 'dsds', 'spark.dsds.yaml'))
    const holders = base.entries.filter((e) => e.file === base.baseFile)
    const sections = holders.flatMap((e) => (e.data.sections ?? []).filter((s: { title?: string }) => s.title === CONFLICT_SECTION))
    expect(sections.length).toBe(1)
    expect(sections[0].items.length).toBeGreaterThanOrEqual(1)
  })

  test('skips a must or should rule listed in RULES_WITHOUT_EVIDENCE', () => {
    const yaml = 'entries:\n  - kind: component\n    id: c\n    name: C\n    sections:\n      - kind: guidelines\n        items:\n' +
      '          - {id: listed, level: must, statement: Listed.}\n'
    expect(problemsOf(yaml, 'rule-without-evidence').length).toBe(1)
    RULES_WITHOUT_EVIDENCE.add('c#listed')
    try {
      expect(problemsOf(yaml, 'rule-without-evidence').length).toBe(0)
    } finally {
      RULES_WITHOUT_EVIDENCE.delete('c#listed')
    }
  })

  test('reports a must or should rule without evidence, and accepts evidence, same-as, may, should-not and must-not', () => {
    const found = problemsOf(`
entries:
  - kind: component
    id: c
    name: C
    sections:
      - kind: guidelines
        items:
          - {id: bare, level: must, statement: Bare.}
          - {level: should, statement: Une règle sans id ni source dont le texte est long.}
          - {id: cited, level: must, statement: Cited., evidence: [{href: 'https://example.com', role: Source}]}
          - {id: reused, level: must, refs: [{to: 'c#cited', rel: same-as}]}
          - {id: weak, level: may, statement: Weak.}
          - {id: never, level: must-not, statement: Never.}
          - {id: rather-not, level: should-not, statement: Rather not.}
`, 'rule-without-evidence')
    expect(found.map((p) => p.message)).toEqual([
      'La règle bare de c est must mais n’a ni evidence ni same-as',
      'La règle « Une règle sans id ni source dont le… » de c est should mais n’a ni evidence ni same-as',
    ])
  })

  test('a conflict-not-linked problem fails --strict, like every other problem', () => {
    const root = writeTree('dsds-checks-', { 'doc.dsds.yaml': conflicts('Rien.') })
    const result = spawnSync(process.execPath, [join(import.meta.dirname, 'build-dsds-html.ts'), '--base', 'doc.dsds.yaml', '--strict'], {
      cwd: root,
      encoding: 'utf8',
    })
    expect(result.status).toBe(1)
    expect(result.stderr).toContain('conflict-not-linked: Le conflit by-text')
  })
})

describe('the problem types', () => {
  // Every type that the generator reports must be in the table of the code header and in the last table of dsds/README.md, and the
  // reverse, so that a type added or removed on one side only fails here.
  const types = (rows: string, cell: RegExp) => [...rows.matchAll(cell)].map((m) => m[1]).sort()
  const source = readFileSync(join(import.meta.dirname, 'build-dsds-html.ts'), 'utf8')
  const reported = [...new Set(types(source, /\breport\([\w.]+, '([a-z-]+)'/g))].sort()

  test('the code header lists every reported type', () => {
    const header = source.slice(source.indexOf('* The problem types.'), source.indexOf('const PROBLEM_LABEL'))
    expect(types(header, /^ \* \| `([a-z-]+)`/gm)).toEqual(reported)
  })

  test('the problem table of dsds/README.md lists every reported type', () => {
    const readme = readFileSync(join(ROOT, 'dsds', 'README.md'), 'utf8')
    const tables = readme.split(/\n\s*\n/).filter((block) => block.startsWith('| '))
    const last = tables.at(-1) ?? ''
    expect(last.startsWith('| Type |')).toBe(true)
    expect(types(last, /^\| `([a-z-]+)` \|/gm)).toEqual(reported)
  })
})

describe('the palette option', () => {
  const SCRIPT = join(import.meta.dirname, 'build-dsds-html.ts')
  const clean = 'entries:\n  - {kind: component, id: a, name: A}\n'

  test('the site uses the Part palette by default, and `--palette m3` writes dist/dsds-m3 with the Material colours', () => {
    const cwd = writeTree('dsds-palette-', { 'dsds/spark.dsds.yaml': clean })
    const run = (...args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { cwd, encoding: 'utf8' })
    expect(run().status).toBe(0)
    expect(run('--palette', 'lbc', '--out', 'dist/explicit').status).toBe(0)
    expect(run('--palette', 'm3').status).toBe(0)
    const part = readFileSync(join(cwd, 'dist', 'dsds', 'a.html'), 'utf8')
    const explicit = readFileSync(join(cwd, 'dist', 'explicit', 'a.html'), 'utf8')
    const material = readFileSync(join(cwd, 'dist', 'dsds-m3', 'a.html'), 'utf8')
    expect(part).toContain('<link rel="stylesheet" href="style.css">\n<link rel="stylesheet" href="palette-lbc.css">')
    expect(readFileSync(join(cwd, 'dist', 'dsds', 'palette-lbc.css'), 'utf8')).toContain('--part-main-variant: light-dark(#b84a14, #f49d71)')
    expect(explicit).toBe(part)
    expect(material).not.toContain('palette-lbc.css')
    expect(existsSync(join(cwd, 'dist', 'dsds-m3', 'palette-lbc.css'))).toBe(false)
    // Only the link differs: the markup, the default styles and the scripts are the same.
    expect(part.replace('\n<link rel="stylesheet" href="palette-lbc.css">', '').replace('content="#ffffff"', 'content="#fdf8ff"').replace('content="#202730"', 'content="#141218"')).toBe(material)
    expect(readFileSync(join(cwd, 'dist', 'dsds', 'style.css'), 'utf8')).toBe(readFileSync(join(cwd, 'dist', 'dsds-m3', 'style.css'), 'utf8'))
    const unknown = run('--palette', 'nope')
    expect(unknown.status).toBe(2)
    expect(unknown.stderr).toContain('Usage: node script/dsds-html/build-dsds-html.ts')
  })
})

describe('images', () => {
  // A repository with the documents in dsds/ and the images next to them, like the real one.
  function imageProject(body: string, preview = '') {
    const root = writeTree('dsds-img-', {
      'pictures/tree.png': 'png',
      'dsds/doc.dsds.yaml': `entries:
  - kind: entry
    id: tree
    name: Tree
    ${preview}
    sections:
      - kind: section
        for: all
        freeform:
          - title: Picture
            body: ${JSON.stringify(body)}
`,
    })
    return { root, project: loadProject(join(root, 'dsds', 'doc.dsds.yaml')) }
  }
  const pageOf = (project: Project) => renderSite(project).files.get('tree.html') ?? ''

  test('a Markdown image under the repository is shown and its file is copied', () => {
    const { root, project } = imageProject('![The tree](../pictures/tree.png)')
    const html = pageOf(project)
    expect(html).toContain('<a class="image" href="assets/tree.png" target="_blank" rel="noopener">')
    expect(html).toContain('<img src="assets/tree.png" alt="The tree" loading="lazy"></a>')
    const out = join(root, 'out')
    const result = buildSite(join(root, 'dsds', 'doc.dsds.yaml'), out)
    expect(existsSync(join(out, 'assets', 'tree.png'))).toBe(true)
    expect(result.problems).toEqual([])
  })

  test('a PNG image gets the width and height from its header, so that it holds its place before it loads', () => {
    const { root, project } = imageProject('![The tree](../pictures/real.png)')
    // A valid 1 by 1 PNG, then the same signature and IHDR tag with a width of 3 and a height of 2 patched in.
    const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')
    writeFileSync(join(root, 'pictures', 'real.png'), png)
    expect(pageOf(project)).toContain('<img src="assets/real.png" alt="The tree" width="1" height="1" loading="lazy"></a>')
    const wide = Buffer.from(png)
    wide.writeUInt32BE(3, 16)
    wide.writeUInt32BE(2, 20)
    const again = imageProject('![The tree](../pictures/wide.png)')
    writeFileSync(join(again.root, 'pictures', 'wide.png'), wide)
    expect(pageOf(again.project)).toContain('alt="The tree" width="3" height="2" loading="lazy"')
  })

  test('a truncated PNG, or a file named .png that is not one, keeps the image without a size', () => {
    const { root, project } = imageProject('![a](../pictures/short.png) ![b](../pictures/fake.png)')
    writeFileSync(join(root, 'pictures', 'short.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUg==', 'base64'))
    writeFileSync(join(root, 'pictures', 'fake.png'), 'not a PNG, but long enough to fill 24 bytes')
    const html = pageOf(project)
    expect(html).toContain('<img src="assets/short.png" alt="a" loading="lazy"></a>')
    expect(html).toContain('<img src="assets/fake.png" alt="b" loading="lazy"></a>')
    expect(project.problems).toEqual([])
  })

  test('an SVG image keeps its markup without a size', () => {
    const { root, project } = imageProject('![Logo](../pictures/logo.svg)')
    writeFileSync(join(root, 'pictures', 'logo.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>')
    expect(pageOf(project)).toContain('<img src="assets/logo.svg" alt="Logo" loading="lazy"></a>')
  })

  test('a local image that is missing, not an image or outside the repository is reported, a web image is not, and both show their alternative text', () => {
    const body = '![a](../pictures/none.png) ![b](../pictures/notes.txt) ![c](../../dsds-outside.png) ![d](https://example.com/x.png)'
    const { root, project } = imageProject(body)
    writeFileSync(join(root, 'pictures', 'notes.txt'), 'text')
    writeFileSync(join(tmpdir(), 'dsds-outside.png'), 'png')
    const html = pageOf(project)
    expect(/<img[^>]*assets\//.test(html)).toBe(false)
    expect(html).toContain('<span class="img-alt">a</span>')
    expect(html).toContain('<span class="img-alt">d</span>')
    expect(project.problems.filter((p) => p.type === 'image-not-embedded').length).toBe(3)
  })

  test('an image path with a malformed escape is reported and shows its alternative text, without stopping the build', () => {
    const { project } = imageProject('![e](img%zz.png)')
    expect(pageOf(project)).toContain('<span class="img-alt">e</span>')
    expect(project.problems.filter((p) => p.type === 'image-not-embedded' && p.message.includes('img%zz.png')).length).toBe(1)
  })

  test('metadata.preview of kind image is shown above the sections', () => {
    const preview = 'metadata:\n      preview:\n        kind: image\n        url: ../pictures/tree.png\n        alt: The whole tree\n        note: Web'
    const { project } = imageProject('text', preview)
    const html = pageOf(project)
    expect(html).toContain('<figure class="preview"><a class="image" href="assets/tree.png"')
    expect(html).toContain('alt="The whole tree" loading="lazy"></a><figcaption>Web</figcaption></figure>')
  })

  test('metadata.preview shows a web image, and nothing for another scheme or a local file that cannot be used', () => {
    const preview = (url: string) => `metadata:\n      preview:\n        kind: image\n        url: ${url}\n        alt: Tree`
    expect(pageOf(imageProject('text', preview('https://example.com/x.png')).project)).toContain('<img src="https://example.com/x.png"')
    for (const url of ['mailto:x@y.z', '../pictures/none.png']) expect(pageOf(imageProject('text', preview(url)).project)).not.toContain('class="preview"')
  })
})
