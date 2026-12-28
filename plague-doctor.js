// Without dialog support, each poster still links directly to its original.
(() => {
  const viewer = document.querySelector('#poster-viewer')
  if (!viewer?.showModal) return
  const posters = [...document.querySelectorAll('.novel-art a')]
  const image = viewer.querySelector('img')
  const caption = viewer.querySelector('p')
  const original = viewer.querySelector('a')
  let current = 0
  function display(index) {
    current = (index + posters.length) % posters.length
    const link = posters[current]
    image.src = original.href = link.href
    image.alt = link.querySelector('img').alt
    caption.textContent = link.querySelector('figcaption').textContent
  }
  posters.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      display(index)
      viewer.showModal()
    })
  })
  viewer.querySelector('[data-close]').onclick = () => viewer.close()
  viewer.querySelector('[data-prev]').onclick = () => display(current - 1)
  viewer.querySelector('[data-next]').onclick = () => display(current + 1)
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') display(current - 1)
    if (event.key === 'ArrowRight') display(current + 1)
  })
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close()
  })
})()
