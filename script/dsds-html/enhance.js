// Small touches, none of them needed to read a page: the current entry centred in the sidebar, the sections of an entry as tabs, the menu
// drawer of small screens, a copy button on code blocks, and a copy of the link of a rule. Without this script every section stays visible
// and the menu opens through its link.
(() => {
  const flash = (button, text, back) => {
    button.textContent = text
    button.classList.add('done')
    setTimeout(() => { button.textContent = back; button.classList.remove('done') }, 1600)
  }
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true } catch { return false }
  }
  // The list of entries is long: bring the current page into view inside the sidebar, without moving the page. The layout of the
  // list settles in the first moments, so the position is set again until the reader scrolls the list.
  const side = document.querySelector('.side')
  const current = side?.querySelector('a.current')
  let touched = false
  const centre = () => {
    if (side && current && !touched) side.scrollTop = current.offsetTop - side.clientHeight / 2 + current.offsetHeight / 2
  }
  for (const type of ['wheel', 'pointerdown', 'touchstart', 'keydown']) side?.addEventListener(type, () => { touched = true }, { passive: true })
  centre()
  for (const ms of [100, 400, 1000]) setTimeout(centre, ms)

  // The menu drawer: the link opens it, Escape and the close link shut it, and the focus goes in and comes back.
  const root = document.documentElement
  const opener = document.querySelector('.menu-link')
  const setMenu = (open) => {
    root.classList.toggle('menu-open', open)
    if (open) side?.querySelector('a')?.focus()
    else if (opener) opener.focus()
  }
  opener?.addEventListener('click', (ev) => { ev.preventDefault(); setMenu(true) })
  side?.querySelector('.side-close')?.addEventListener('click', (ev) => { ev.preventDefault(); setMenu(false) })
  document.querySelector('.scrim')?.addEventListener('click', (ev) => { ev.preventDefault(); setMenu(false) })
  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape' || !(root.classList.contains('menu-open') || location.hash === '#menu')) return
    setMenu(false)
    if (location.hash === '#menu') history.replaceState(null, '', location.pathname + location.search)
  })

  // The sections of an entry as tabs: one section is shown at a time, the address names it, and the arrow keys move between the tabs.
  // An address that points inside a hidden section (a rule, a search result) opens that section first.
  const bar = document.querySelector('.tabs[data-switch]')
  if (bar) {
    const links = [...bar.querySelectorAll('a')]
    const panels = links.map((a) => document.getElementById(a.hash.slice(1)))
    if (panels.every(Boolean)) {
      const list = bar.querySelector('ul')
      list.setAttribute('role', 'tablist')
      for (const li of bar.querySelectorAll('li')) li.setAttribute('role', 'presentation')
      links.forEach((a, i) => {
        a.setAttribute('role', 'tab')
        a.id = a.id || 'tab-' + panels[i].id
        panels[i].setAttribute('role', 'tabpanel')
        panels[i].setAttribute('aria-labelledby', a.id)
      })
      panels[0].parentElement.classList.add('switching')
      const show = (index) => {
        links.forEach((a, i) => {
          const on = i === index
          a.setAttribute('aria-selected', String(on))
          a.tabIndex = on ? 0 : -1
          panels[i].hidden = !on
        })
        links[index].scrollIntoView({ block: 'nearest', inline: 'nearest' })
      }
      const fromAddress = () => {
        const id = decodeURIComponent(location.hash.slice(1))
        const target = id ? document.getElementById(id) : null
        const index = target ? panels.findIndex((p) => p === target || p.contains(target)) : -1
        show(Math.max(index, 0))
        if (index >= 0) target.scrollIntoView()
      }
      links.forEach((a, i) => {
        a.addEventListener('click', (ev) => {
          ev.preventDefault()
          show(i)
          history.pushState(null, '', a.hash)
          // When the bar is stuck under the header, bring the top of the section into view.
          if (bar.getBoundingClientRect().top <= document.querySelector('.top').offsetHeight + 1) panels[i].scrollIntoView()
        })
        a.addEventListener('keydown', (ev) => {
          const step = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]
          const to = ev.key === 'Home' ? 0 : ev.key === 'End' ? links.length - 1 : step === undefined ? -1 : (i + step + links.length) % links.length
          if (to < 0) return
          ev.preventDefault()
          show(to)
          links[to].focus()
          history.replaceState(null, '', links[to].hash)
        })
      })
      addEventListener('hashchange', fromAddress)
      fromAddress()
    }
  }

  for (const pre of document.querySelectorAll('pre')) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy'
    button.textContent = 'Copier'
    button.addEventListener('click', async () => flash(button, (await copy(pre.innerText)) ? 'Copié' : 'Copie impossible', 'Copier'))
    pre.append(button)
  }
  // The link of a rule to itself, shown on hover.
  for (const rule of document.querySelectorAll('.rule[id]')) {
    const link = document.createElement('a')
    link.className = 'permalink'
    link.href = '#' + rule.id
    link.setAttribute('aria-label', 'Lien vers cette règle')
    link.addEventListener('click', async () => {
      if (await copy(link.href)) link.classList.add('copied')
      setTimeout(() => link.classList.remove('copied'), 1600)
    })
    rule.prepend(link)
  }
})()
