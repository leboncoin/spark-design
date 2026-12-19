// Own generator: the DSDS documents of dsds/ to a static HTML site. It follows the Design System Doc Spec version that package.json pins
// as design-system-documentation-schema.
// Usage: node script/dsds-html/build-dsds-html.ts [--base dsds/spark.dsds.yaml] [--out dist/dsds] [--strict]
//   --base    the base document, default dsds/spark.dsds.yaml. --out: the site folder, default dist/dsds. Both resolve from the current folder.
//   --strict  exit with code 1 when there is any problem, including those that the site leaves out (see shownProblems).
// Exit codes: 0 when the site is written (with or without problems, without --strict), 1 under --strict when there is a problem,
// 2 on a usage error (an unknown flag, an extra argument, or a base document that does not exist) or on a Node older than MIN_NODE.
// Any other failure ends with Node’s error and a non-zero code.
// Output: stdout has one summary line, stderr has one line per problem, `type: message (at)`. The problem types are listed above PROBLEM_LABEL.
// The site folder gets index.html, one page per entry, style.css, search.js, search-index.js, enhance.js, and assets/ for the images.
// The page of an entry is `<id>.html`: a character that a file name cannot hold is written `~` and its hex code, and the id `index` is `~index`.
// It follows the processing rules of designsystemdocspec.org/processing: addresses (§2), inline links read by a CommonMark parser (§2.4),
// a project made of the files that `rel: file` reaches inside the folder of the base document (§3), reused rules (§4), reverse relations (§5),
// succession (§7), chains and loops (§9), and where a problem is (§10).
import { closeSync, copyFileSync, existsSync, mkdirSync, openSync, readdirSync, readFileSync, readSync, realpathSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { parseArgs } from 'node:util'
import { fromMarkdown } from 'mdast-util-from-markdown'
import { parse } from 'yaml'

// biome-ignore lint/suspicious/noExplicitAny: DSDS documents are data of unknown shape, read defensively
export type Obj = Record<string, any>
export type Entry = { id: string; kind: string; name: string; data: Obj; file: string; shared: boolean; group?: string }
export type Problem = { type: string; message: string; at?: string }
export type Project = {
  baseFile: string
  entries: Entry[]
  byId: Map<string, Entry>
  files: string[]
  problems: Problem[]
  mentions: Map<string, Set<string>>
  /** Images that the pages show: file name under `assets/` in the site, and the file to copy. Empty after `loadProject`, filled while rendering. */
  assets: Map<string, string>
  /** Images must live under this folder (the parent of the base document's folder, the repository root). */
  assetRoot: string
  /** The colour palette of the site. `lbc` (the default) adds the leboncoin Part palette (`palette-lbc.css`) after the default styles. `m3` keeps the Material Design 3 colours of `style.css`. */
  palette: Palette
}
export type Palette = 'lbc' | 'm3'
export type Strength = 'id' | 'text' | 'reused'
export type Addr = { address: string; source: Strength; ambiguous: boolean; node: Obj; sectionKind: string }
export type InlineLink = {
  target: string
  form: 'autolink' | 'inline' | 'reference'
  resolved: boolean
  offset: number
  text?: string
  resolves?: string
}
export type Resolved = { entry: Entry; address?: string; addr?: Addr }
/** `part` is true for an item in an `anatomy` section. A part that points back to its whole is not a loop (§9). */
type Pointer = { from: Entry; node?: Obj; rel: string; to: string; toEntry: Entry; toAddress?: string; part: boolean }

const arr = (v: unknown): Obj[] => (Array.isArray(v) ? (v as Obj[]) : v && typeof v === 'object' ? [v as Obj] : [])
const str = (v: unknown): string | undefined => (typeof v === 'string' && v.length > 0 ? v : undefined)
/** A count and a French word, plural from 2 on: `1 fichier`, `2 fichiers`. */
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? 's' : ''}`

function esc(text: unknown): string {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

/**
 * Records a problem once per type, message and place (the types are listed above PROBLEM_LABEL).
 * It returns `undefined`, so that a caller can write `return report(...)`.
 */
function report(project: Project, type: string, message: string, at?: string): undefined {
  if (!project.problems.some((p) => p.type === type && p.message === message && p.at === at)) project.problems.push({ type, message, at })
  return undefined
}

const isInside = (dir: string, file: string) => {
  const path = relative(dir, file)
  return !isAbsolute(path) && path !== '..' && !path.startsWith(`..${sep}`)
}

// ---------- reading the project (§3)

export function loadProject(baseFile: string): Project {
  const base = realpathSync(resolve(baseFile))
  const baseDir = dirname(base)
  const project: Project = {
    baseFile: base,
    entries: [],
    byId: new Map(),
    files: [],
    problems: [],
    mentions: new Map(),
    assets: new Map(),
    palette: 'lbc',
    assetRoot: resolve(baseDir, '..'),
  }
  const seen = new Set<string>()
  const queue = [base]
  const add = (data: Obj, file: string, shared: boolean) => {
    const id = str(data.id)
    if (!id) return void report(project, 'entry-without-id', `Dans ${relative(baseDir, file)}`)
    if (project.byId.has(id)) return void report(project, 'duplicate-entry', `L’id « ${id} » est déjà pris (${relative(baseDir, file)})`, id)
    const kind = shared ? 'entry' : (str(data.kind) ?? 'entry')
    const entry: Entry = { id, kind, name: str(data.name) ?? id, data, file, shared, group: str(data.metadata?.group) }
    project.entries.push(entry)
    project.byId.set(id, entry)
  }
  while (queue.length > 0) {
    const file = queue.shift() as string
    if (seen.has(file)) continue
    seen.add(file)
    let doc: Obj
    try {
      doc = parse(readFileSync(file, 'utf8')) as Obj
    } catch (error) {
      report(project, 'file-unreadable', `${relative(baseDir, file)} : ${(error as Error).message}`)
      continue
    }
    project.files.push(file)
    if (Array.isArray(doc?.entries)) {
      for (const e of doc.entries) add(e, file, false)
      for (const e of arr(doc.shared)) add(e, file, true)
    } else if (doc?.kind) add(doc, file, false)
    for (const ref of arr(doc?.refs)) {
      if (ref.rel !== 'file' || !str(ref.href)) continue
      const target = resolveFile(dirname(file), ref.href)
      if (!target || !isInside(baseDir, target)) {
        report(project, 'file-outside', `La référence rel: file « ${ref.href} » n’est pas un fichier du dossier du document : elle n’est pas suivie`)
      } else if (!existsSync(target)) report(project, 'file-missing', `Le fichier « ${ref.href} » n’existe pas`)
      else queue.push(realpathSync(target))
    }
  }
  for (const name of readdirSync(baseDir, { recursive: true }) as string[]) {
    const file = join(baseDir, name)
    if (name.endsWith('.dsds.yaml') && !seen.has(realpathSync(file))) {
      report(project, 'unlisted-file', `Le fichier « ${name} » n’est atteint par aucune référence rel: file : ses entrées ne sont pas lues`)
    }
  }
  return project
}

function resolveFile(dir: string, href: string): string | undefined {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return undefined
  const target = resolve(dir, href)
  try {
    return existsSync(target) ? realpathSync(target) : target
  } catch {
    return target
  }
}

const IMAGE_TYPES = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'])
const MAX_IMAGE_BYTES = 5 * 1024 * 1024

/**
 * The site address of a local image that a page shows, or nothing. The path is relative to the entry's file.
 * The file must exist, be an image of a known type under the asset root and weigh at most 5 MB.
 * A local path that does not qualify is reported, and the page shows the alternative text instead.
 * A web address, a path that starts with `/` and a fragment that starts with `#` are not local: the page shows the alternative text, without a report.
 */
