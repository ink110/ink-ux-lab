import { icon } from './art.js?v=4'

// One original, scalable ticket illustration for the landing page and both live previews.
function coast(id) {
  const repeat = (n, render) => Array.from({ length: n }, (_, i) => render(i)).join('')
  return `<svg class="coast" viewBox="0 0 600 164" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
 <linearGradient id="${id}-sky" x1=".1" x2=".88" y1="0" y2=".84"><stop stop-color="#132c9d"/><stop offset=".38" stop-color="#204df0"/><stop offset=".74" stop-color="#598bff"/><stop offset="1" stop-color="#f4cbcb"/></linearGradient>
 <linearGradient id="${id}-water" x1="0" x2=".9" y1=".1" y2="1"><stop stop-color="#92c3ff"/><stop offset="1" stop-color="#d6ceff"/></linearGradient>
 <linearGradient id="${id}-body" x2="0" y2="1"><stop stop-color="#fcffff"/><stop offset=".56" stop-color="#f2f8ff"/><stop offset=".63" stop-color="#cddffb"/><stop offset="1" stop-color="#839de5"/></linearGradient>
 </defs>
 <path fill="url(#${id}-sky)" d="M0 0h600v164H0z"/>
 <circle cx="460" cy="66" r="55" fill="#ffdeb0" opacity=".13"/><circle cx="460" cy="66" r="41" fill="#ffddb6" opacity=".23"/><circle cx="460" cy="66" r="34" fill="#fff0d3"/>
 <g fill="#deecff" opacity=".55"><path d="M295 48h114l-9-2-12-1-6-4-6 1-5-3-3-4-10-2-9 3-7 7-13 1-9 2zM474 60h100l-21-3-11-1-4-4-12-3-7 1-11 6-8-1zM247 68h71l-11-1-10-3-9-1-15 3z"/></g>
 <g stroke="#182e90" stroke-width="1.5" stroke-linecap="round"><path d="M391 27q6-1 9 4 2-6 8-7m-32 12q4 0 6 4 2-4 6-5m19 5q3 0 5 3 1-4 5-4"/></g>
 <path d="M165 108L270 79l24 1 22-13 32-7 19 10 35 7 23-2 15 5 19 3 22-11 21 3 23-14 51-10 24-14v78Z" fill="#9bb2ff"/>
 <path d="M241 108l17-6 43-6 55-12 51 1 10 5 29 3 41-11 40-9 24 1 31-14 18-2v51Z" fill="#648ef9"/>
 <path d="M0 96h600v68H0z" fill="url(#${id}-water)"/>
 ${repeat(25, (i) => `<path d="M${287 + ((i * 73) % 309)} ${98 + ((i * 7) % 34)}h${((i * 19) % 57) + 4}" stroke="#eff9ff" stroke-width="1.3" opacity=".65"/>`)}
 <path fill="#325cde" d="m600 45-44 22-15 15-47 16-17 5h123ZM120 67l74-17 21 5 18 18 42 4 33 16 75 8H0V64z"/>
 <path d="m0 74 51-4 54-21 56-5 70 42 49 17 82 13v48H0z" fill="#1337bd"/>
 <g fill="#214bc8">${repeat(30, (i) => `<path d="M${542 + 2 * i} ${83 - i * 0.62}v-${3 + (17 * ((i * 57) % 13)) / 13}h5v21h-5"/>`)}</g>
 <path d="M0 127h600v6H0z" fill="#142a83"/><path d="M0 125h600v2H0z" fill="#d9ebfb"/>
 <g stroke="#223fad" stroke-width="4">${repeat(17, (i) => `<path d="M${i * 40} 131l20 25 20-25"/>`)}</g>
 <g class="express">
 <path fill="url(#${id}-body)" d="M-60 87h428q23 0 40 9l24 12q28 7 30 11 2 4-10 4H-60Z"/>
 <path fill="#14285b" d="M364 90h17q18 1 37 13h-21q-12 0-17-4Z"/>
 <path d="M-60 109h400q24 0 42 4l33 6h-24l-42-4H-60" fill="#224eee"/>
 <path d="M-60 115h400l58 6h-458" fill="#5770d4"/>
 <path d="M-60 123h486" stroke="#172c71" stroke-width="3"/>
 ${repeat(
   4,
   (i) => `<g transform="translate(${320 - i * 142} 0)">
 <rect x="3" y="93" width="12" height="26" rx="2" stroke="#8ea2d1"/>
 <rect x="5" y="96" width="8" height="8" rx="1.8" fill="#243a6a"/>
 <path d="M-4 87v35" stroke="#63749f" stroke-width="2.5"/>
 <rect x="-34" y="95" width="10" height="10" rx="2" fill="#223666"/>
 ${repeat(5, (j) => `<rect x="${-49 - 17 * j}" y="96" width="13" height="8" rx="2" fill="#1f3467"/>`)}
 <rect x="-21" y="92" width="10" height="28" rx="1" stroke="#909fc6"/>
 <path d="M-34 123h50" stroke="#13235a" stroke-width="4"/></g>`,
 )}
 <g stroke="#e6efff" stroke-width="2"><path d="M230 86l15-10-16-6h15m-24 0h22"/></g>
 <path d="M426 112h11l7 2h-12z" fill="#ffc04c"/>
 </g>
 <g fill="#0f2576"><path d="M0 144l46-18 30 2 69 19 66-4 100 21H0zM600 93l-45 19-26 32-64 20h135z"/>
 ${repeat(15, (i) => `<path d="M${521 + 6 * i} ${163 - i * 4}l-12-1 6-11h-4l7-13h-3l7-${10 + ((i * 47) % 34)} 7 ${10 + ((i * 47) % 34)}h-3l7 13h-4l6 11h-12v22h-4z"/>`)}
 </g>
 </svg>`
}

