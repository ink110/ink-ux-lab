import { icon } from './art.js?v=4'
import { esc } from './sim-ui.js'

// One menu, rendered outside scrolling panels and anchored to the current trigger.
export function picker(label, options, selected, attrs = '') {
  const rows = options.map((item, i) => (Array.isArray(item) ? item : [i, item]))
  const active = rows.find(([v]) => String(v) === String(selected)) || rows[0]
  return `<button type="button" class="ink-pick" ${attrs} role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-label="${esc(label)}" data-choices="${esc(JSON.stringify(rows))}" value="${active[0]}"><span>${esc(active[1])}</span>${icon('down', 16)}</button>`
}
let anchor,
  cursor,
  timer,
  typed = ''
const list = document.createElement('div')
list.id = 'ink-options'
list.setAttribute('role', 'listbox')
function close() {
  if (!anchor) return
  anchor.setAttribute('aria-expanded', 'false')
  anchor.removeAttribute('aria-controls')
  anchor.removeAttribute('aria-activedescendant')
  anchor = null
  list.remove()
  typed = ''
}
function position() {
  if (!anchor) return
  if (!anchor.isConnected) return close()
  const box = anchor.getBoundingClientRect()
  if (box.bottom < 0 || box.top > innerHeight) return close()
  const width = Math.min(innerWidth - 24, Math.max(box.width, anchor.id === 'category' ? 200 : 224))
  list.style.width = width + 'px'
  const gap =
    box.top > 140
      ? Math.max(
          16,
          document.querySelector('.work-jumps')?.getBoundingClientRect().bottom || 0,
          document.querySelector('#top')?.getBoundingClientRect().bottom || 0,
        )
      : 16
  const above = box.top - gap - 6,
    below = innerHeight - box.bottom - 16,
    up = below < Math.min(344, list.scrollHeight + 4) && above > below
  const left = Math.max(
    12,
    Math.min(innerWidth - 12 - width, anchor.id === 'category' ? box.right - width : box.left),
  )
  Object.assign(list.style, {
    width: width + 'px',
    left: left + 'px',
    maxHeight: Math.min(344, up ? above : below) + 'px',
    top: up ? 'auto' : box.bottom + 6 + 'px',
    bottom: up ? innerHeight - box.top + 6 + 'px' : 'auto',
    transformOrigin: up ? 'bottom' : 'top',
  })
}
function mark(i, scroll = true) {
  const option = list.children[i]
  if (!option || option.getAttribute('aria-disabled') === 'true') return
  list.children[cursor]?.classList.remove('over')
  cursor = i
  option.classList.add('over')
  anchor.setAttribute('aria-activedescendant', option.id)
  if (scroll) {
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop - 6
    if (option.offsetTop + option.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = option.offsetTop + option.offsetHeight - list.clientHeight + 6
  }
}
function open(button) {
  close()
  anchor = button
  button.focus({ preventScroll: true })
  button.setAttribute('aria-expanded', 'true')
  button.setAttribute('aria-controls', list.id)
  list.setAttribute('aria-label', button.getAttribute('aria-label'))
  list.classList.toggle('desk-options', !!button.closest('.workshop'))
  const options = JSON.parse(button.dataset.choices)
  list.innerHTML = options
    .map(
      ([v, name, disabled, count], i) =>
        `<div id="ink-o-${i}" role="option" aria-selected="${String(v) === button.value}" aria-disabled="${!!disabled}" data-value="${v}"><span>${esc(name)}</span>${count == null ? '' : `<small>${count}</small>`}${icon('check', 16)}</div>`,
    )
    .join('')
  document.body.append(list)
  position()
  mark(options.findIndex(([v]) => String(v) === button.value))
}
function choose(opt) {
  if (!opt || opt.getAttribute('aria-disabled') === 'true') return
  const el = anchor,
    v = opt.dataset.value
  close()
  el.focus({ preventScroll: true })
  if (el.value === v) return
  el.value = v
  el.firstElementChild.textContent = opt.firstElementChild.textContent
  el.dispatchEvent(new Event('input', { bubbles: true }))
  if (el.isConnected) el.dispatchEvent(new Event('change', { bubbles: true }))
}
list.onpointerdown = (e) => {
  if (e.pointerType === 'mouse') e.preventDefault()
}
list.onclick = (e) => choose(e.target.closest('[role=option]'))
list.onpointermove = (e) => {
  const opt = e.target.closest('[role=option]')
  if (opt && e.pointerType === 'mouse' && (e.movementX || e.movementY))
    mark([...list.children].indexOf(opt), false)
}
document.addEventListener('click', (e) => {
  const button = e.target.closest('button.ink-pick')
  if (button) anchor === button ? close() : open(button)
})
document.addEventListener(
  'pointerdown',
  (e) => {
    if (anchor && !anchor.contains(e.target) && !list.contains(e.target)) close()
  },
  true,
)
document.addEventListener('focusin', (e) => {
  if (anchor && e.target !== anchor) close()
})
window.addEventListener(
  'keydown',
  (e) => {
    if (e.isComposing) return
    const button = e.target.closest('button.ink-pick')
    if (!button) return
    if (e.key === 'Tab' || e.ctrlKey || e.metaKey) {
      close()
      return
    }
    const arrow = ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)
    const confirm = ['Enter', ' '].includes(e.key)
    if (!anchor && !(arrow || confirm)) return
    e.stopImmediatePropagation()
    e.preventDefault()
    if (e.key === 'Escape') return close()
    if (!anchor) {
      open(button)
      if (!['Home', 'End'].includes(e.key)) return
    }
    if (confirm) return choose(list.children[cursor])
    const options = [...list.children]
    if (arrow) {
      const dir = ['ArrowDown', 'Home'].includes(e.key) ? 1 : -1
      let i = e.key === 'Home' ? -1 : e.key === 'End' ? options.length : cursor
      do {
        i = (i + dir + options.length) % options.length
      } while (options[i].getAttribute('aria-disabled') === 'true')
      mark(i)
    } else if (e.key.length === 1) {
      typed += e.key.toLowerCase()
      clearTimeout(timer)
      timer = setTimeout(() => (typed = ''), 650)
      mark(options.findIndex((x) => x.textContent.toLowerCase().includes(typed)))
    }
  },
  true,
)
window.addEventListener('resize', position)
window.addEventListener(
  'scroll',
  (e) => {
    if (e.target !== list) position()
  },
  true,
)
window.addEventListener('hashchange', close)