function assetFor(project: Project, entry: Entry | undefined, url: string, at?: string): string | undefined {
  if (!entry || /^[a-z][a-z0-9+.-]*:|^[/#]/i.test(url)) return undefined
  const problem = (why: string) => report(project, 'image-not-embedded', `L’image « ${url} » n’est pas reprise : ${why}`, at ?? entry.id)
  let path: string
  try {
    path = decodeURI(url.split(/[?#]/)[0] ?? '')
  } catch {
    return problem('son chemin est mal encodé')
  }
  const file = resolveFile(dirname(entry.file), path)
  if (!file || !existsSync(file)) return problem('le fichier n’existe pas')
  if (!IMAGE_TYPES.has(extname(file).toLowerCase())) return problem('ce n’est pas une image connue')
  if (!isInside(project.assetRoot, file)) return problem('elle sort du dépôt')
  if (statSync(file).size > MAX_IMAGE_BYTES) return problem('elle pèse plus de 5 Mo')
  const known = [...project.assets].find(([, source]) => source === file)
  if (known) return `assets/${known[0]}`
  let name = basename(file)
  for (let n = 2; project.assets.has(name); n++) name = `${basename(file, extname(file))}-${n}${extname(file)}`
  project.assets.set(name, file)
  const size = pngSize(file)
  if (size) {
    if (!sizeCache.has(project)) sizeCache.set(project, new Map())
    sizeCache.get(project)?.set(`assets/${name}`, size)
  }
  return `assets/${name}`
}

type Size = { width: number; height: number }
/** The size of each copied PNG, by its site address, so that a lazy image holds its place before it loads. */
const sizeCache = new WeakMap<Project, Map<string, Size>>()
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

/** The width and height in the IHDR header of a PNG, from its first 24 bytes, or nothing if the file is not a PNG that can be read. */
function pngSize(file: string): Size | undefined {
  if (extname(file).toLowerCase() !== '.png') return undefined
  const head = Buffer.alloc(24)
  let fd: number | undefined
  try {
    fd = openSync(file, 'r')
    if (readSync(fd, head, 0, 24, 0) < 24) return undefined
  } catch {
    return undefined
  } finally {
    if (fd !== undefined) closeSync(fd)
  }
  if (!head.subarray(0, 8).equals(PNG_SIGNATURE) || head.toString('latin1', 12, 16) !== 'IHDR') return undefined
  const width = head.readUInt32BE(16)
  const height = head.readUInt32BE(20)
  return width > 0 && height > 0 ? { width, height } : undefined
}

/** An image that opens at full size in its own tab, because a wide diagram is small in the column. */
function imageHtml(project: Project, src: string, alt: unknown): string {
  const size = sizeCache.get(project)?.get(src)
  const dims = size ? ` width="${size.width}" height="${size.height}"` : ''
  return `<a class="image" href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(alt ?? '')}"${dims} loading="lazy"></a>`
}

// ---------- addresses (§2.2, §2.3)

const RANK: Record<Strength, number> = { id: 3, text: 2, reused: 1 }
const TEXT_KEY: Record<string, string> = { guidelines: 'statement', definitions: 'term', steps: 'title', examples: 'title' }
const addressCache = new WeakMap<Entry, Map<string, Addr>>()
const candidateCache = new WeakMap<Entry, Omit<Addr, 'ambiguous'>[]>()
const anchorCache = new WeakMap<Entry, Map<Obj, string>>()

const sameAsOf =(node: Obj): string | undefined => str(arr(node.refs).find((r) => r.rel === 'same-as' && str(r.to))?.to)

type ItemRef = { node: Obj; sectionKind: string; anatomy: boolean }

function* itemsOf(entry: Entry): Generator<ItemRef> {
  function* freeform(list: Obj[], anatomy: boolean): Generator<ItemRef> {
    for (const f of list) {
      yield { node: f, sectionKind: 'freeform', anatomy }
      yield* freeform(arr(f.items), anatomy)
    }
  }
  for (const section of arr(entry.data.sections)) {
    const anatomy = section.context === 'anatomy'
    if (section.kind === 'section') yield* freeform(arr(section.freeform), anatomy)
    else for (const node of arr(section.items)) yield { node, sectionKind: String(section.kind), anatomy }
  }
}

/** Every thing that has an address on an entry, before two things with the same address are compared (§2.3). */
function addressCandidates(entry: Entry): Omit<Addr, 'ambiguous'>[] {
  const cached = candidateCache.get(entry)
  if (cached) return cached
  const cands: Omit<Addr, 'ambiguous'>[] = []
  const add = (address: string | undefined, source: Strength, node: Obj, sectionKind: string) => {
    if (address) cands.push({ address, source, node, sectionKind })
  }
  for (const { node, sectionKind } of itemsOf(entry)) {
    const text = str(node[sectionKind === 'freeform' ? 'title' : (TEXT_KEY[sectionKind] ?? '')])
    const reused = sameAsOf(node)
    if (str(node.id)) add(node.id, 'id', node, sectionKind)
    else if (text && slugify(text)) add(slugify(text), 'text', node, sectionKind)
    else if (reused?.includes('#')) add(reused.slice(reused.indexOf('#') + 1), 'reused', node, sectionKind)
    for (const ex of [...arr(node.examples), ...arr(node.example)]) add(str(ex.id), 'id', ex, 'example')
  }
  for (const trait of arr(entry.data.traits)) {
    add(str(trait.id), 'id', trait, 'trait')
    for (const value of arr(trait.values)) add(str(trait.id) && str(value.id) ? `${trait.id}.${value.id}` : undefined, 'id', value, 'value')
  }
  candidateCache.set(entry, cands)
  return cands
}

/** The key of a thing a pointer starts from or leads to: `entry`, or `entry#address`. */
const keyOf = (entry: Entry, address?: string) => (address ? `${entry.id}#${address}` : entry.id)

/** Where a problem is: the entry, or `entry#address` for an item, whether or not its address won (§10). */
function atOf(entry: Entry, node?: Obj): string {
  return keyOf(entry, node && addressCandidates(entry).find((c) => c.node === node)?.address)
}

export function addressesOf(entry: Entry): Map<string, Addr> {
  const cached = addressCache.get(entry)
  if (cached) return cached
  const cands = addressCandidates(entry)
  const table = new Map<string, Addr>()
  for (const c of cands) {
    const best = table.get(c.address)
    if (!best || RANK[c.source] > RANK[best.source]) table.set(c.address, { ...c, ambiguous: false })
    else if (RANK[c.source] === RANK[best.source]) best.ambiguous = true
  }
  addressCache.set(entry, table)
  return table
}

function anchorOf(entry: Entry, node: Obj): string | undefined {
  let byNode = anchorCache.get(entry)
  if (!byNode) {
    byNode = new Map()
    for (const a of addressesOf(entry).values()) if (!a.ambiguous) byNode.set(a.node, a.address)
    anchorCache.set(entry, byNode)
  }
  return byNode.get(node)
}

/** An anchor is a valid HTML id: anything but letters, digits and `_ . : -` becomes `_`. */
const anchorId = (address: string) => `i-${address.replace(/[^A-Za-z0-9_.:-]/g, '_')}`

/**
 * The file of an entry. Two ids never give the same file: a character that a file name cannot hold is written `~` and its code in hex,
 * and the id `index`, which is the home page, is written `~index`.
 */
const pageFile =(id: string) =>
  `${id === 'index' ? '~index' : id.replace(/[^A-Za-z0-9._-]/g, (c) => `~${c.codePointAt(0)?.toString(16)}`)}.html`

/** Resolves `entryId#address`, and reports what is missing. */
function resolveTo(project: Project, to: string, at?: string): Resolved | undefined {
  const hash = to.indexOf('#')
  const id = hash < 0 ? to : to.slice(0, hash)
  const address = hash < 0 ? undefined : to.slice(hash + 1)
  const entry = project.byId.get(id)
  if (!entry) return report(project, 'unresolved-entry', `Cible introuvable : ${to}`, at)
  if (!address) return { entry }
  const addr = addressesOf(entry).get(address)
  if (!addr) return report(project, 'unresolved-item', `${id} n’a pas l’adresse ${address}`, at)
  if (addr.ambiguous) return report(project, 'ambiguous-address', `${to} désigne deux items`, at)
  return { entry, address, addr }
}

// ---------- reused content (§4)

const CONTENT: Record<string, string[]> = {
  guidelines: ['level', 'statement', 'checks'],
  definitions: ['term', 'definition', 'usage'],
  steps: ['title', 'description'],
  examples: ['title', 'description'],
}
type Effective = { content: Obj; direct?: Resolved; statedBy?: Resolved }

/**
 * The content that an item shows, following its `same-as` chain (§4, §9). Each field comes from the first item of the chain that has it.
 * A `same-as` to an item of a different kind is reported as `same-as-kind` and stops the chain.
 * `level-mismatch` is checked on the first hop only. A cycle stops the chain silently, and `reportLoops` reports it later.
 */

function effectiveOf(project: Project, entry: Entry, node: Obj, sectionKind: string): Effective {
  const fields = CONTENT[sectionKind] ?? []
  const content: Obj = {}
  for (const f of fields) if (node[f] !== undefined) content[f] = node[f]
  const out: Effective = { content }
  let cur = node
  let curEntry = entry
  const seen = new Set<Obj>([node])
  for (let to = sameAsOf(cur); to; to = sameAsOf(cur)) {
    const here = atOf(curEntry, cur)
    const target = resolveTo(project, to, here)
    if (!target?.addr) break
    if (seen.has(target.addr.node)) {
      out.statedBy = undefined
      break
    }
    if (target.addr.sectionKind !== sectionKind) {
      report(project, 'same-as-kind', `${to} n’est pas de la même sorte que l’item qui le reprend`, here)
      break
    }
    seen.add(target.addr.node)
    if (!out.direct) out.direct = target
    out.statedBy = target
    if (content.level !== undefined && target.addr.node.level !== undefined && content.level !== target.addr.node.level && cur === node) {
      report(project, 'level-mismatch', `Le niveau de l’item diffère de celui de ${to}`, here)
    }
    for (const f of fields) if (content[f] === undefined && target.addr.node[f] !== undefined) content[f] = target.addr.node[f]
    cur = target.addr.node
    curEntry = target.entry
  }
  return out
}

/** The short name of an addressed thing (§2.4). */
function labelOf(project: Project, target: Resolved): string | undefined {
  const { addr, entry } = target
  if (!addr) return entry.name
  if (addr.sectionKind === 'trait' || addr.sectionKind === 'value') return str(addr.node.name)
  if (addr.sectionKind === 'freeform') return str(addr.node.title)
  if (addr.sectionKind === 'definitions' || addr.sectionKind === 'steps') {
    return str(effectiveOf(project, entry, addr.node, addr.sectionKind).content[TEXT_KEY[addr.sectionKind] ?? ''])
  }
  return undefined
}

const targetHref = (t: Resolved) => `${pageFile(t.entry.id)}${t.address ? `#${anchorId(t.address)}` : ''}`

// ---------- Markdown (§2.4)

/** The shape of a `to` (common/ref.schema.yaml): an entry id, then `#` and an address. */
const TO_PATTERN = new RegExp(
  '^[A-Za-z0-9_$]+(-[A-Za-z0-9_$]+)*([./][A-Za-z0-9_$]+(-[A-Za-z0-9_$]+)*)*' +
    '(#[A-Za-z0-9_$]+(-[A-Za-z0-9_$]+)*(\\.[A-Za-z0-9_$]+(-[A-Za-z0-9_$]+)*)*)?$',
)

const isSafeUrl = (url: string) => /^(https?:|mailto:)/i.test(url)

function npmUrl(href: string): string {
  const parts = href.slice(4).split('/')
  return `https://www.npmjs.com/package/${parts[0]?.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]}`
}

/** A link to an external address: a web link, an npm package, or plain code for anything else (a relative path is not in the site). */
function linkFor(href: string, text?: string): string {
  const label = esc(text ?? shortHref(href))
  const title = text ? ` title="${esc(href)}"` : ''
  if (isSafeUrl(href)) return `<a href="${esc(href)}"${title}>${label}</a>`
  if (/^npm:/i.test(href)) return `<a href="${esc(npmUrl(href))}"${title}>${label}</a>`
  return `<code>${label}</code>`
}

/** An address for people: no scheme, no `www.`, no trailing slash. */
function shortHref(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')
}

type MdCtx = { src: string; project: Project; from?: Entry; at?: string; links: InlineLink[]; defs: Map<string, string> }
type MdNode = { type: string; children?: MdNode[]; value?: string; url?: string; lang?: string | null; depth?: number } & Obj

function mdInline(node: MdNode, ctx: MdCtx): string {
  return (node.children ?? []).map((c) => mdNode(c, ctx, false)).join('')
}

function mdLink(url: string, node: MdNode, ctx: MdCtx, form: InlineLink['form']): string {
  const inner = mdInline(node, ctx)
  if (!/^dsds:/i.test(url)) return isSafeUrl(url) ? `<a href="${esc(url)}">${inner}</a>` : inner
  let target = url.slice(5)
  try {
    target = decodeURIComponent(target)
  } catch {
    // keep the raw target: a malformed escape is reported below
  }
  const at = ctx.at ?? ctx.from?.id
  const autolink = form === 'autolink'
  const link: InlineLink = { target, form, resolved: false, offset: node.position?.start?.offset ?? 0 }
  ctx.links.push(link)
  const wellFormed = TO_PATTERN.test(target)
  const resolved = wellFormed ? resolveTo(ctx.project, target, at) : report(ctx.project, 'malformed-link', `${url} n’a pas la forme entrée#adresse`, at)
  if (!resolved) {
    link.text = autolink ? target : plainOf(node)
    const why = wellFormed ? `Cible introuvable : ${target}` : 'Lien mal formé'
    return `<span class="broken-link" title="${esc(why)}">${autolink ? esc(target) : inner}</span>`
  }
  const label = autolink ? (labelOf(ctx.project, resolved) ?? target) : plainOf(node)
  link.resolved = true
  link.resolves = keyOf(resolved.entry, resolved.address)
  link.text = label
  if (ctx.from && resolved.entry !== ctx.from) {
    if (!ctx.project.mentions.has(resolved.entry.id)) ctx.project.mentions.set(resolved.entry.id, new Set())
    ctx.project.mentions.get(resolved.entry.id)?.add(ctx.from.id)
  }
  return `<a href="${esc(targetHref(resolved))}">${autolink ? esc(label) : inner}</a>`
}

/** The text of a Markdown node, with the blocks of a document joined by a space. */
function plainOf(node: MdNode): string {
  if (node.type === 'text' || node.type === 'inlineCode') return String(node.value)
  return (node.children ?? []).map(plainOf).join(node.type === 'root' ? ' ' : '')
}

function mdNode(node: MdNode, ctx: MdCtx, tight: boolean): string {
  const kids = () => (node.children ?? []).map((c) => mdNode(c, ctx, tight)).join('')
  switch (node.type) {
    case 'root':
      return kids()
    case 'paragraph':
      return tight ? kids() : `<p>${kids()}</p>`
    case 'heading': {
      const level = Math.min((node.depth ?? 1) + 2, 6)
      return `<h${level}>${kids()}</h${level}>`
    }
    case 'text':
      return esc(node.value)
    case 'emphasis':
      return `<em>${kids()}</em>`
    case 'strong':
      return `<strong>${kids()}</strong>`
    case 'inlineCode':
      return `<code>${esc(node.value)}</code>`
    case 'code':
      return `<pre><code${node.lang ? ` class="language-${esc(node.lang)}"` : ''}>${esc(node.value)}</code></pre>`
    case 'blockquote':
      return `<blockquote>${kids()}</blockquote>`
    case 'list': {
      const inner = (node.children ?? []).map((c) => mdNode(c, ctx, !node.spread)).join('')
      return node.ordered ? `<ol${node.start && node.start !== 1 ? ` start="${node.start}"` : ''}>${inner}</ol>` : `<ul>${inner}</ul>`
    }
    case 'listItem':
      return `<li>${kids()}</li>`
    case 'link': {
      const autolink = ctx.src[node.position?.start?.offset ?? -1] === '<'
      return mdLink(String(node.url), node, ctx, autolink ? 'autolink' : 'inline')
    }
    case 'linkReference': {
      const url = ctx.defs.get(String(node.identifier))
      return url === undefined ? kids() : mdLink(url, node, ctx, 'reference')
    }
    case 'definition':
      return ''
    case 'break':
      return '<br>'
    case 'thematicBreak':
      return '<hr>'
    case 'image': {
      const src = assetFor(ctx.project, ctx.from, String(node.url), ctx.at)
      return src ? imageHtml(ctx.project, src, node.alt) : `<span class="img-alt">${esc(node.alt)}</span>`
    }
    default:
      return node.children ? kids() : esc(node.value)
  }
}

function collectDefinitions(node: MdNode, defs: Map<string, string>) {
  if (node.type === 'definition') defs.set(String(node.identifier), String(node.url))
  for (const c of node.children ?? []) collectDefinitions(c, defs)
}

export function renderMarkdown(md: unknown, project: Project, from?: Entry, at?: string): { html: string; links: InlineLink[] } {
  const src = String(md ?? '')
  const tree = fromMarkdown(src) as MdNode
  const ctx: MdCtx = { src, project, from, at, links: [], defs: new Map() }
  collectDefinitions(tree, ctx.defs)
  return { html: mdNode(tree, ctx, false), links: ctx.links }
}

function plainText(md: unknown): string {
  return plainOf(fromMarkdown(String(md ?? '')) as MdNode).replace(/\s+/g, ' ').trim()
}

// ---------- relations (§5)

const OUT_LABEL: Record<string, string> = {
  uses: 'Utilise',
  extends: 'Étend',
  'alternative-to': 'Alternatives',
  'replaced-by': 'Remplacé par',
  'relates-to': 'Voir aussi',
  refines: 'Précise',
}
const IN_LABEL: Record<string, string> = {
  uses: 'Utilisé par',
  extends: 'Étendu par',
  'alternative-to': 'Alternative de',
  'replaced-by': 'Remplace',
  'relates-to': 'Voir aussi',
  refines: 'Précisé par',
  cites: 'Cité par',
  'checked-by': 'Sert de contrôle à',
}
const IN_ORDER = ['uses', 'extends', 'alternative-to', 'replaced-by', 'relates-to', 'refines', 'cites', 'checked-by']
const pointerCache = new WeakMap<Project, Pointer[]>()
const reusedCache = new WeakMap<Project, Map<Obj, { entry: Entry; node: Obj }[]>>()
type SameAs = { entry: Entry; node: Obj; sectionKind: string; target: Addr }
const sameAsCache = new WeakMap<Project, SameAs[]>()

function itemLabel(node: Obj): string {
  return plainText(str(node.statement) ?? str(node.term) ?? str(node.title) ?? str(node.id) ?? '').slice(0, 70)
}

function pointersOf(project: Project): Pointer[] {
  const cached = pointerCache.get(project)
  if (cached) return cached
  const out: Pointer[] = []
  for (const from of project.entries) {
    let part = false
    const push = (rel: string, to: unknown, node?: Obj) => {
      if (!str(to) || rel === 'same-as' || rel === 'file') return
      const r = resolveTo(project, String(to), atOf(from, node))
      if (r) out.push({ from, node, rel, to: String(to), toEntry: r.entry, toAddress: r.address, part })
    }
    const pushAll = (owner: Obj, node?: Obj) => {
      for (const [field, rel] of [['uses', 'uses'], ['extends', 'extends'], ['alternatives', 'alternative-to'], ['refines', 'refines']] as const) {
        for (const r of arr(owner[field])) push(rel, r.to, node)
      }
      for (const r of arr(owner.refs)) push(String(r.rel), r.to, node)
      for (const r of arr(owner.evidence)) push('cites', r.to, node)
      for (const r of arr(owner.checks)) push('checked-by', r.to, node)
    }
    pushAll(from.data)
    for (const r of arr(from.data.metadata?.status?.replacedBy)) push('replaced-by', r.to)
    for (const item of itemsOf(from)) {
      part = item.anatomy
      pushAll(item.node, item.node)
    }
    part = false
    for (const t of arr(from.data.traits)) {
      for (const r of arr(t.status?.replacedBy)) push('replaced-by', r.to, t)
      for (const v of arr(t.values)) for (const r of arr(v.status?.replacedBy)) push('replaced-by', r.to, v)
    }
  }
  pointerCache.set(project, out)
  return out
}

/** Every item whose same-as reference resolves, with the item that it reuses. */
function sameAsLinks(project: Project): SameAs[] {
  const cached = sameAsCache.get(project)
  if (cached) return cached
  const out: SameAs[] = []
  for (const entry of project.entries) {
    for (const { node, sectionKind } of itemsOf(entry)) {
      const to = sameAsOf(node)
      const target = to ? resolveTo(project, to, atOf(entry, node)) : undefined
      if (target?.addr) out.push({ entry, node, sectionKind, target: target.addr })
    }
  }
  sameAsCache.set(project, out)
  return out
}

/** Items that reuse a given item through same-as, by the node that is reused, only when the kinds match. */
function reusedBy(project: Project): Map<Obj, { entry: Entry; node: Obj }[]> {
  const cached = reusedCache.get(project)
  if (cached) return cached
  const map = new Map<Obj, { entry: Entry; node: Obj }[]>()
  reusedCache.set(project, map)
  for (const { entry, node, sectionKind, target } of sameAsLinks(project)) {
    if (target.sectionKind === sectionKind) map.set(target.node, [...(map.get(target.node) ?? []), { entry, node }])
  }
  return map
}

// ---------- chains and successors (§7, §9)

function findLoops<T>(project: Project, rel: string, nodes: T[], next: (node: T) => T[], label: (node: T) => string) {
  const done = new Set<T>()
  const walk = (node: T, path: T[]) => {
    const at = path.indexOf(node)
    if (at >= 0) {
      report(project, 'cycle', `${rel} : ${[...path.slice(at), node].map(label).join(' → ')}`, label(node))
      return
    }
    if (done.has(node)) return
    for (const n of next(node)) walk(n, [...path, node])
    done.add(node)
  }
  for (const node of nodes) walk(node, [])
}

/** A chain must never lead back to where it started (§9): each loop is reported once, at its first thing. */
function reportLoops(project: Project) {
  const edges = (rel: string, key: (p: Pointer) => string, target: (p: Pointer) => string) => {
    const map = new Map<string, string[]>()
    for (const p of pointersOf(project).filter((q) => q.rel === rel && !q.part)) {
      if (key(p) !== target(p)) map.set(key(p), [...(map.get(key(p)) ?? []), target(p)])
    }
    return map
  }
  const ids = project.entries.map((e) => e.id)
  for (const rel of ['uses', 'extends']) {
    const map = edges(rel, (p) => p.from.id, (p) => p.toEntry.id)
    findLoops(project, rel, ids, (n) => map.get(n) ?? [], (n) => n)
  }
  const replaced = edges('replaced-by', (p) => atOf(p.from, p.node), (p) => keyOf(p.toEntry, p.toAddress))
  findLoops(project, 'replaced-by', [...replaced.keys()], (n) => replaced.get(n) ?? [], (n) => n)
  const reuses = new Map(sameAsLinks(project).map((s) => [s.node, s]))
  const reused = (n: Obj) => {
    const s = reuses.get(n)
    return s ? [s.target.node] : []
  }
  findLoops(project, 'same-as', [...reuses.keys()], reused, (n) => {
    const s = reuses.get(n)
    return s ? atOf(s.entry, s.node) : '?'
  })
}

// ---------- checks of this repository
// The DSDS processing rules know nothing of these two checks. They come from the conventions of dsds/README.md: a conflict between
// sources is written once in the base document and linked from the entries it affects, and a strong rule says where it comes from.

/** The title of the section of the base document that holds one item per conflict between sources. */
export const CONFLICT_SECTION = 'Les conflits entre les sources'

/**
 * The `must` and `should` rules that may have no evidence, as `entry#address`. Add a rule here only when its source cannot be
 * cited, and say why next to it. Use a rule `id`, so that the address stays the same when the statement changes.
 */
export const RULES_WITHOUT_EVIDENCE = new Set<string>([
  // Rules of this DSDS about its own sources and usage. No upstream document states them, and a `checks` entry holds what can be tested.
  'spark#source-order',
  'spark#spark-first',
])

/** The first words of a text, for a message. */
const firstWords = (md: unknown, count = 8) => {
  const words = plainText(md).split(' ').filter(Boolean)
  return words.slice(0, count).join(' ') + (words.length > count ? '…' : '')
}

/**
 * The targets of the `dsds:` links in the texts of an entry's own data. It reads the source, not the rendered page, because a page
 * also shows the text of the items it reuses with `same-as`, and that text belongs to another entry.
 */
function inlineTargetsOf(entry: Entry): string[] {
  const out: string[] = []
  const walkMd = (node: MdNode) => {
    if ((node.type === 'link' || node.type === 'definition') && /^dsds:/i.test(String(node.url))) out.push(String(node.url).slice(5))
    for (const c of node.children ?? []) walkMd(c)
  }
  const walk = (value: unknown) => {
    if (typeof value === 'string') {
      if (/dsds:/i.test(value)) walkMd(fromMarkdown(value) as MdNode)
    } else if (value && typeof value === 'object') for (const v of Object.values(value)) walk(v)
  }
  walk(entry.data)
  return out.map((target) => {
    try {
      return decodeURIComponent(target)
    } catch {
      return target
    }
  })
}

/**
 * Reports a conflict that no other entry links (with a `to` of any relation, `same-as` included, or a `dsds:` link in a text), and a
 * conflict without an `id`. A link from the entry that holds the conflict does not count.
 */
function reportUnlinkedConflicts(project: Project) {
  const linked = new Map<Obj, Set<Entry>>()
  const add = (node: Obj | undefined, from: Entry) => {
    if (node) linked.set(node, new Set([...(linked.get(node) ?? []), from]))
  }
  for (const s of sameAsLinks(project)) add(s.target.node, s.entry)
  for (const p of pointersOf(project)) if (p.toAddress) add(addressesOf(p.toEntry).get(p.toAddress)?.node, p.from)
  for (const from of project.entries) {
    for (const target of inlineTargetsOf(from)) {
      const hash = target.indexOf('#')
      const to = hash < 0 ? undefined : project.byId.get(target.slice(0, hash))
      if (to) add(addressesOf(to).get(target.slice(hash + 1))?.node, from)
    }
  }
  for (const entry of project.entries.filter((e) => e.file === project.baseFile)) {
    for (const section of arr(entry.data.sections).filter((s) => s.title === CONFLICT_SECTION)) {
      for (const node of arr(section.items)) {
        if (!str(node.id)) {
          report(project, 'conflict-not-linked', `Le conflit « ${firstWords(node.term)} » n’a pas d’id, donc aucune entrée ne peut le relier`, atOf(entry, node))
        } else if (![...(linked.get(node) ?? [])].some((from) => from !== entry)) {
          report(project, 'conflict-not-linked', `Le conflit ${node.id} n’est relié depuis aucune entrée`, keyOf(entry, node.id))
        }
      }
    }
  }
}

/** Reports a `must` or `should` rule that has no `evidence` and reuses no rule with `same-as` (that rule then gives the evidence). */
function reportRulesWithoutEvidence(project: Project) {
  for (const entry of project.entries) {
    for (const { node, sectionKind } of itemsOf(entry)) {
      if (sectionKind !== 'guidelines' || (node.level !== 'must' && node.level !== 'should')) continue
      if (arr(node.evidence).length > 0 || sameAsOf(node) || RULES_WITHOUT_EVIDENCE.has(atOf(entry, node))) continue
      const rule = str(node.id) ?? `« ${firstWords(node.statement)} »`
      report(project, 'rule-without-evidence', `La règle ${rule} de ${entry.id} est ${node.level} mais n’a ni evidence ni same-as`, atOf(entry, node))
    }
  }
}

type Succession = { successors: string[]; choose: boolean }

/** What replaces something deprecated: the last successors of the `replaced-by` chain, and whether a reader must choose (§7). */
export function successionOf(project: Project, status: Obj | undefined, at?: string): Succession | undefined {
  const direct = arr(status?.replacedBy).map((r) => (str(r.to) ? resolveTo(project, r.to, at) : undefined)).filter(Boolean) as Resolved[]
  if (status?.status !== 'deprecated' || direct.length === 0) return undefined
  const last = (target: Resolved, seen: Set<string>): string[] => {
    const key = keyOf(target.entry, target.address)
    const next = target.addr ? target.addr.node.status : target.entry.data.metadata?.status
    const further = arr(next?.replacedBy).map((r) => (str(r.to) ? resolveTo(project, r.to, key) : undefined)).filter(Boolean) as Resolved[]
    if (seen.has(key)) return []
    if (next?.status !== 'deprecated' || further.length === 0) return [key]
    return further.flatMap((f) => last(f, new Set([...seen, key])))
  }
  const successors = [...new Set(direct.flatMap((d) => last(d, new Set())))]
  return { successors, choose: successors.length > 1 }
}

// ---------- rendering the parts of a page

const LEVEL_TITLE: Record<string, string> = { must: 'doit', should: 'devrait', may: 'peut', 'should-not': 'ne devrait pas', 'must-not': 'ne doit pas' }
const FOR_LABEL: Record<string, string> = { all: 'Humains et agents', human: 'Humains', agent: 'Agents' }
const KIND_LABEL: Record<string, string> = { system: 'Système', component: 'Composant', token: 'Token', theme: 'Thème', entry: 'Entrée' }
const KIND_PLURAL: Record<string, string> = { system: 'Systèmes', component: 'Composants', token: 'Tokens', theme: 'Thèmes', entry: 'Entrées' }
const KIND_ORDER = ['system', 'component', 'token', 'theme', 'entry']
const CHECK_LABEL: Record<string, string> = {
  programmatic: 'Programmatique',
  manual: 'Manuel',
  discriminative: 'Modèle de classement',
  generative: 'Modèle de jugement',
}

const kindLabel = (kind: string) => KIND_LABEL[kind] ?? kind
function levelPill(level: unknown): string {
  if (!str(level)) return ''
  return `<span class="level level-${esc(level)}" title="${esc(LEVEL_TITLE[String(level)] ?? level)}">${esc(level)}</span>`
}

function forPill(value: unknown): string {
  const label = esc(FOR_LABEL[String(value ?? 'all')] ?? value)
  return `<span class="for for-${esc(value ?? 'all')}" title="Public : ${label}">${label}</span>`
}

function tagChips(tags: unknown): string {
  if (arr(tags).length === 0) return ''
  return `<span class="tags">${(tags as string[]).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</span>`
}

type Ctx = { project: Project; entry: Entry; reused: Map<Obj, { entry: Entry; node: Obj }[]>; at?: string }

const md = (ctx: Ctx, text: unknown) => (str(text) ? `<div class="md">${renderMarkdown(text, ctx.project, ctx.entry, ctx.at).html}</div>` : '')

/** Renders an item so that a problem in its Markdown is reported at the item. */
function inItem(ctx: Ctx, node: Obj, render: () => string): string {
  const before = ctx.at
  ctx.at = atOf(ctx.entry, node)
  try {
    return render()
  } finally {
    ctx.at = before
  }
}

function entryLink(e: Entry, address?: string): string {
  return `<a href="${esc(pageFile(e.id))}${address ? `#${anchorId(address)}` : ''}">${esc(e.name)}</a>`
}

/** A pointer: a `to` as an internal link, an `href` as an external one. */
function refHtml(ctx: Ctx, ref: Obj): string {
  const note = str(ref.note) ? ` <span class="note">${esc(ref.note)}</span>` : ''
  const role = str(ref.role) ? ` <span class="role">${esc(ref.role)}</span>` : ''
  if (str(ref.to)) {
    const target = resolveTo(ctx.project, ref.to, ctx.at ?? ctx.entry.id)
    const text = target ? `${target.entry.name}${target.address ? ` › ${labelOf(ctx.project, target) ?? target.address}` : ''}` : ref.to
    return `${target ? `<a href="${esc(targetHref(target))}">${esc(text)}</a>` : `<span class="broken-link">${esc(text)}</span>`}${role}${note}`
  }
  const named = str(ref.role)
  return `${str(ref.href) ? linkFor(ref.href, named) : ''}${named ? '' : role}${note}`
}

const refList = (ctx: Ctx, title: string, refs: unknown, cls = 'refs') =>
  arr(refs).length > 0
    ? `<div class="${cls}"><p class="group-label">${esc(title)}</p><ul>${arr(refs).map((r) => `<li>${refHtml(ctx, r)}</li>`).join('')}</ul></div>`
    : ''

function checksHtml(ctx: Ctx, checks: unknown): string {
  if (arr(checks).length === 0) return ''
  const items = arr(checks).map((c) => {
    const kind = String(c.kind)
    return `<li class="check check-${esc(kind)}"><span class="check-kind">${esc(CHECK_LABEL[kind] ?? kind)}</span> ${refHtml(ctx, c)}</li>`
  })
  return `<div class="checks"><p class="group-label">Contrôles</p><ul>${items.join('')}</ul></div>`
}

function itemRelations(ctx: Ctx, node: Obj): string {
  const reuse = ctx.reused.get(node) ?? []
  const reuseHtml = reuse.length > 0
    ? `<div class="refs"><p class="group-label">Reprise par</p><ul>${reuse
        .map((r) => `<li>${entryLink(r.entry, anchorOf(r.entry, r.node))} <span class="note">${esc(itemLabel(r.node))}</span></li>`)
        .join('')}</ul></div>`
    : ''
  return [
    refList(ctx, 'Sources', node.evidence, 'evidence'),
    refList(ctx, OUT_LABEL.uses ?? '', node.uses),
    refList(ctx, OUT_LABEL['alternative-to'] ?? '', node.alternatives),
    refList(ctx, OUT_LABEL.refines ?? '', node.refines),
    refList(ctx, 'Références', arr(node.refs).filter((r) => r.rel !== 'same-as')),
    reuseHtml,
  ].join('')
}

/** The line that names the reused item and, when the chain goes further, the item that states the content. */
function reuseNote(eff: Effective, node: Obj): string {
  const to = sameAsOf(node)
  if (!to) return ''
  if (!eff.direct) return `<p class="same-as-note">Reprise de <code>${esc(to)}</code> (cible introuvable)</p>`
  const link = (r: Resolved) => `<a href="${esc(targetHref(r))}">${esc(r.entry.name)}${r.address ? ` › ${esc(r.address)}` : ''}</a>`
  const stated = eff.statedBy && eff.statedBy.addr?.node !== eff.direct.addr?.node ? ` Énoncé par ${link(eff.statedBy)}.` : ''
  return `<p class="same-as-note">Reprise de ${link(eff.direct)}.${stated}</p>`
}

function guidelineHtml(ctx: Ctx, node: Obj): string {
  return inItem(ctx, node, () => {
    const eff = effectiveOf(ctx.project, ctx.entry, node, 'guidelines')
    const id = anchorOf(ctx.entry, node)
    const note = reuseNote(eff, node)
    const body = `${md(ctx, eff.content.statement)}${checksHtml(ctx, eff.content.checks)}`
    const level = eff.content.level ?? node.level
    return `<li class="rule"${id ? ` id="${esc(anchorId(id))}"` : ''}><div class="rule-head">${levelPill(level)}${tagChips(node.tags)}</div>` +
      `<div class="rule-body">${note ? `<div class="same-as">${note}${body}</div>` : body}${itemRelations(ctx, node)}</div></li>`
  })
}

function definitionHtml(ctx: Ctx, node: Obj): string {
  return inItem(ctx, node, () => {
    const eff = effectiveOf(ctx.project, ctx.entry, node, 'definitions')
    const id = anchorOf(ctx.entry, node)
    const note = reuseNote(eff, node)
    const usage = str(eff.content.usage) ? `<div class="usage"><strong>Usage</strong>${md(ctx, eff.content.usage)}</div>` : ''
    return `<dt${id ? ` id="${esc(anchorId(id))}"` : ''}>${esc(eff.content.term ?? '')}</dt>` +
      `<dd>${note}${md(ctx, eff.content.definition)}${usage}${itemRelations(ctx, node)}</dd>`
  })
}

function exampleHtml(ctx: Ctx, ex: Obj): string {
  return inItem(ctx, ex, () => {
    const id = anchorOf(ctx.entry, ex)
    const title = str(ex.title) ? `<h3>${esc(ex.title)}</h3>` : ''
    return `<article class="example"${id ? ` id="${esc(anchorId(id))}"` : ''}>${title}${md(ctx, ex.description)}` +
      `${ex.ref ? refList(ctx, 'Démo', [ex.ref]) : ''}</article>`
  })
}

function stepHtml(ctx: Ctx, node: Obj): string {
  return inItem(ctx, node, () => {
    const eff = effectiveOf(ctx.project, ctx.entry, node, 'steps')
    const id = anchorOf(ctx.entry, node)
    return `<li class="step"${id ? ` id="${esc(anchorId(id))}"` : ''}><strong>${esc(eff.content.title ?? '')}</strong>` +
      `${node.optional ? ' <span class="tag">facultatif</span>' : ''}${reuseNote(eff, node)}${md(ctx, eff.content.description)}` +
      `${refList(ctx, OUT_LABEL.uses ?? '', node.uses)}${arr(node.examples).map((e) => exampleHtml(ctx, e)).join('')}` +
      `${itemRelations(ctx, { ...node, uses: undefined })}</li>`
  })
}

function freeformHtml(ctx: Ctx, list: Obj[], depth: number): string {
  return list.map((f) => inItem(ctx, f, () => {
    const id = anchorOf(ctx.entry, f)
    const level = Math.min(depth + 2, 6)
    return `<section class="freeform"${id ? ` id="${esc(anchorId(id))}"` : ''}><h${level}>${esc(f.title)}</h${level}>${md(ctx, f.body)}` +
      `${arr(f.examples).map((e) => exampleHtml(ctx, e)).join('')}${freeformHtml(ctx, arr(f.items), depth + 1)}</section>`
  })).join('')
}

const FRAMING: Record<string, string> = { 'when-to-use': 'Quand l’utiliser', 'how-to-use': 'Comment l’utiliser' }
const DEFAULT_TITLE: Record<string, string> = {
  guidelines: 'Règles',
  definitions: 'Définitions',
  steps: 'Étapes',
  examples: 'Exemples',
  section: 'Texte libre',
}

function sectionOrder(s: Obj): number {
  if (s.kind === 'guidelines') return s.framing === 'when-to-use' ? 0 : s.framing === 'how-to-use' ? 1 : 2
  return { definitions: 3, steps: 4, examples: 5, section: 6 }[String(s.kind)] ?? 7
}

function sectionTitle(s: Obj): string {
  const kind = String(s.kind)
  return str(s.title) ?? (kind === 'guidelines' && s.framing ? FRAMING[String(s.framing)] : undefined) ?? DEFAULT_TITLE[kind] ?? kind
}

function sectionHtml(ctx: Ctx, s: Obj, n: number): string {
  const kind = String(s.kind)
  const title = sectionTitle(s)
  const framing = s.framing && str(s.title) ? `<span class="framing">${esc(FRAMING[String(s.framing)])}</span>` : ''
  const anatomy = s.context === 'anatomy' ? '<span class="framing">Anatomie</span>' : ''
  const items = arr(s.items)
  let body = ''
  if (kind === 'guidelines') body = `<ul class="rules">${items.map((i) => guidelineHtml(ctx, i)).join('')}</ul>`
  else if (kind === 'definitions') body = `<dl>${items.map((i) => definitionHtml(ctx, i)).join('')}</dl>`
  else if (kind === 'steps') {
    const tag = s.ordered === false ? 'ul' : 'ol'
    body = `<${tag} class="steps ${tag === 'ol' ? 'steps-ordered' : ''}">${items.map((i) => stepHtml(ctx, i)).join('')}</${tag}>`
  }
  else if (kind === 'examples') body = items.map((i) => exampleHtml(ctx, i)).join('')
  else body = freeformHtml(ctx, arr(s.freeform), 1)
  return `<section class="section section-${esc(kind)}" id="section-${n}">` +
    `<div class="section-head"><h2>${esc(title)}</h2><div class="section-meta">${framing}${anatomy}${forPill(s.for)}${tagChips(s.tags)}</div></div>` +
    `${md(ctx, s.description)}${s.context === 'anatomy' ? '' : md(ctx, s.context)}${body}</section>`
}

function figmaLinks(entry: Entry): string {
  const ext = entry.data.$extensions?.['com.figma']
  const url = (o: Obj) => `https://www.figma.com/design/${o.fileKey}${str(o.nodeId) ? `?node-id=${String(o.nodeId).replace(/:/g, '-')}` : ''}`
  const links: string[] = []
  if (str(ext?.fileKey)) links.push(`<a href="${esc(url(ext))}">Ouvrir dans Figma</a>`)
  if (str(ext?.specs?.fileKey)) links.push(`<a href="${esc(url(ext.specs))}">Ouvrir les specs dans Figma</a>`)
  return links.length > 0 ? `<p class="figma">${links.join('')}</p>` : ''
}

function componentHtml(ctx: Ctx): string {
  const d = ctx.entry.data
  const parts: string[] = []
  const sources = arr(d.source)
  if (sources.length > 0) {
    parts.push(`<h3>Source</h3><ul>${sources.map((s) => `<li>${str(s.platform) ? `<span class="tag">${esc(s.platform)}</span> ` : ''}` +
      `${linkFor(String(s.href ?? s.file ?? ''))}${str(s.role) ? ` <span class="role">${esc(s.role)}</span>` : ''}</li>`).join('')}</ul>`)
  }
  if (arr(d.imports).length > 0) {
    const platform = (p: unknown) => (str(p) ? `<span class="tag">${esc(p)}</span> ` : '')
    const imports = arr(d.imports).map((i) => `<p>${platform(i.platform)}${esc(i.package ?? '')}</p><pre><code>${esc(i.code)}</code></pre>`)
    parts.push(`<h3>Imports</h3>${imports.join('')}`)
  }
  if (arr(d.specs).length > 0) parts.push(`<h3>Specs</h3>${refList(ctx, 'Contrat', d.specs, 'specs')}`)
  if (arr(d.traits).length > 0) {
    const rows = arr(d.traits).map((t) => {
      const values = arr(t.values).map((v) => {
        const address = `${t.id}.${v.id}`
        const name = str(v.name) ? ` <strong>${esc(v.name)}</strong>` : ''
        const deprecated = v.status?.status === 'deprecated'
          ? `<div class="deprecated">${statusPill('deprecated')} ${md(ctx, v.status.deprecationNotice)}${successorsHtml(ctx, v.status, v)}</div>`
          : ''
        return `<li id="${esc(anchorId(address))}"><code>${esc(address)}</code>${name} ${md(ctx, v.description)}${deprecated}</li>`
      })
      const name = str(t.name) ? `<br>${esc(t.name)}` : ''
      return `<tr id="${esc(anchorId(String(t.id)))}"><td><code>${esc(t.id)}</code>${name}</td><td>${esc(t.traitType)} · ${esc(t.kind)}</td>` +
        `<td>${md(ctx, t.description)}${values.length > 0 ? `<ul class="values">${values.join('')}</ul>` : ''}</td></tr>`
    })
    const head = '<thead><tr><th>Id</th><th>Sorte</th><th>Description et valeurs</th></tr></thead>'
    parts.push(`<h3>Traits</h3><div class="table-wrap"><table>${head}<tbody>${rows.join('')}</tbody></table></div>`)
  }
  if (arr(d.combos).length > 0) {
    parts.push(`<h3>Combinaisons</h3><ul class="combos">${arr(d.combos).map((c) => `<li><code>${esc(c.subject)}</code> ${levelPill(c.level)} ` +
      `${arr(c.items).map((i) => `<code>${esc(i)}</code>`).join(', ')}${str(c.note) ? ` <span class="note">${esc(c.note)}</span>` : ''}</li>`).join('')}</ul>`)
  }
  if (parts.length === 0) return ''
  return `<section class="section component" id="component"><div class="section-head"><h2>Fiche technique</h2></div>${parts.join('')}</section>`
}

function relationsHtml(ctx: Ctx): string {
  const d = ctx.entry.data
  const out = [
    refList(ctx, OUT_LABEL.uses ?? '', d.uses),
    refList(ctx, OUT_LABEL.extends ?? '', d.extends),
    refList(ctx, OUT_LABEL['alternative-to'] ?? '', d.alternatives),
    refList(ctx, 'Références', arr(d.refs).filter((r) => r.rel !== 'file')),
  ]
  const incoming = pointersOf(ctx.project).filter((p) => p.toEntry === ctx.entry && p.from !== ctx.entry)
  const seen = new Set<string>()
  for (const rel of IN_ORDER) {
    const items = incoming.filter((p) => p.rel === rel).flatMap((p) => {
      const via = p.node ? itemLabel(p.node) : ''
      const key = `${rel}|${p.from.id}|${via}`
      if (seen.has(key)) return []
      seen.add(key)
      return [`<li>${entryLink(p.from, p.node ? anchorOf(p.from, p.node) : undefined)}${via ? ` <span class="note">dans « ${esc(via)} »</span>` : ''}</li>`]
    })
    if (items.length > 0) out.push(`<div class="refs incoming"><p class="group-label">${esc(IN_LABEL[rel] ?? rel)}</p><ul>${items.join('')}</ul></div>`)
  }
  const mentions = [...(ctx.project.mentions.get(ctx.entry.id) ?? [])].map((id) => ctx.project.byId.get(id)).filter(Boolean) as Entry[]
  if (mentions.length > 0) {
    const items = mentions.sort((a, b) => a.name.localeCompare(b.name, 'fr')).map((e) => `<li>${entryLink(e)}</li>`)
    out.push(`<div class="refs mentions"><p class="group-label">Mentionné dans</p><ul>${items.join('')}</ul></div>`)
  }
  const html = out.join('')
  if (!html) return ''
  return `<section class="section relations" id="relations"><div class="section-head"><h2>Relations</h2></div>` +
    `<div class="relations-grid">${html}</div></section>`
}

const statusPill = (status: string) => `<span class="status status-${esc(status)}">${status === 'deprecated' ? 'Déprécié' : esc(status)}</span>`

/**
 * A text that starts with an ISO date, such as `2026-12-16`, as « 16 décembre 2026 ». Any other text stays as it is.
 * The YAML parser keeps a date as a string, because its default schema has no timestamp type.
 */
function frenchDate(value: unknown): string {
  const text = String(value)
  const iso = /^\d{4}-\d{2}-\d{2}/.exec(text)?.[0]
  const date = iso ? new Date(`${iso}T00:00:00Z`) : undefined
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }) : text
}

/**
 * The visual sample of an entry (`metadata.preview`): an `http(s)` image, or a local one under the rules of `assetFor`.
 * Any other address, such as `mailto:`, and a local file that cannot be used show nothing.
 */
function previewHtml(project: Project, entry: Entry): string {
  const preview = entry.data.metadata?.preview
  if (!preview || preview.kind !== 'image' || !str(preview.url)) return ''
  const url = String(preview.url)
  const src = /^https?:/i.test(url) ? url : assetFor(project, entry, url, entry.id)
  if (!src) return ''
  const note = str(preview.note) ? `<figcaption>${esc(preview.note)}</figcaption>` : ''
  return `<figure class="preview">${imageHtml(project, src, preview.alt)}${note}</figure>`
}

function metaHtml(entry: Entry): string {
  const m = entry.data.metadata ?? {}
  const facts = [
    `<li class="kind kind-${esc(entry.kind)}">${esc(kindLabel(entry.kind))}${entry.shared ? ' partagée' : ''}</li>`,
    ...(entry.group ? [`<li><a href="index.html#group-${esc(entry.group)}">${esc(entry.group)}</a></li>`] : []),
    `<li><code>${esc(entry.id)}</code></li>`,
    ...arr(m.platforms).map((p) => `<li class="platform">${esc(p)}</li>`),
    ...(str(m.version) ? [`<li>v${esc(m.version)}</li>`] : []),
    ...(str(m.status?.status) && m.status.status !== 'stable' ? [`<li>${statusPill(String(m.status.status))}</li>`] : []),
    ...arr(m.tags).map((t) => `<li class="tag">${esc(t)}</li>`),
    ...(m.updated?.date ? [`<li class="note">Mis à jour le ${esc(frenchDate(m.updated.date))}</li>`] : []),
  ]
  return `<ul class="facts">${facts.join('')}</ul>`
}

function successorsHtml(ctx: Ctx, status: Obj | undefined, node?: Obj): string {
  const succession = successionOf(ctx.project, status, atOf(ctx.entry, node))
  if (!succession) return ''
  const list = succession.successors.map((to) => `<li>${refHtml(ctx, { to })}</li>`).join('')
  const choose = succession.choose ? '<p class="note">Plusieurs successeurs : choisir selon l’avis de dépréciation.</p>' : ''
  return `<div class="refs"><p class="group-label">À utiliser à la place</p><ul>${list}</ul>${choose}</div>`
}

function statusHtml(ctx: Ctx): string {
  const status = ctx.entry.data.metadata?.status
  if (status?.status !== 'deprecated') return ''
  return `<div class="deprecated"><strong>Déprécié.</strong> ${renderMarkdown(status.deprecationNotice ?? '', ctx.project, ctx.entry).html}` +
    `${refList(ctx, OUT_LABEL['replaced-by'] ?? '', status.replacedBy)}${successorsHtml(ctx, status)}</div>`
}

function entryBody(project: Project, entry: Entry): { html: string; toc: { id: string; label: string }[] } {
  const ctx: Ctx = { project, entry, reused: reusedBy(project) }
  const sections = arr(entry.data.sections).map((s, i) => ({ s, i })).sort((a, b) => sectionOrder(a.s) - sectionOrder(b.s) || a.i - b.i)
  const sheet = componentHtml(ctx)
  const relations = relationsHtml(ctx)
  const toc = [
    ...sections.map(({ s }, n) => ({ id: `section-${n}`, label: sectionTitle(s) })),
    ...(sheet ? [{ id: 'component', label: 'Fiche technique' }] : []),
    ...(relations ? [{ id: 'relations', label: 'Relations' }] : []),
  ]
  const lead = str(entry.data.description) ? `<div class="lead md">${renderMarkdown(entry.data.description, project, entry).html}</div>` : ''
  const head = `<header class="entry-head"><h1>${esc(entry.name)}</h1>${lead}${metaHtml(entry)}${figmaLinks(entry)}</header>`
  const tabs = toc.length > 1
    ? `<nav class="tabs" aria-label="Sections de la page">${toc.map((t) => `<a href="#${esc(t.id)}">${esc(t.label)}</a>`).join('')}</nav>`
    : ''
  const body = `${head}${tabs}${previewHtml(project, entry)}${statusHtml(ctx)}${sections.map(({ s }, n) => sectionHtml(ctx, s, n)).join('')}${sheet}${relations}`
  return { html: `${body}${pagerHtml(project, entry)}`, toc }
}

/** The previous and the next entry of the same group, to read a family in order. */
function pagerHtml(project: Project, entry: Entry): string {
  if (!entry.group) return ''
  const group = sortedEntries(project).filter((e) => e.group === entry.group)
  const at = group.indexOf(entry)
  const link = (e: Entry | undefined, rel: string, label: string) =>
    e ? `<a class="pager-${rel}" rel="${rel}" href="${esc(pageFile(e.id))}"><span class="pager-label">${label}</span>${esc(e.name)}</a>` : '<span></span>'
  if (group.length < 2) return ''
  return `<nav class="pager" aria-label="Dans le groupe ${esc(SHORT_GROUP(entry.group))}">` +
    `${link(group[at - 1], 'prev', 'Précédent')}${link(group[at + 1], 'next', 'Suivant')}</nav>`
}

// ---------- the pages

const SHORT_GROUP = (group: string) => group.split('.').pop() ?? group

/** The navigation of every page: the entries by kind and group, with the kind of the current page open. */
function navHtml(project: Project, current?: Entry): string {
  const link = (e: Entry) =>
    `<li><a href="${esc(pageFile(e.id))}"${e === current ? ' class="current" aria-current="page"' : ''}>${esc(e.name)}</a></li>`
  const blocks = entriesByKind(project).map(({ kind, list, groups }) => {
    const inner = groups
      .map((g) => {
        const title = g && groups.length > 1 ? `<p class="nav-group">${esc(SHORT_GROUP(g))}</p>` : ''
        return `${title}<ul>${list.filter((e) => (e.group ?? '') === g).map(link).join('')}</ul>`
      })
      .join('')
    const count = `<span class="count">${list.length}</span>`
    const open = current?.kind === kind ? ' open' : ''
    return `<details class="nav-kind" data-kind="${esc(kind)}"${open}><summary>${esc(KIND_PLURAL[kind] ?? kind)} ${count}</summary>${inner}</details>`
  })
  const home = `<a class="side-home${current ? '' : ' current'}" href="index.html">Accueil</a>`
  const close = `<div class="drawer-close"><a class="icon-btn" href="#main" aria-label="Fermer le menu">${ICON_CLOSE}</a></div>`
  return `<nav class="side" id="menu" aria-label="Entrées">${close}${home}${blocks.join('')}</nav><a class="scrim" href="#main" tabindex="-1" aria-hidden="true"></a>`
}

/** Line icons for the controls: one stroke, drawn for this site. The CSS sets the stroke from the colour of the control. */
const svgIcon = (path: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>`
const ICON_MENU = svgIcon('<path d="M4 6h16M4 12h16M4 18h16"/>')
const ICON_CLOSE = svgIcon('<path d="M6 6l12 12M18 6L6 18"/>')
const ICON_SEARCH = '<svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>'

/** Runs before the first paint, so that a theme chosen on an earlier visit does not flash. The switch itself is in enhance.js. */
const THEME_INIT = `try{var t=localStorage.getItem('dsds-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`

function page(project: Project, title: string, main: string, current?: Entry, toc: { id: string; label: string }[] = []): string {
  const problems = shownProblems(project).length
  const tocHtml = toc.length > 1
    ? `<aside class="toc"><nav aria-label="Sur cette page"><p>Sur cette page</p><ul>` +
      `${toc.map((t) => `<li><a href="#${esc(t.id)}">${esc(t.label)}</a></li>`).join('')}</ul></nav></aside>`
    : ''
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="${project.palette === 'lbc' ? '#ffffff' : '#fdf8ff'}" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="${project.palette === 'lbc' ? '#202730' : '#141218'}" media="(prefers-color-scheme: dark)">
<title>${esc(title)} · Spark DSDS</title>
<link rel="stylesheet" href="style.css">${project.palette === 'lbc' ? '\n<link rel="stylesheet" href="palette-lbc.css">' : ''}
<link rel="icon" href="logo-icon.svg" type="image/svg+xml">
<script>${THEME_INIT}</script>
</head>
<body>
<a class="skip" href="#main">Aller au contenu</a>
<header class="top">
<a class="icon-btn menu-link" href="#menu" aria-label="Menu" aria-controls="menu" aria-expanded="false">${ICON_MENU}</a>
<a class="brand" href="index.html"><img class="logo-light" src="spark-logo-light.svg" alt="Spark" width="85" height="40"><img class="logo-dark" src="spark-logo-dark.svg" alt="Spark" width="85" height="40"><span class="brand-sub">DSDS</span></a>
<form class="search" role="search" onsubmit="return false">
${ICON_SEARCH}
<input type="search" id="q" placeholder="Rechercher…" aria-label="Rechercher un composant, un token ou une règle" autocomplete="off">
<kbd class="search-key">/</kbd>
<ul id="results" aria-live="polite" hidden></ul>
</form>
${problems > 0 ? `<a class="problems-link" href="index.html#problems">${problems} problème${problems > 1 ? 's' : ''}</a>` : ''}
<noscript><span class="note">La recherche demande JavaScript.</span></noscript>
</header>
<div class="shell">
${navHtml(project, current)}
<main id="main" tabindex="-1">${main}</main>
${tocHtml}
</div>
<script src="search.js" defer></script>
<script src="enhance.js" defer></script>
</body>
</html>
`
}

function sortedEntries(project: Project): Entry[] {
  return [...project.entries].sort((a, b) => a.name.localeCompare(b.name, 'fr'))
}

/** The entries of each kind that the project has, in KIND_ORDER then any other kind, with their groups in order. */
function entriesByKind(project: Project): { kind: string; list: Entry[]; groups: string[] }[] {
  const entries = sortedEntries(project)
  const kinds = [...new Set([...KIND_ORDER, ...project.entries.map((e) => e.kind)])].filter((k) => project.entries.some((e) => e.kind === k))
  return kinds.map((kind) => {
    const list = entries.filter((e) => e.kind === kind)
    return { kind, list, groups: [...new Set(list.map((e) => e.group ?? ''))].sort((a, b) => a.localeCompare(b)) }
  })
}

/**
 * The problems that the site lists. The command line prints every problem and `--strict` counts every problem, but the site leaves out
 * the `file-*` ones (a file that cannot be read or followed), so the home page can say « Aucun problème » while `--strict` fails.
 */
const shownProblems = (project: Project) => project.problems.filter((p) => !p.type.startsWith('file-'))

/*
 * The problem types. `at` is where the problem is: an entry id, or `entry#address` for an item.
 *
 * | type                    | cause                                                                             | shown        |
 * | ----------------------- | --------------------------------------------------------------------------------- | ------------ |
 * | `entry-without-id`      | an entry has no `id`                                                              | site         |
 * | `duplicate-entry`       | two entries have the same `id`, and the second is dropped                         | site         |
 * | `file-unreadable`       | a file that `rel: file` reaches is not valid YAML                                 | command line |
 * | `file-outside`          | a `rel: file` href is a URL or leaves the folder of the base document             | command line |
 * | `file-missing`          | a `rel: file` href names a file that does not exist                               | command line |
 * | `unlisted-file`         | a `*.dsds.yaml` file in the base document’s folder that no `rel: file` reaches    | site         |
 * | `image-not-embedded`    | a local image is missing, of an unknown type, outside the repository or over 5 MB | site         |
 * | `unresolved-entry`      | a `to` or a `dsds:` link names an entry that does not exist                       | site         |
 * | `unresolved-item`       | a `to` or a `dsds:` link names an address that the entry does not have            | site         |
 * | `ambiguous-address`     | two items of an entry have the same address, or a link names such an address      | site         |
 * | `same-as-kind`          | a `same-as` reuses an item of a different kind                                    | site         |
 * | `level-mismatch`        | a reusing rule states a level that differs from the rule it reuses                | site         |
 * | `malformed-link`        | a `dsds:` link is not shaped like a `to`                                          | site         |
 * | `cycle`                 | a `uses`, `extends`, `same-as` or `replaced-by` chain leads back to its start     | site         |
 * | `conflict-not-linked`   | a conflict of the base document has no `id`, or no other entry links it           | site         |
 * | `rule-without-evidence` | a `must` or `should` rule has no `evidence` and no `same-as`                      | site         |
 */
const PROBLEM_LABEL: Record<string, string> = {
  'unlisted-file': 'Fichier non listé',
  'image-not-embedded': 'Image non reprise',
  cycle: 'Boucle',
  'unresolved-entry': 'Entrée introuvable',
  'unresolved-item': 'Adresse introuvable',
  'ambiguous-address': 'Adresse ambiguë',
  'level-mismatch': 'Niveaux différents',
  'same-as-kind': 'Sorte différente',
  'malformed-link': 'Lien mal formé',
  'duplicate-entry': 'Id en double',
  'entry-without-id': 'Entrée sans id',
  'conflict-not-linked': 'Conflit non relié',
  'rule-without-evidence': 'Règle sans source',
}

/** Where a problem is, as a link to the page of the entry (and the item) that holds it. */
function problemPlace(project: Project, problem: Problem): string {
  if (!problem.at) return ''
  const hash = problem.at.indexOf('#')
  const entry = project.byId.get(hash < 0 ? problem.at : problem.at.slice(0, hash))
  if (!entry) return ` <span class="note">(${esc(problem.at)})</span>`
  const anchor = hash < 0 ? '' : `#${anchorId(problem.at.slice(hash + 1))}`
  return ` <a class="note" href="${esc(pageFile(entry.id))}${esc(anchor)}">${esc(problem.at)}</a>`
}

function indexPage(project: Project): string {
  const li = (e: Entry) => `<li><a href="${esc(pageFile(e.id))}">${esc(e.name)}</a>` +
    `${str(e.data.description) ? `<span class="entry-desc">${esc(plainText(e.data.description).slice(0, 130))}</span>` : ''}</li>`
  const byKind = entriesByKind(project)
  const kindSections = byKind.map(({ kind, list, groups }) => {
    const inner = groups.length === 1 && groups[0] === ''
      ? `<ul class="entries">${list.map(li).join('')}</ul>`
      : groups
        .map((g) => {
          const title = `<h3${g ? ` id="group-${esc(g)}"` : ''}>${g ? esc(g) : 'Sans groupe'}</h3>`
          return `${title}<ul class="entries">${list.filter((e) => (e.group ?? '') === g).map(li).join('')}</ul>`
        })
        .join('')
    const title = `${esc(KIND_PLURAL[kind] ?? kind)} <span class="count">${list.length}</span>`
    return `<section class="section" id="type-${esc(kind)}" data-kind="${esc(kind)}"><div class="section-head"><h2>${title}</h2></div>${inner}</section>`
  })
  const system = project.entries.find((e) => e.kind === 'system')
  const kindNav = `<ul class="type-nav">${byKind.map(({ kind: k }) => `<li><a href="#type-${esc(k)}">${esc(KIND_PLURAL[k] ?? k)}</a></li>`).join('')}</ul>`
  const problems = shownProblems(project)
  const problemsHtml = problems.length > 0
    ? `<p class="note">Ces points viennent de la lecture des documents : le site s’affiche quand même.</p><ul class="problems">${problems
        .map((p) => `<li><strong>${esc(PROBLEM_LABEL[p.type] ?? p.type)}</strong> ${esc(p.message)}${problemPlace(project, p)}</li>`)
        .join('')}</ul>`
    : '<p class="note">Aucun problème : tous les liens et toutes les adresses se résolvent.</p>'
  const main = `<header class="entry-head"><h1>${system ? esc(system.name) : 'Documentation DSDS'}</h1>` +
    `${system ? `<div class="lead md">${renderMarkdown(system.data.description ?? '', project, system).html}</div>` : ''}` +
    `<ul class="facts"><li>${plural(project.entries.length, 'entrée')}</li><li>${plural(project.files.length, 'fichier')}</li>` +
    `${system ? `<li><a href="${esc(pageFile(system.id))}">Page du système</a></li>` : ''}</ul>${kindNav}</header>` +
    `${kindSections.join('')}<section class="section" id="problems"><div class="section-head"><h2>Problèmes de lecture</h2></div>${problemsHtml}</section>`
  return page(project, 'Accueil', main)
}

const ASSETS = import.meta.dirname
const STYLE = readFileSync(join(ASSETS, 'style.css'), 'utf8')
const SEARCH_JS = readFileSync(join(ASSETS, 'search.js'), 'utf8')
const ENHANCE_JS = readFileSync(join(ASSETS, 'enhance.js'), 'utf8')
/** The Part palette of leboncoin, loaded after `style.css` unless the site is built with `--palette m3`. */
const PALETTE_LBC = readFileSync(join(ASSETS, 'palette-lbc.css'), 'utf8')
/** The Spark logos of the repository (`.art`), copied as they are: the header uses the one that suits the theme, the tab icon uses the mark. */
const ART = join(ASSETS, '..', '..', '.art')
const LOGOS = ['spark-logo-light.svg', 'spark-logo-dark.svg', 'logo-icon.svg']

export function renderSite(project: Project): { files: Map<string, string>; assets: Map<string, string>; problems: Problem[] } {
  const files = new Map<string, string>()
  // First pass: render every body to collect the inline links, because a "mentioned in" list needs all of them. The second pass keeps the output.
  for (const entry of project.entries) {
    for (const a of addressesOf(entry).values()) {
      if (a.ambiguous) report(project, 'ambiguous-address', `« ${a.address} » désigne deux items`, entry.id)
    }
    entryBody(project, entry)
  }
  reportLoops(project)
  reportUnlinkedConflicts(project)
  reportRulesWithoutEvidence(project)
  for (const entry of project.entries) {
    const { html, toc } = entryBody(project, entry)
    files.set(pageFile(entry.id), page(project, entry.name, html, entry, toc))
  }
  files.set('index.html', indexPage(project))
  files.set('style.css', STYLE)
  if (project.palette === 'lbc') files.set('palette-lbc.css', PALETTE_LBC)
  for (const logo of LOGOS) files.set(logo, readFileSync(join(ART, logo), 'utf8'))
  const index = project.entries.map((e) => {
    const texts: string[] = [e.name]
    for (const { node } of itemsOf(e)) {
      texts.push(plainText(str(node.statement) ?? str(node.term) ?? str(node.title) ?? ''), plainText(str(node.definition) ?? str(node.body) ?? ''))
    }
    const desc = plainText(e.data.description ?? '').slice(0, 220)
    const text = texts.join(' ').slice(0, 3000)
    return { id: e.id, name: e.name, kind: e.kind, label: kindLabel(e.kind), group: e.group ?? '', url: pageFile(e.id), desc, text }
  })
  files.set('search-index.js', `window.DSDS_INDEX = ${JSON.stringify(index)}\n`)
  files.set('search.js', SEARCH_JS)
  files.set('enhance.js', ENHANCE_JS)
  return { files, assets: project.assets, problems: project.problems }
}

/**
 * Writes the site into `outDir`. `pages` is the number of entry pages (index.html is not counted), `files` the number of DSDS documents read,
 * and `bytes` the size of everything written, the copied images included. `problems` holds every problem, also those the site leaves out.
 */
export function buildSite(baseFile: string, outDir: string, options: { palette?: Palette } = {}) {
  const project = loadProject(baseFile)
  if (options.palette) project.palette = options.palette
  const { files, assets, problems } = renderSite(project)
  mkdirSync(outDir, { recursive: true })
  let bytes = 0
  for (const [name, content] of files) {
    writeFileSync(join(outDir, name), content)
    bytes += Buffer.byteLength(content)
  }
  if (assets.size > 0) mkdirSync(join(outDir, 'assets'), { recursive: true })
  for (const [name, source] of assets) {
    copyFileSync(source, join(outDir, 'assets', name))
    bytes += statSync(source).size
  }
  return { pages: project.entries.length, files: project.files.length, bytes, problems, out: outDir }
}

const USAGE = 'Usage: node script/dsds-html/build-dsds-html.ts [--base dsds/spark.dsds.yaml] [--out dist/dsds] [--palette lbc|m3] [--strict]'

function usageError(message: string): never {
  console.error(`${message}\n${USAGE}`)
  process.exit(2)
}

/** The oldest Node that runs this file. Node added `import.meta.main` in 24.2.0, and before that it is `undefined`. */
export const MIN_NODE = '24.2'

/** True when the Node version `version` (`24.1.9` or `v24.1.9`) is MIN_NODE or later. */
export function isNodeSupported(version: string): boolean {
  const [major, minor] = version.replace(/^v/, '').split('.').map(Number)
  const [minMajor, minMinor] = MIN_NODE.split('.').map(Number)
  return major > minMajor || (major === minMajor && minor >= minMinor)
}

// An older Node would skip the block below without a word, because `import.meta.main` is `undefined` there. So this check finds
// the entry script from `process.argv[1]` instead: the real path of that file is `import.meta.filename` when this file is the entry.
// The guard runs only on a Node that loads a `.ts` file without a flag: 22.18 or later on the 22 line, 23.6 or later on the 23 line.
// An older Node stops with its own error before it reaches this line.
const isEntryScript = () => {
  try {
    return realpathSync(process.argv[1] ?? '') === import.meta.filename
  } catch {
    return false
  }
}
if (isEntryScript() && !isNodeSupported(process.versions.node)) {
  console.error(`Ce script demande Node ${MIN_NODE} ou plus récent, et la version trouvée est Node ${process.versions.node}.`)
  process.exit(2)
}

if (import.meta.main) {
  let flags: { base: string; out?: string; palette?: string; strict: boolean }
  try {
    flags = parseArgs({
      options: {
        base: { type: 'string', default: 'dsds/spark.dsds.yaml' },
        out: { type: 'string' },
        palette: { type: 'string' },
        strict: { type: 'boolean', default: false },
      },
    }).values
  } catch (error) {
    usageError((error as Error).message)
  }
  if (flags.palette !== undefined && flags.palette !== 'lbc' && flags.palette !== 'm3') usageError(`La palette « ${flags.palette} » n’existe pas : « lbc » et « m3 » sont connues.`)
  const palette = flags.palette as Palette | undefined
  // `--palette m3` writes next to the default site unless `--out` says otherwise.
  const outDir = flags.out ?? (palette === 'm3' ? 'dist/dsds-m3' : 'dist/dsds')
  if (!existsSync(resolve(flags.base))) usageError(`Le document de base « ${flags.base} » n’existe pas.`)
  const started = performance.now()
  const result = buildSite(resolve(flags.base), resolve(outDir), { palette })
  const ms = Math.round(performance.now() - started)
  const size = `${(result.bytes / 1024).toFixed(0)} Ko`
  const counts = `${plural(result.files, 'fichier')}, ${plural(result.pages, 'page')}, ${size}, ${ms} ms, ${plural(result.problems.length, 'problème')}`
  console.log(`DSDS : ${counts} → ${result.out}`)
  for (const p of result.problems) console.warn(`  ${p.type}: ${p.message}${p.at ? ` (${p.at})` : ''}`)
  if (flags.strict && result.problems.length > 0) process.exit(1)
}
