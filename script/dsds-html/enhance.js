// Small touches, none of them needed to read a page: the current entry centred in the sidebar, a copy button on code blocks,
// and a copy of the link of a rule. It reads no index.
// Markup: the sidebar .side with the link of the current page as a.current, every pre (it gets a button.copy), and every .rule[id]
// (it gets a.permalink first). build-dsds-html.ts writes that markup, and style.css styles .copy, .done, .permalink and .copied.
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
})()
