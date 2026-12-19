(() => {
  const flash = (button, text, back) => {
    button.textContent = text
    button.classList.add('done')
    setTimeout(() => { button.textContent = back; button.classList.remove('done') }, 1600)
  }
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true } catch { return false }
  }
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
    const onScroll = () => top.classList.toggle('scrolled', window.scrollY > 4)
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }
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
