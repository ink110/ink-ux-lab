const icons = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  out: 'M5 19 19 5M6 5h13v13',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  search: 'M18 11a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5 5 5',
  book: 'M6 3h12v18l-6-4-6 4z',
  close: 'M6 6l12 12M6 18 18 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  map: 'M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M2 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M16 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M10.5 8l-4 7m7-7 4 7M8 18h8',
  check: 'm4 12 5 5L20 6',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  reset: 'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  trash: 'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
  time: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6v6l4 2',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2Q4 12 12 22Q20 12 12 2Z',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  link: 'M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2',
  star: 'm12 2 3 6.4 7 .9-5.2 5 1.3 7-6.1-3.4-6.1 3.4 1.3-7L2 9.3l7-.9Z',
  bolt: 'M14 2 4 14h7l-1 8 10-12h-7z',
  list: 'M10 6h11m-11 6h11m-11 6h11M3 5l1.5 2L7 4m-4 7 1.5 2L7 10m-4 7 1.5 2L7 16',
}
export function icon(key, size = 18, fill = 'none') {
  if (key === 'github')
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7a11.6 11.6 0 0 0-3.7 22.6c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.3 1.8 1.3 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.2.7-1.5-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.3-3.2-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.6.3 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.5-2.8 5.5-5.4 5.8.5.4.8 1.1.8 2.2v3.1c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7Z"/></svg>`
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`
}

const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
const rect = (x, y, w, h, fill, r = 4, attrs = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" ${attrs}/>`
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line = (d, c = '#c8d2ed', w = 1, attrs = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${attrs}/>`
const b = '#2751ff',
  black = '#17203b',
  gray = '#dde4f6',
  lite = '#f1f5ff',
  white = '#fff'
const cross = (x, y, c = '#90a7f5') => line(`M${x - 5} ${y}h10m-5-5v10`, c, 1.25)

export function stack(en) {
  const iso = 'matrix(.945 -.415 .83 .49 67 170)'
  const slab = (col, edge, outline) =>
    `${seq(7, (i) => rect(0, 7 - i, 352, 222, edge, 18))}${rect(0, 0, 352, 222, col, 18, `stroke="${outline}" stroke-width="1.6"`)}`
  const grid =
    seq(14, (i) => line(`M${20 + i * 24} 8v206`, '#99baff', 0.65)) +
    seq(9, (i) => line(`M8 ${14 + i * 24}h336`, '#99baff', 0.65))
  const chart = `${rect(83, 58, 150, 99, '#f7f9ff', 7)} ${seq(4, (i) => line(`M96 ${79 + i * 20}h125`, gray, 0.8))}
 ${[23, 43, 30, 51, 65, 44, 72].map((h, i) => rect(99 + i * 17, 144 - h, 10, h, i == 6 ? b : '#809dff', 2, 'class="bar" style="--n:' + i + '"')).join('')}`
  const ring = `<g transform="translate(288 107)" fill="none" stroke-width="15"><circle r="32" stroke="#e4eaff"/><circle r="32" stroke="#95acff" stroke-dasharray="139 220" transform="rotate(-90)"/><circle r="32" stroke="${b}" stroke-dasharray="89 220" transform="rotate(-90)"/></g>`
  return `<svg viewBox="0 0 630 430" aria-hidden="true" class="stack" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="glass" x2="1" y2="1"><stop stop-color="#e0eaff"/><stop offset=".65" stop-color="#97b8ff"/><stop offset="1" stop-color="#bdd3ff"/></linearGradient>
 <linearGradient id="cobalt" x1=".1" y1="0" x2=".8" y2="1"><stop stop-color="#637eff"/><stop offset="1" stop-color="#123bf4"/></linearGradient>
 <linearGradient id="paper" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#fafcff"/></linearGradient>
 <filter id="blur" x="-40%" y="-60%" width="190%" height="240%"><feGaussianBlur stdDeviation="19"/></filter>
 </defs>
 <g opacity=".7">${cross(28, 99)}${cross(598, 309)}${cross(163, 353)}${cross(537, 53)}
 ${line('M23 188 449 1M200 421 624 234M21 282 268 428M362 3 612 151', '#93adfa', 0.9, 'stroke-dasharray="4 5"')}</g>
 <g class="plane bottom" transform="translate(0 119)"><g transform="${iso}">
 ${rect(-2, 30, 360, 213, '#849ffc', 25, 'filter="url(#blur)" opacity=".64"')}
 ${slab('url(#cobalt)', '#153ce1', '#567bff')}
 <g opacity=".62">${grid}</g>
 ${line('M15 122H92V191H227V170H322M196 18V62H306V149H210V110H156V164H46V76H14', '#b7d0ff', 2)}
 ${dot(92, 191, 6, white)}${dot(227, 170, 6, white)}${dot(306, 149, 6, white)}
 </g></g>
 <g class="plane middle" transform="translate(0 59)"><g transform="${iso}">
 ${rect(0, 12, 353, 216, '#0326b6', 25, 'filter="url(#blur)" opacity=".45"')}
 ${slab('url(#glass)', '#7096ff', '#eef7ff')}
 ${seq(3, (i) => rect(16 + i * 109, 20, 98, 107, '#dbe7ff', 8))}
 ${seq(3, (i) => rect(16 + i * 109, 138, 98, 65, '#cbdcff', 8, 'stroke="#f6faff" stroke-width="1.4"'))}
 ${line('M27 171H310', '#4271ff', 2, 'stroke-dasharray="6 4"')}
 ${seq(3, (i) => rect(48 + i * 109, 154, 34, 34, '#4876fc', 8) + dot(65 + i * 109, 171, 6, white))}
 </g></g>
 <g class="joints">${seq(2, (i) => line(`M${78 + 493 * i} 165v122`, '#3862fb', 1.2, 'stroke-dasharray="3 5"'))}</g>
 <g class="plane top-plane"><g transform="${iso}">
 ${rect(-1, 15, 355, 212, '#3659de', 25, 'filter="url(#blur)" opacity=".45"')}
 ${slab('url(#paper)', '#b4c8ff', '#fff')}
 ${rect(9, 9, 59, 204, '#eef3ff', 10)}
 ${[b, '#90abff', '#c4d3ff'].map((c, i) => dot(24 + i * 13, 23, 4, c)).join('')}
 ${rect(15, 44, 47, 20, b, 5)}${rect(21, 51, 7, 7, white, 2)}${rect(32, 52, 23, 5, white, 2)}
 ${seq(4, (i) => rect(20, 78 + i * 24, 8, 8, '#a2b5eb', 2) + rect(33, 79 + i * 24, 22 - (i % 2) * 5, 6, '#c5d2f6', 3))}
 ${dot(26, 193, 7, '#9fb6ff')}${rect(38, 190, 17, 6, '#c3d2f8')}
 ${rect(84, 23, 76, 11, black)}${rect(84, 41, 111, 5, gray)}${rect(282, 22, 52, 21, b, 5)}
 ${line('M292 32h9m-4.5-4.5v9M307 32h17', white, 2.4)}
 ${chart}${ring}
 ${seq(2, (i) => rect(85, 171 + i * 20, 11, 11, i ? gray : b, 3) + rect(103, 173 + i * 20, 80 - i * 24, 7, '#b6c7f3') + rect(208, 173 + i * 20, 44, 7, gray) + rect(284, 170 + i * 20, 46, 12, i ? '#e6edff' : '#a3baff', 6))}
 </g></g>
 <g class="guides">${[
   [454, 77, 529, 34],
   [498, 226, 563, 179],
   [349, 356, 438, 380],
 ]
   .map(
     ([x, y, l, k], i) => `
 ${line(`M${x} ${y}L${l} ${k}h61`, '#6a8aff', 1.25)}${dot(x, y, 5, '#fff')}${dot(x, y, 3, b)}
 <text x="${l + 6}" y="${k - 7}" fill="#3659cb" font-family="monospace" font-size="12.5">0${i + 1} ${(en ? ['View', 'Flow', 'Rule'] : ['界面', '交互', '规则'])[i]}</text>`,
   )
   .join('')}</g>
 </svg>`
}

export const colors = [
  ['#e1eaff', '#325cf6', '#aec5ff'],
  ['#ffeadb', '#fb6726', '#ffbe91'],
  ['#d5f6ee', '#009d86', '#85dfcb'],
  ['#eee6ff', '#8851f6', '#d2b8ff'],
  ['#fff2c7', '#eda410', '#ffda71'],
  ['#ffe3eb', '#f13f72', '#ffb0c7'],
]
export function poster(i) {
  const [bg, c, m] = colors[i]
  const panel = (x, y, w, h, a = 0, content = '', col = white) =>
    `<g transform="translate(${x} ${y}) rotate(${a} ${w / 2} ${h / 2})">${rect(1, 6, w, h, c, 9, 'opacity=".12"')}${rect(0, 0, w, h, col, 9)}${content}</g>`
  const check = (x, y, n = 1) =>
    `<g transform="translate(${x} ${y}) scale(${n})">${rect(0, 0, 18, 18, c, 4)}${line('M4 9l3 3 7-7', white, 2.5, 'stroke-linecap="round" stroke-linejoin="round"')}</g>`
  const cursor = (x, y) =>
    `<g transform="translate(${x} ${y}) rotate(-10)"><path d="M0 0 29 21l-14 1-8 12Z" stroke="white" stroke-width="3" fill="#151933" stroke-linejoin="round"/></g>`
  const ill = [
    () =>
      panel(135, 36, 153, 101, 9, '', m) +
      panel(
        107,
        43,
        154,
        105,
        -7,
        rect(12, 11, 130, 15, bg) +
          seq(
            3,
            (k) =>
              check(13, 34 + k * 23, 0.78) +
              rect(37, 37 + k * 23, 52, 7, k == 2 ? m : c) +
              rect(104, 37 + k * 23, 32, 7, m),
          ),
      ) +
      cursor(150, 100),
    () =>
      panel(96, 49, 108, 96, -13, '', m) +
      panel(177, 40, 105, 99, 12, '', c) +
      panel(
        131,
        32,
        121,
        123,
        -3,
        seq(3, (k) => rect(15 + k * 31, 14, 26, 4, k < 2 ? c : bg)) +
          rect(15, 29, 46, 7, c) +
          rect(15, 44, 91, 17, bg) +
          rect(15, 67, 91, 17, bg) +
          rect(65, 95, 41, 15, c),
      ) +
      `<g transform="translate(254 79)">${dot(0, 0, 22, white)}${line('M-10 0H9M1-8l8 8-8 8', c, 3)}</g>`,
    () =>
      panel(
        85,
        41,
        174,
        108,
        -7,
        rect(11, 12, 150, 14, bg) +
          rect(11, 35, 40, 62, m) +
          seq(3, (k) => rect(60, 36 + 22 * k, 93, 12, bg)),
      ) +
      panel(
        199,
        36,
        91,
        115,
        8,
        rect(12, 12, 42, 7, c) +
          seq(3, (k) => rect(12, 32 + k * 17, k == 1 ? 39 : 64, 7, bg)) +
          rect(44, 89, 34, 14, c),
      ) +
      panel(138, 72, 82, 61, -4, dot(40, 21, 11, white) + rect(23, 40, 35, 6, white), c),
    () =>
      panel(
        107,
        32,
        165,
        118,
        -6,
        seq(
          3,
          (k) =>
            line(`M20 ${28 + k * 31}H145`, m, 6, 'stroke-linecap="round"') +
            dot([48, 118, 79][k], 28 + k * 31, 11, c) +
            dot([48, 118, 79][k], 28 + k * 31, 4, white),
        ),
      ) + cursor(227, 96),
    () =>
      panel(117, 40, 111, 101, -12, '', m) +
      panel(
        148,
        32,
        108,
        122,
        8,
        seq(5, (k) => rect(13, 16 + 19 * k, 80, 11, bg)),
      ) +
      dot(159, 113, 30, c) +
      line('M159 129V99m-12 12 12-12 12 12', white, 5),
    () =>
      panel(
        114,
        37,
        155,
        110,
        5,
        dot(77, 38, 21, c) +
          line('M77 26v14m0 4v5', white, 4) +
          rect(21, 76, 50, 19, bg) +
          rect(78, 76, 56, 19, c),
      ) + cursor(225, 123),
  ]
  return `<svg viewBox="0 0 380 184" aria-hidden="true" class="art"><defs><pattern id="dot${i}" width="14" height="14" patternUnits="userSpaceOnUse">${dot(2, 2, 1, c)}</pattern></defs>${rect(0, 0, 380, 184, 'url(#dot' + i + ')', 0, 'opacity=".16"')}
 ${cross(68, 127, c)}${cross(301, 61, c)}<g class="mini">${ill[i]()}</g></svg>`
}
