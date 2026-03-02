const $ = (sel, el = document) => el.querySelector(sel)
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)]

const navToggle = $('#navToggle')
const navMenu = $('#navMenu')
const progress = $('#progress')
const year = $('#year')

year.textContent = new Date().getFullYear()

// Menu mobile
navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('is-open')
  navToggle.setAttribute('aria-expanded', String(isOpen))
})

$$('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('is-open')
    navToggle.setAttribute('aria-expanded', 'false')
  })
})

// Barra de progresso no topo
const updateProgress = () => {
  const h = document.documentElement
  const scrolled = h.scrollTop
  const height = h.scrollHeight - h.clientHeight
  const pct = height > 0 ? (scrolled / height) * 100 : 0
  progress.style.width = `${pct}%`
}
document.addEventListener('scroll', updateProgress, { passive: true })
updateProgress()

// Reveal on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible')
  })
}, { threshold: 0.15 })

$$('.reveal').forEach(el => observer.observe(el))