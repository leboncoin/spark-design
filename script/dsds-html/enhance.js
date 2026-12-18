// Small touches, none of them needed to read a page: the theme switch, the navigation drawer of a narrow window, the section on screen
// marked in the tabs and the list "Sur cette page", the current entry centred in the sidebar, a copy button on code blocks,
// and a copy of the link of a rule. It reads no index.
// Markup, written by build-dsds-html.ts: the app bar header.top, the link a.menu-link, the sidebar nav.side with a.current, its
// .drawer-close link and the a.scrim after it, the links of .tabs and .toc, every pre and every .rule[id]. The script adds
// button.copy, button.theme-toggle, a.permalink and the classes done, copied, scrolled and nav-open, which style.css styles
// (except theme-toggle). The theme pick is kept in localStorage under dsds-theme, which the page reads before it paints.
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
  // The theme switch. The theme follows the system until the reader picks one, and the pick is kept in this browser.
  const root = document.documentElement
  const top = document.querySelector('.top')
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches)
  if (top) {
    const toggle = document.createElement('button')
    toggle.type = 'button'
    toggle.className = 'icon-btn theme-toggle'
    toggle.innerHTML =
      '<svg class="theme-icon-light" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>' +
      '<svg class="theme-icon-dark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>'
    const label = () => toggle.setAttribute('aria-label', isDark() ? 'Passer au thème clair' : 'Passer au thème sombre')
    label()
    toggle.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark'
      root.dataset.theme = next
      try { localStorage.setItem('dsds-theme', next) } catch { /* private mode: the pick lasts for this page only */ }
      label()
    })
    top.append(toggle)
    // A divider under the app bar once the page scrolls beneath it.
    const onScroll = () => top.classList.toggle('scrolled', window.scrollY > 4)
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }
  // The navigation drawer of a narrow window. Without JavaScript the link to #menu opens it through :target.
  const menu = document.querySelector('.menu-link')
  const closeButton = document.querySelector('.drawer-close a')
  const setDrawer = (open) => {
    root.classList.toggle('nav-open', open)
    menu?.setAttribute('aria-expanded', String(open))
    if (open) (side?.querySelector('a.current') ?? side?.querySelector('a'))?.focus({ preventScroll: true })
    else menu?.focus({ preventScroll: true })
  }
  menu?.addEventListener('click', (ev) => { ev.preventDefault(); setDrawer(true) })
  for (const el of [closeButton, document.querySelector('.scrim')]) el?.addEventListener('click', (ev) => { ev.preventDefault(); setDrawer(false) })
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && root.classList.contains('nav-open')) setDrawer(false) })
  side?.addEventListener('click', (ev) => { if (ev.target.closest?.('a[href]:not(.drawer-close a)')) root.classList.remove('nav-open') })
  // The section that is on screen, marked in the tabs and in the list "Sur cette page".
  const links = [...document.querySelectorAll('.toc a[href^="#"], .tabs a[href^="#"]')]
  const targets = [...new Set(links.map((a) => a.getAttribute('href').slice(1)))].map((id) => document.getElementById(id)).filter(Boolean)
  if (targets.length > 0 && 'IntersectionObserver' in window) {
    const mark = (id) => { for (const a of links) { if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current') } }
    const seen = new Set()
    const observer = new IntersectionObserver((records) => {
      for (const r of records) { if (r.isIntersecting) seen.add(r.target.id); else seen.delete(r.target.id) }
      const first = targets.find((t) => seen.has(t.id))
      if (first) mark(first.id)
    }, { rootMargin: '-72px 0px -60% 0px' })
    for (const t of targets) observer.observe(t)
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
