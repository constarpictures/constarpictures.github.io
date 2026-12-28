// Retain the current section when switching between matching static pages.
const other = document.querySelector('[data-translate]')
const destination = other.pathname
function retainSection() {
  const id = location.hash.slice(1)
  other.href = destination + (document.getElementById(id) ? location.hash : '')
}
retainSection()
addEventListener('hashchange',retainSection)

