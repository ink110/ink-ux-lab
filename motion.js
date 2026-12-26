// Move the selected background, leaving each label legible and stationary.
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const ease = 'cubic-bezier(.2,.78,.25,1)'
function animate(el, frames, duration = 260) {
  if (!el || reduce.matches || !el.animate) return
  for (const a of el.getAnimations()) if (a.id === 'ink-move') a.cancel()
  el.animate(frames, { duration, easing: ease, id: 'ink-move' })
}
const sets = [
  '.slide-tabs',
  '.seg',
  '.choice',
  '.kit-tabs',
  '.tracks',
  '.preview-switch',
  '.audiences',
]
function highlight(btn, old) {
  if (!btn || !old?.width || reduce.matches) return
  const box = btn.getBoundingClientRect()
  if (!box.width || Math.abs(box.x - old.x) < 1 || Math.abs(box.y - old.y) > 12) return
  btn.style.setProperty('--slide-x', old.x - box.x + (old.width - box.width) / 2 + 'px')
  btn.style.setProperty('--slide-scale', old.width / box.width)
  btn.classList.remove('moving')
  void btn.offsetWidth
  btn.classList.add('moving')
  btn.addEventListener('animationend', () => btn.classList.remove('moving'), { once: true })
}
export function revealPage(old) {
  highlight(document.querySelector('#nav [aria-current]'), old)
  const main = document.querySelector('main')
  animate(
    main.firstElementChild,
    [
      { opacity: 0.5, transform: 'translateY(7px)' },
      { opacity: 1, transform: 'none' },
    ],
    245,
  )
}
const enter = (el) =>
  animate(
    el,
    [
      { opacity: 0.25, transform: 'translateY(5px)' },
      { opacity: 1, transform: 'none' },
    ],
    230,
  )
window.addEventListener(
  'click',
  (e) => {
    if (reduce.matches) return
    const el = e.target.closest('button')
    if (!el || el.disabled) return
    const act = el.dataset.act
    const parent = act !== 'saved' && sets.find((s) => el.parentElement?.matches(s))
    const previous =
      parent && el.parentElement.querySelector('button[aria-pressed=true]')?.getBoundingClientRect()
    const box =
      act === 'compare' && document.querySelector('.primary-sample .shell')?.getBoundingClientRect()
    const before = act === 'preview' && document.querySelector('.preview-track i')?.style.width
    const selected = el.getAttribute('aria-pressed') === 'true'
    requestAnimationFrame(() => {
      if (parent && !selected)
        highlight(document.querySelector(parent + ' button[aria-pressed=true]'), previous)
      if (act === 'compare' && box) {
        const primary = document.querySelector('.primary-sample .shell')
        if (!primary) return
        const delta = box.left - primary.getBoundingClientRect().left
        if (Math.abs(delta) > 1)
          animate(
            primary,
            [{ transform: 'translateX(' + delta + 'px)' }, { transform: 'none' }],
            365,
          )
        const other = document.querySelector('.secondary-sample:not([hidden])')
        animate(
          other,
          [
            { opacity: 0, transform: 'translateX(13px)' },
            { opacity: 1, transform: 'none' },
          ],
          335,
        )
      }
      if (act === 'preview' && !selected) {
        const line = document.querySelector('.preview-track i')
        if (line) animate(line, [{ width: before }, { width: line.style.width }], 420)
        enter(document.querySelector('.preview-data output'))
      }
      if (act === 'option' || act === 'condition' || act === 'reset') {
        const sim = document.querySelector('#sim')
        if (sim?.querySelector('.rail-pass')) enter(sim.querySelector('.rail-main'))
        else enter(sim)
        if (act !== 'reset') enter(document.querySelector('#reason'))
        if (act !== 'option') enter(document.querySelector('.dual #peer'))
      }
      if (act === 'star')
        animate(document.querySelector('.fave[data-i="' + el.dataset.i + '"] svg'), [
          { transform: 'scale(.72)' },
          { transform: 'scale(1.2)', offset: 0.54 },
          { transform: 'none' },
        ])
      if (act === 'track' && !selected) enter(document.querySelector('.tree'))
      if (el.dataset.ticket && !selected) enter(document.querySelector('.paper-stack .route-line'))
      if (el.dataset.do === 'expand') enter(el.closest('.sample')?.querySelector('.rail-main'))
    })
  },
  true,
)

document.addEventListener('keydown', (e) => {
  const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
  if (!keys.includes(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return
  const el = e.target
  if (!el.matches('button') || !el.parentElement?.matches([...sets, '.scenarios'].join(','))) return
  const group = el.parentElement
  const buttons = [...group.querySelectorAll('button[aria-pressed]:not([data-act=saved])')]
  if (!buttons.includes(el)) return
  const i = buttons.indexOf(el)
  const target =
    e.key === 'Home'
      ? 0
      : e.key === 'End'
        ? buttons.length - 1
        : (i + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length
  e.preventDefault()
  buttons[target].focus({ preventScroll: true })
  buttons[target].click()
  if (group.matches('.slide-tabs'))
    document.querySelector('.slide-tabs [aria-pressed=true]')?.focus({ preventScroll: true })
})

let pending = false
function updateJumps() {
  pending = false
  const bar = document.querySelector('.work-jumps')
  if (!bar || !bar.offsetWidth) return
  const top = bar.getBoundingClientRect().bottom
  const result = document.querySelector('.result')
  const atOutput =
    document.querySelector('.result>.row')?.getBoundingClientRect().bottom <= window.innerHeight
  const active = atOutput ? 2 : result.getBoundingClientRect().top < top + 100 ? 1 : 0
  for (const btn of bar.children) {
    if (+btn.dataset.i === active) btn.setAttribute('aria-current', 'location')
    else btn.removeAttribute('aria-current')
  }
}
function onScroll() {
  if (!pending && innerWidth <= 865 && location.hash.startsWith('#work/')) {
    pending = true
    requestAnimationFrame(updateJumps)
  }
}
window.addEventListener('scroll', onScroll, { passive: true })
window.addEventListener('resize', onScroll)
window.addEventListener('input', (e) => {
  const label = e.target.closest('.writer')
  if (!label || reduce.matches) return
  const badge = document.querySelector('.result>.srow h3')
  animate(badge, [{ color: '#244ff1' }, { color: '#10172d' }], 460)
})
