// The search box. It finds an entry by its name, its id, its group, the start of its description or the start of the text of its items.
// Index: search-index.js sets window.DSDS_INDEX, an array with one object per entry, written by renderSite in build-dsds-html.ts:
//   { id, name, kind, label, group, url, desc, text }
//   label is the French name of the kind, url the page of the entry, desc the first 220 characters of the description in plain text,
//   and text the entry name followed by the statement (or term or title) and the definition (or body) of each item, cut at 3000 characters.
//   So a word that appears only after those 3000 characters finds nothing.
// Match: the query and the fields are lower-cased, and an entry matches when it holds every word of the query. Accents count, so « ecran »
// does not find « écran ». The entries that hold more words in their name or id come first, and the list stops at 10.
// Markup: the input #q and the list #results, both inside .search (a click outside .search hides the list). Each result is
// li > a[href] > span.result-kind. The page loads search-index.js from its own folder.
(() => {
  const input = document.getElementById('q')
  const list = document.getElementById('results')
  let data = window.DSDS_INDEX || null
  // The index is large, so it loads when the search is used, not on every page. It is a script, search-index.js, and not JSON,
  // because a script tag works when the site is opened from file:// and fetch does not.
  let loading
  const load = () => {
    if (data) return Promise.resolve()
    loading = loading || new Promise((resolve) => {
      const script = document.createElement('script')
      script.src = 'search-index.js'
      script.onload = () => { data = window.DSDS_INDEX || []; resolve() }
      script.onerror = () => { data = []; resolve() }
      document.head.append(script)
    })
    return loading
  }
  if (!input || !list) return
  const find = (query) => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (words.length === 0) return []
    return (data || []).map((e) => ({ e, hay: [e.name, e.id, e.group, e.desc, e.text].join(' ').toLowerCase(), head: (e.name + ' ' + e.id).toLowerCase() }))
      .filter((r) => words.every((w) => r.hay.includes(w)))
      .sort((a, b) => words.filter((w) => b.head.includes(w)).length - words.filter((w) => a.head.includes(w)).length)
      .slice(0, 10).map((r) => r.e)
  }
  const show = () => {
    const found = find(input.value)
    list.hidden = input.value.trim() === ''
    list.replaceChildren(...found.map((e) => {
      const li = document.createElement('li')
      const a = document.createElement('a')
      const kind = document.createElement('span')
      a.href = e.url
      a.append(document.createTextNode(e.name))
      kind.className = 'result-kind'
      kind.textContent = e.label || e.kind
      a.append(kind)
      li.append(a)
      return li
    }))
    if (found.length === 0 && !list.hidden) {
      list.textContent = 'Aucun résultat pour « ' + input.value.trim() + ' ». Essayez le nom d’un composant ou d’un token.'
    }
  }
  input.addEventListener('focus', load, { once: true })
  input.addEventListener('input', () => load().then(show))
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') list.querySelector('a')?.click()
    if (ev.key === 'ArrowDown') { ev.preventDefault(); list.querySelector('a')?.focus() }
    if (ev.key === 'Escape') { input.value = ''; show() }
  })
  list.addEventListener('keydown', (ev) => {
    const links = [...list.querySelectorAll('a')]
    const at = links.indexOf(document.activeElement)
    if (ev.key === 'ArrowDown') { ev.preventDefault(); links[at + 1]?.focus() }
    if (ev.key === 'ArrowUp') { ev.preventDefault(); (links[at - 1] || input).focus() }
  })
  document.addEventListener('keydown', (ev) => {
    if (ev.key === '/' && document.activeElement !== input && !/input|textarea/i.test(document.activeElement?.tagName || '')) {
      ev.preventDefault()
      input.focus()
    }
  })
  document.addEventListener('click', (ev) => { if (!ev.target.closest?.('.search')) list.hidden = true })
})()
