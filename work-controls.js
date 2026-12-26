import { icon } from './art.js?v=4'
import { esc } from './sim-ui.js'

// Keep temporary choices separate from the draft until the user commits them.
export function panel(t, title, content, extra = '') {
  const el = document.createElement('dialog')
  el.id = 'work-dialog'
  el.className = extra
  el.setAttribute('aria-labelledby', 'work-dialog-title')
  el.innerHTML = `<header><h2 id="work-dialog-title">${esc(title)}</h2><button class="icon" data-dismiss aria-label="${t('关闭', 'Close')}">${icon('close', 18)}</button></header>${content}`
  document.body.append(el)
  const leave = () => el.close()
  el.addEventListener('click', (e) => {
    const box = el.getBoundingClientRect()
    if (
      e.target.closest('[data-dismiss]') ||
      (e.target === el &&
        (e.clientX < box.left ||
          e.clientX > box.right ||
          e.clientY < box.top ||
          e.clientY > box.bottom))
    )
      leave()
  })
  window.addEventListener('hashchange', leave)
  el.addEventListener(
    'close',
    () => {
      window.removeEventListener('hashchange', leave)
      el.remove()
    },
    { once: true },
  )
  el.showModal()
  return el
}
const pad = (n) => String(n).padStart(2, '0')
const stamp = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
export function isDate(s) {
  return /^[1-9]\d{3}-\d\d-\d\d$/.test(s) && stamp(new Date(s + 'T12:00:00')) === s
}
export function calendar(t, field, multi, caption, base) {
  const today = stamp(new Date())
  const values = new Set(field.value.split(/[\s,，]+/).filter(isDate))
  const current = [...values][0] || (isDate(base) ? base : today)
  let cursor = new Date(current + 'T12:00:00')
  const el = panel(
    t,
    caption,
    `<div class="cal-nav"><button data-shift="-1" aria-label="${t('上个月', 'Previous month')}">${icon('prev')}</button><strong aria-live="polite"></strong><button data-shift="1" aria-label="${t('下个月', 'Next month')}">${icon('next')}</button></div>
 <div class="cal-week">${t('一 二 三 四 五 六 日', 'Mo Tu We Th Fr Sa Su')
   .split(' ')
   .map((x) => '<span>' + x + '</span>')
   .join('')}</div><div class="cal-days"></div>
 <div class="cal-actions"><button data-clear>${t('清空', 'Clear')}</button><button data-now>${t('今天', 'Today')}</button>${multi ? '<button class="btn blue" data-apply></button>' : ''}</div>`,
    'calendar',
  )
  const days = el.querySelector('.cal-days')
  const commit = () => {
    el.close()
    field.value = [...values].sort().join(', ')
    field.dispatchEvent(new Event('input', { bubbles: true }))
  }
  function draw(focus) {
    const y = cursor.getFullYear(),
      m = cursor.getMonth()
    el.querySelector('strong').textContent = cursor.toLocaleDateString(t('zh-CN', 'en-US'), {
      month: 'long',
      year: 'numeric',
    })
    const offset = (new Date(y, m, 1).getDay() + 6) % 7
    days.innerHTML = Array.from({ length: 42 }, (_, i) => {
      const d = new Date(y, m, i - offset + 1),
        key = stamp(d)
      return `<button data-day="${key}" aria-label="${key}" tabindex="${key === stamp(cursor) ? 0 : -1}" aria-pressed="${values.has(key)}" class="${d.getMonth() === m ? '' : 'muted'}" ${isDate(key) ? '' : 'disabled'} ${key === today ? 'aria-current="date"' : ''}>${d.getDate()}</button>`
    }).join('')
    if (multi)
      el.querySelector('[data-apply]').textContent = t('确定', 'Apply') + ' · ' + values.size
    if (focus) days.querySelector('[tabindex="0"]').focus({ preventScroll: true })
  }
  function shift(by) {
    const d = new Date(cursor.getFullYear(), cursor.getMonth() + by, 1)
    if (!isDate(stamp(d))) return
    d.setDate(Math.min(cursor.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()))
    cursor = d
    draw(true)
  }
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b) return
    if (b.hasAttribute('data-apply')) return commit()
    if (b.hasAttribute('data-clear')) {
      values.clear()
      return multi ? draw(false) : commit()
    }
    if (b.dataset.shift) return shift(+b.dataset.shift)
    const key = b.hasAttribute('data-now') ? today : b.dataset.day
    if (!key) return
    cursor = new Date(key + 'T12:00:00')
    if (!multi) values.clear()
    values.has(key) ? values.delete(key) : values.add(key)
    multi ? draw(true) : commit()
  })
  days.onkeydown = (e) => {
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    if (delta) {
      e.preventDefault()
      const day = new Date(cursor)
      day.setDate(day.getDate() + delta)
      if (isDate(stamp(day))) cursor = day
      draw(true)
    } else if (e.key === 'PageUp' || e.key === 'PageDown') {
      e.preventDefault()
      shift(e.key === 'PageUp' ? -1 : 1)
    }
  }
  draw(true)
}
function hueFrom([r, g, b]) {
  const high = Math.max(r, g, b),
    low = Math.min(r, g, b),
    d = high - low
  const channel = !d ? 0 : high === r ? (g - b) / d : high === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [(channel * 60 + 360) % 360, high ? d / high : 0, high / 255]
}
function rgbFrom([h, s, v]) {
  return [5, 3, 1].map((n) => {
    const k = (n + h / 60) % 6
    return Math.round(255 * v * (1 - s * Math.max(0, Math.min(k, 4 - k, 1))))
  })
}
export function palette(t, title, field, initial, other, ratio, hex, parseColor) {
  let hsv = hueFrom(initial)
  const el = panel(
    t,
    title,
    `<div class="tone-plane" tabindex="0" aria-label="${t('方向键调整饱和度和明度', 'Arrow keys change saturation and brightness')}" role="group"><i></i></div>
 <input class="hue" type="range" min="0" max="359" aria-label="${t('色相', 'Hue')}">
 <div class="tone-hex"><i></i><input aria-label="HEX" maxlength="7" spellcheck="false" autocomplete="off"><output></output></div>
 <div class="tone-chips">${['111827', '475569', 'FFFFFF', '2153E7', '6B44C8', 'BF3263', 'C9461C', '0B7A65'].map((c) => `<button style="background:#${c}" data-color="#${c}" aria-label="#${c}"></button>`).join('')}</div>
 <div class="cal-actions"><button data-dismiss>${t('取消', 'Cancel')}</button><button class="btn blue" data-apply>${t('应用颜色', 'Apply color')}</button></div>`,
    'tone-dialog',
  )
  const plane = el.querySelector('.tone-plane'),
    slider = el.querySelector('.hue'),
    input = el.querySelector('.tone-hex input'),
    save = el.querySelector('[data-apply]')
  function draw(typing = false) {
    const [h, s, v] = hsv
    plane.style.setProperty('--hue', h)
    slider.value = Math.round(h)
    const color = rgbFrom(hsv),
      code = hex(color)
    Object.assign(plane.firstChild.style, {
      left: s * 100 + '%',
      top: (1 - v) * 100 + '%',
      background: code,
    })
    el.querySelector('.tone-hex i').style.background = code
    if (!typing) input.value = code
    save.disabled = !parseColor(input.value)
    input.setAttribute('aria-invalid', save.disabled)
    el.querySelector('output').textContent = save.disabled
      ? t('色值无效', 'Invalid HEX')
      : other
        ? (Math.floor(ratio(color, other) * 100) / 100).toFixed(2) + ':1'
        : ''
  }
  const clamp = (x) => Math.max(0, Math.min(x, 1))
  function move(e) {
    const box = plane.getBoundingClientRect()
    hsv[1] = clamp((e.clientX - box.left) / box.width)
    hsv[2] = 1 - clamp((e.clientY - box.top) / box.height)
    draw()
  }
  plane.onpointerdown = (e) => {
    plane.setPointerCapture(e.pointerId)
    move(e)
  }
  plane.onpointermove = (e) => {
    if (plane.hasPointerCapture(e.pointerId)) move(e)
  }
  plane.onkeydown = (e) => {
    const delta = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[
      e.key
    ]
    if (!delta) return
    e.preventDefault()
    delta.forEach((d, i) => (hsv[i + 1] = clamp(hsv[i + 1] + d * (e.shiftKey ? 0.1 : 0.01))))
    draw()
  }
  slider.oninput = () => {
    hsv[0] = +slider.value
    draw()
  }
  input.oninput = () => {
    const color = parseColor(input.value)
    if (color) hsv = hueFrom(color)
    draw(true)
  }
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) save.click()
  }
  for (const b of el.querySelectorAll('[data-color]'))
    b.onclick = () => {
      hsv = hueFrom(parseColor(b.dataset.color))
      draw()
    }
  save.onclick = () => {
    el.close()
    field.value = hex(parseColor(input.value))
    field.dispatchEvent(new Event('input', { bubbles: true }))
  }
  draw()
}
