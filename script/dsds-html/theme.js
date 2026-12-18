// Runs in the head, before the page paints. It marks the page as scripted (the drawer menu and the theme button need that) and
// applies the theme that the reader chose, so a dark page does not flash white. Without a choice, the system scheme applies.
(() => {
  const root = document.documentElement
  root.classList.add('js')
  try {
    const theme = localStorage.getItem('dsds-theme')
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme
  } catch {
    // Storage is blocked: the system scheme applies.
  }
})()
