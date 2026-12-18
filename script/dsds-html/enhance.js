// Small touches, none of them needed to read a page: the current entry centred in the sidebar, a copy button on code blocks,
// and a copy of the link of a rule.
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
  // On a narrow screen the menu is a drawer that the #menu link opens, and the page works without this script: the dark area
  // and the Escape key close it, and the page stays where the reader was.
  const closeMenu = () => {
    const y = window.scrollY
    location.hash = 'content'
    window.scrollTo({ top: y, behavior: 'instant' })
    document.getElementById('content')?.focus({ preventScroll: true })
  }
  document.querySelector('.scrim')?.addEventListener('click', (ev) => { ev.preventDefault(); closeMenu() })
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && location.hash === '#menu') closeMenu() })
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