export function pass(t, id) {
  return `<div class="rail-pass typecard">
  <div class="rail-scene">${coast(id)}<div class="rail-id"><b>G204</b><span>08:30　${t('出发', 'Departure')}</span></div></div>
  <div class="rail-main"><div class="route-line">${t('海岸北站 · 东广场候车大厅二层', 'Coast North · East Hall Level 2')} <b>${t('06 号检票口', 'Gate 06')}</b></div></div>
  <div class="rail-tail"><i aria-hidden="true"></i><span>${t('模拟车票', 'Demo ticket')}　 /　 INK RAIL</span></div>
 </div>`
}

export function ticketLab(el, context, option, t, draft) {
  const wrap = !!option
  if (draft.scale == null) draft.scale = context ? 150 : 100
  el.innerHTML = `<div class="type-tools">
 <button data-do="minus" aria-label="${t('缩小文字', 'Smaller type')}">A−</button>
 <input type="range" min="100" max="200" step="5" value="${draft.scale}" aria-label="${t('文字大小', 'Text size')}"/>
 <button data-do="plus" aria-label="${t('放大文字', 'Larger type')}">A+</button>
 <output></output></div>
 ${pass(t, el.id)}
 <div class="type-probe"><span role="status"></span>${wrap ? '' : `<button data-do="expand"></button>`}</div>
 <div class="rail-quiz"><strong>${t('你的检票口是？', 'Which gate?')}</strong><div>${['03', '06', '09'].map((n) => `<button data-do="${n}" aria-pressed="false">${n}</button>`).join('')}</div></div>
 <div class="rail-result" role="status"></div>`
  const find = (q) => el.querySelector(q)
  const ticket = find('.rail-pass'),
    line = find('.route-line'),
    gate = find('.route-line b'),
    meter = find('.type-probe span'),
    more = find('[data-do=expand]'),
    range = find('input'),
    result = find('.rail-result')
  let open = false,
    expansions = 0
  const update = () => {
    const size = draft.scale
    range.value = size
    range.setAttribute('aria-valuetext', size + '%')
    range.style.setProperty('--fill', size - 100 + '%')
    find('output').textContent = size + '%'
    find('[data-do=plus]').disabled = size >= 200
    find('[data-do=minus]').disabled = size <= 100
    line.style.fontSize = size * 0.16 + 'px'
    ticket.classList.toggle('flow', wrap || open)
    ticket.classList.remove('clipped')
    gate.removeAttribute('aria-hidden')
    const clipped = !wrap && !open && line.scrollWidth > line.clientWidth + 1
    if (clipped) {
      ticket.classList.add('clipped')
      gate.setAttribute('aria-hidden', 'true')
    }
    const rows = Math.round(line.clientHeight / parseFloat(getComputedStyle(line).lineHeight))
    const note = clipped
      ? t('文字超出，检票口被隐藏', 'Gate hidden by truncation')
      : t('完整显示 · ' + rows + ' 行', rows + (rows === 1 ? ' line' : ' lines') + ' · All visible')
    if (meter.textContent.trim() !== note) {
      meter.classList.toggle('cut', clipped)
      meter.innerHTML = icon(clipped ? 'eyeOff' : 'check', 15) + '<span>' + note + '</span>'
    }
    if (more) {
      more.textContent = open ? t('收起', 'Collapse') : t('展开全文', 'Show full text')
      more.setAttribute('aria-expanded', String(open))
      more.hidden = !open && !clipped
    }
  }
  const setSize = (size, notify = true) => {
    draft.scale = Math.min(200, Math.max(100, size))
    open = false
    expansions = 0
    result.replaceChildren()
    for (const x of el.querySelectorAll('.rail-quiz button'))
      x.setAttribute('aria-pressed', 'false')
    update()
    if (notify)
      el.dispatchEvent(new CustomEvent('railsize', { bubbles: true, detail: draft.scale }))
  }
  el.oninput = (e) => {
    if (e.target === range) setSize(+range.value)
  }
  el.onclick = (e) => {
    const button = e.target.closest('button[data-do]')
    if (!button) return
    const key = button.dataset.do
    if (key === 'plus' || key === 'minus') setSize(draft.scale + (key === 'plus' ? 25 : -25))
    else if (key === 'expand') {
      open = !open
      if (open) expansions++
      update()
    } else {
      const right = key === '06'
      for (const x of el.querySelectorAll('.rail-quiz button'))
        x.setAttribute('aria-pressed', String(x === button))
      result.className = 'rail-result ' + (right ? 'yes' : 'no')
      result.innerHTML =
        icon(right ? 'check' : 'reset', 17) +
        (right
          ? t(
              '正确，06 号口。' +
                (ticket.classList.contains('clipped')
                  ? '票面还没显示检票口，试试自动换行。'
                  : '本次展开了 ' + expansions + ' 次。'),
              'Correct, Gate 06. ' +
                (ticket.classList.contains('clipped')
                  ? 'The gate is still hidden. Try wrapping.'
                  : 'Extra taps to expand: ' + expansions + '.'),
            )
          : t(
              '再看一次票面。若信息不全，试试展开或换行。',
              'Check again. Expand the text or try wrapping.',
            ))
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        result.animate(
          [
            { opacity: 0, transform: 'translateY(5px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 240 },
        )
    }
  }
  update()
  const watcher = new ResizeObserver(update)
  watcher.observe(line.parentElement)
  return { stop: () => watcher.disconnect(), sync: (size) => setSize(size, false), refresh: update }
}
