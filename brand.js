// Each part comes from the same SVG as the static lockup.
const art = './assets/logo.svg?v=10'
export function brand(t) {
  return `<a href="#home" class="brand" aria-label="Ink UX Lab · ${t('返回首页', 'Home')}">
    <svg width="478" height="100" viewBox="0 0 478 100" aria-hidden="true">
      <g class="mascot">
        <use href="${art}#body"/>
        <g class="ink-look">
          <use href="${art}#eyes"/>
          <use class="ink-pupils" href="${art}#pupils"/>
        </g>
        <use class="ink-smile" href="${art}#smile"/>
      </g>
      <use href="${art}#lettering"/>
    </svg>
  </a>`
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// The reference gaze is 3.2 units right and 4.2 up in a 100-unit square.
// Limit both pupils to the same ellipse so neither can cross an eye's edge.
function look(bar, pointer) {
  const pupils = bar.querySelector('.ink-pupils')
  if (!pupils) return
  if (!pointer || reduced.matches || pointer.pointerType === 'touch') {
    pupils.style.removeProperty('transform')
    return
  }
  const rect = bar.querySelector('.brand svg').getBoundingClientRect()
  const x = pointer.clientX - rect.left - rect.height * 0.52
  const y = pointer.clientY - rect.top - rect.height * 0.47
  const distance = Math.max(16, Math.hypot(x, y))
  pupils.style.transform = `translate(${(5 * x) / distance - 3.2}px, ${(6 * y) / distance + 4.2}px)`
}

const header = document.querySelector('#top')
const bars = [header, document.querySelector('footer')]
for (const bar of bars) {
  bar.addEventListener('pointermove', (event) => look(bar, event))
  bar.addEventListener('pointerleave', () => look(bar))
}

// Home navigation replaces the header. Play on the new mark without delaying the link.
function jump() {
  const mark = header.querySelector('.mascot')
  if (reduced.matches || !mark?.animate || mark.classList.contains('responding')) return
  mark.classList.add('responding')
  const hop = mark.animate(
    [
      { transform: 'none', offset: 0 },
      { transform: 'scale(1.1, .84)', offset: 0.14 },
      { transform: 'translateY(-23px) scale(.96, 1.04)', offset: 0.38 },
      { transform: 'scale(1.08, .9)', offset: 0.63 },
      { transform: 'translateY(-6px) scale(.99, 1.01)', offset: 0.79 },
      { transform: 'scale(1.02, .98)', offset: 0.92 },
      { transform: 'none', offset: 1 },
    ].map((frame) => ({ ...frame, easing: 'ease-in-out' })),
    { duration: 560, id: 'ink-hop' },
  )
  hop.onfinish = hop.oncancel = () => mark.classList.remove('responding')
}

export function greet(event, link) {
  if (reduced.matches || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
  if (link.hash === location.hash) return jump()
  window.addEventListener(
    'hashchange',
    () => {
      // The pointer may stay still while the previous header is replaced.
      if (event.detail && header.matches(':hover')) look(header, event)
      jump()
    },
    { once: true },
  )
}

reduced.addEventListener('change', () => {
  for (const bar of bars) {
    look(bar)
    bar.querySelector('.mascot')?.getAnimations().forEach((hop) => hop.cancel())
  }
})
