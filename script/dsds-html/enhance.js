// Small touches, none of them needed to read a page: the current entry centred in the sidebar, a copy button on code blocks,
// a copy of the link of a rule, the theme button, the navigation drawer on small screens and the current section in the table of contents.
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
  // The theme button: the page follows the system until the reader picks a theme, and then the choice is kept in this browser.
  const root = document.documentElement
  const toggle = document.getElementById('theme-toggle')
  if (toggle) {
    toggle.hidden = false
    toggle.addEventListener('click', () => {
      const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
      root.dataset.theme = dark ? 'light' : 'dark'
      try { localStorage.setItem('dsds-theme', root.dataset.theme) } catch { /* the choice lasts for this page only */ }
    })
  }
  // The navigation on small screens is a drawer. The « Menu » link still jumps to the list when this script does not run.
  const menu = document.querySelector('.menu-link')
  if (menu && side) {
    const scrim = document.createElement('div')
    scrim.className = 'scrim'
    document.body.append(scrim)
    const small = matchMedia('(max-width: 900px)')
    menu.setAttribute('role', 'button')
    menu.setAttribute('aria-controls', 'menu')
    menu.setAttribute('aria-expanded', 'false')
    const set = (open) => {
      if (open) root.dataset.menu = 'open'
      else delete root.dataset.menu
      menu.setAttribute('aria-expanded', String(open))
      // The drawer covers the page, so the page behind it leaves the tab order while the drawer is open.
      for (const part of document.querySelectorAll('main, .toc')) part.inert = open
    }
    menu.addEventListener('click', (ev) => {
      ev.preventDefault()
      set(true)
      side.querySelector('a')?.focus()
    })
    scrim.addEventListener('click', () => set(false))
    side.addEventListener('click', (ev) => { if (ev.target.closest?.('a')) set(false) })
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && root.dataset.menu) { set(false); menu.focus() }
    })
    small.addEventListener('change', () => set(false))
  }
  // The table of contents shows the section that the reader is in.
  const links = [...document.querySelectorAll('.toc a[href^="#"]')]
  const marks = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean)
  if (marks.length > 0) {
    let queued = false
    const mark = () => {
      queued = false
      const first = marks.findLast((m) => m.getBoundingClientRect().top <= 120) ?? marks[0]
      for (const a of links) a.classList.toggle('active', a.hash === '#' + first.id)
    }
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark) } }, { passive: true })
    mark()
  }
})()
