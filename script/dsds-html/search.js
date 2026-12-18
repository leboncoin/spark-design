// The search box: it finds an entry by its name, its id, its group, its description or the text of its items.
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
    if (ev.key === 'k' && (ev.metaKey || ev.ctrlKey)) {
      ev.preventDefault()
      input.focus()
      input.select()
    }
    if (ev.key === '/' && document.activeElement !== input && !/input|textarea/i.test(document.activeElement?.tagName || '')) {
      ev.preventDefault()
      input.focus()
    }
  })
  document.addEventListener('click', (ev) => { if (!ev.target.closest?.('.search')) list.hidden = true })
})()
