const icons = {
  eyeOff:
    'M3 3l18 18M10 5a10 10 0 0 1 12 7 15 15 0 0 1-3 4M6 6a16 16 0 0 0-4 6q5 10 15 6m-8-9a4 4 0 0 0 6 6',
  compare: 'M3 4h18v16H3zM12 4v16',
  prev: 'M15 6l-6 6 6 6',
  next: 'M9 6l6 6-6 6',
  tune: 'M3 6h5m4 0h9M3 18h9m4 0h5M8 3v6m8 6v6M3 12h18',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  read: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  cursor: 'M4 3l16 8-7 2-2 7zM14 14l6 6',
  target: 'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4',
  enter: 'M20 5v10H4m5-5-5 5 5 5',
  up: 'M6 14l6-6 6 6',
  down: 'M6 10l6 6 6-6',
  bag: 'M3 7h18v13H3zM9 7V4h6v3m-12 5q9 3 18 0m-9 0v3',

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
colors.push(
  ...[
    0, 3, 2, 5, 1, 4, 2, 0, 1, 3, 5, 4, 0, 2, 3, 1, 4, 5, 0, 1, 2, 3, 5, 0, 2, 0, 1, 2, 3, 5, 1, 0,
    2, 1, 0, 1, 3, 2,
  ].map((n) => colors[n]),
)
export function poster(i) {
  const [bg, c, m] = colors[i]
  const panel = (x, y, w, h, a = 0, content = '', col = white) =>
    `<g transform="translate(${x} ${y}) rotate(${a} ${w / 2} ${h / 2})">${rect(1, 6, w, h, c, 9, 'opacity=".12"')}${rect(0, 0, w, h, col, 9)}${content}</g>`
  const check = (x, y, n = 1) =>
    `<g transform="translate(${x} ${y}) scale(${n})">${rect(0, 0, 18, 18, c, 4)}${line('M4 9l3 3 7-7', white, 2.5, 'stroke-linecap="round" stroke-linejoin="round"')}</g>`
  const cursor = (x, y) =>
    `<g transform="translate(${x} ${y}) rotate(-10)"><path d="M0 0 29 21l-14 1-8 12Z" stroke="white" stroke-width="3" fill="#151933" stroke-linejoin="round"/></g>`
  const label = (s, x, y, size, fill) =>
    '<text font-family="Arial,sans-serif" font-weight="700" x="' +
    x +
    '" y="' +
    y +
    '" font-size="' +
    size +
    '" fill="' +
    fill +
    '">' +
    s +
    '</text>'
  const bars = (n) => seq(n, (k) => rect(12, 14 + 24 * k, 65 - k * 11, 12, k ? m : c))
  const lens = (x, y, r) =>
    line('M' + x + ' ' + y + 'l' + (r + 15) + ' ' + (r + 15), c, 11) +
    dot(x, y, r, c) +
    dot(x, y, r - 7, white)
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
    // Parts counter, delegated approvals, missing values, access, quotas, exports
    () =>
      panel(
        103,
        42,
        164,
        100,
        -6,
        rect(13, 13, 137, 19, bg) + seq(3, (j) => rect(14, 42 + 17 * j, 65, 8, m)),
      ) +
      lens(232, 94, 33) +
      line('M211 94h42M232 73v42', c, 5),
    () =>
      line('M113 122H190V62H270', m, 9) +
      panel(88, 95, 53, 53, -9, check(11, 11, 1.7)) +
      panel(164, 64, 53, 53, 6, dot(26, 26, 15, m)) +
      panel(242, 34, 53, 53, 8, check(11, 11, 1.7)),
    () =>
      panel(
        104,
        36,
        174,
        112,
        -4,
        seq(4, (j) => line(`M16 ${22 + 22 * j}h142`, bg, 2)) +
          line('M15 79 48 32M120 50l35-28', c, 5) +
          line('M48 32 86 78 120 50', m, 4, 'stroke-dasharray="6 5"') +
          dot(86, 78, 8, c) +
          dot(86, 78, 4, white),
      ),
    () =>
      panel(
        108,
        39,
        142,
        106,
        -9,
        dot(43, 40, 18, m) +
          rect(14, 62, 58, 27, m, 14) +
          rect(79, 22, 45, 8, bg) +
          rect(79, 40, 30, 8, bg),
      ) +
      line('M222 92V75a21 21 0 0 1 42 0v17', c, 10) +
      panel(209, 86, 68, 56, 0, dot(34, 23, 8, white) + rect(31, 23, 6, 17, white), c),
    () =>
      panel(
        111,
        37,
        157,
        110,
        -4,
        seq(
          3,
          (j) => rect(14, 14 + j * 31, 70, 22, bg) + rect(91, 14 + j * 31, 51, 22, j === 1 ? c : m),
        ),
      ) + cursor(230, 88),
    () =>
      panel(
        128,
        33,
        114,
        118,
        9,
        seq(4, (j) => rect(14, 18 + j * 20, 85, 10, bg)),
      ) +
      panel(103, 94, 153, 37, -4, rect(12, 13, 127, 11, bg) + rect(12, 13, 77, 11, c)) +
      dot(247, 66, 23, c) +
      line('M247 52v26m-10-10 10 10 10-10', white, 4),
    // Wayfinding, search, type, notifications, content, and an empty collection
    () =>
      panel(
        101,
        40,
        177,
        105,
        -6,
        line('M48 0 65 105M135 0 108 105M0 62 177 40', m, 12) +
          line('M25 37 60 34 70 78 140 69', c, 4, 'stroke-dasharray="6 4"'),
      ) +
      `<path d="M224 103Q171 41 222 33Q273 34 224 103" fill="${c}"/>` +
      dot(223, 56, 10, white),
    () =>
      panel(
        108,
        68,
        163,
        79,
        6,
        seq(3, (j) => rect(14, 15 + 18 * j, 99 - j * 14, 9, m)),
      ) +
      panel(88, 41, 180, 41, -3, rect(16, 15, 99, 10, m)) +
      lens(239, 68, 29),
    () =>
      panel(
        105,
        39,
        169,
        108,
        -6,
        label('Aa', 18, 73, 62, c) +
          rect(115, 18, 35, 7, m) +
          rect(115, 35, 23, 7, m) +
          rect(18, 87, 133, 6, bg),
      ) +
      dot(260, 111, 23, c) +
      line('M249 111h22m-11-11v22', white, 4),
    () =>
      seq(3, (j) =>
        panel(
          117 - j * 10,
          43 + 30 * j,
          147,
          41,
          6 - j * 3,
          dot(21, 21, 10, m) + rect(40, 16, 81, 9, bg),
        ),
      ) +
      dot(263, 50, 23, c) +
      label('6', 256, 59, 25, white),
    () =>
      panel(
        115,
        31,
        151,
        124,
        5,
        seq(
          3,
          (j) =>
            rect(13, 13 + 35 * j, 39, 29, j == 1 ? c : m) +
            rect(62, 16 + 35 * j, 72, 8, j == 1 ? c : m) +
            rect(62, 28 + 35 * j, 52, 7, bg),
        ),
      ) + cursor(214, 98),
    () =>
      panel(129, 28, 107, 119, -8, line('M38 28h31v50L54 65 38 78Z', m, 6)) +
      dot(244, 110, 28, c) +
      line('M230 110h28m-14-14v28', white, 5),
    // Stays, input, network, sale, benefits, appointments
    () =>
      panel(
        100,
        47,
        176,
        92,
        -6,
        line('M118 4v84', m, 3, 'stroke-dasharray="5 5"') +
          label('¥', 22, 67, 58, c) +
          rect(129, 22, 34, 10, m) +
          rect(129, 41, 29, 10, m),
      ) + check(216, 93, 2.3),
    () =>
      panel(
        105,
        36,
        170,
        113,
        -5,
        seq(12, (j) =>
          rect(12 + (j % 4) * 38, 13 + Math.floor(j / 4) * 31, 31, 24, j === 6 ? c : bg),
        ) + label('A', 97, 62, 16, white),
      ) + cursor(213, 93),
    () =>
      panel(
        107,
        35,
        155,
        110,
        6,
        line('M30 44Q77 4 125 44M45 60Q77 34 110 60M60 76Q77 62 95 76', c, 8) + dot(77, 90, 6, c),
      ) +
      dot(245, 102, 24, m) +
      line('M235 92l20 20m0-20-20 20', white, 5),
    () =>
      panel(
        135,
        29,
        108,
        127,
        -8,
        rect(16, 15, 77, 14, bg) +
          dot(54, 72, 38, m) +
          dot(54, 72, 30, white) +
          line('M54 48v24l16 12', c, 6),
      ) + dot(249, 51, 15, c),
    () =>
      panel(115, 42, 155, 93, 12, '', m) +
      panel(
        105,
        49,
        157,
        94,
        -9,
        label('✦', 13, 55, 43, c) + rect(75, 26, 65, 8, m) + rect(15, 69, 119, 9, bg),
      ) +
      dot(253, 110, 24, c) +
      label('¥', 246, 119, 23, white),
    () =>
      panel(
        104,
        43,
        166,
        100,
        -5,
        seq(
          3,
          (j) =>
            dot(25, 21 + j * 29, 10, j ? m : c) + rect(47, 16 + j * 29, 83 - j * 10, 9, j ? bg : m),
        ),
      ) +
      dot(250, 65, 25, c) +
      label('★', 239, 73, 22, white),
    // Workshops
    () =>
      panel(102, 43, 90, 102, -9, bars(3)) +
      panel(189, 43, 90, 102, 10, bars(2)) +
      lens(193, 111, 19),
    () =>
      panel(
        113,
        32,
        151,
        120,
        -4,
        seq(3, (j) => rect(14 + j * 16, 14 + j * 34, 123 - j * 32, 25, [c, m, bg][j])),
      ),
    () =>
      panel(
        112,
        41,
        153,
        102,
        5,
        seq(6, (j) => dot(35 + (j % 3) * 42, 30 + Math.floor(j / 3) * 40, 15, m)),
      ) + lens(214, 95, 29),
    () =>
      panel(
        113,
        41,
        160,
        101,
        -9,
        rect(14, 15, 64, 71, m) +
          dot(46, 47, 21, c) +
          label('Aa', 87, 58, 29, c) +
          rect(88, 70, 54, 7, bg),
      ) + cursor(175, 108),
    () =>
      panel(
        112,
        35,
        155,
        112,
        -6,
        rect(17, 15, 120, 10, m) +
          seq(4, (j) => rect(19 + j * 32, 90 - 14 * j, 23, 12 + 14 * j, c)),
      ) + line('M137 108 235 64 213 60M235 64l-8 23', black, 3),
    () =>
      panel(
        115,
        37,
        154,
        113,
        5,
        rect(0, 0, 154, 25, c) +
          seq(12, (j) => rect(14 + (j % 4) * 33, 37 + Math.floor(j / 4) * 23, 24, 16, m)),
      ) + check(217, 95, 2.3),
    () =>
      panel(110, 94, 49, 49, 0, '', m) +
      panel(166, 65, 49, 78, 0, '', white) +
      panel(222, 41, 49, 102, 0, '', c) +
      line('M117 80 199 34 177 33M199 34l-6 21', c, 5),

    () =>
      panel(102, 39, 139, 92, -8, bars(3)) +
      panel(195, 62, 81, 75, 9, label('?', 25, 56, 52, white), c) +
      line('M211 132l-7 13 25-10', c, 6),
    () =>
      panel(
        104,
        36,
        158,
        113,
        -5,
        seq(3, (k) => rect(16, 17 + 30 * k, 116 - 30 * k, 19, [c, m, bg][k])),
      ) + line('M252 124V58l-16 18m16-18 16 18', black, 6),
    () =>
      panel(
        107,
        33,
        165,
        116,
        5,
        seq(4, (k) => line(`M${28 + k * 37} 10v96`, bg, 3)) +
          seq(3, (k) => rect(13 + k * 30, 15 + k * 31, 68 + 10 * k, 18, k === 1 ? m : c)),
      ) + cursor(223, 102),
    () =>
      panel(101, 40, 129, 73, -8, bars(2)) +
      panel(
        157,
        83,
        118,
        62,
        6,
        seq(3, (k) => dot(30 + k * 29, 31, 7, white)),
        c,
      ) +
      check(112, 99, 2.3),
    () =>
      seq(3, (k) =>
        panel(
          104 + k * 14,
          34 + k * 39,
          139,
          31,
          -5,
          dot(17, 15, 8, k === 1 ? m : c) + rect(36, 10, 88 - k * 9, 11, bg),
        ),
      ) + lens(245, 92, 24),
    () =>
      dot(187, 98, 56, white) +
      dot(187, 98, 44, m) +
      dot(187, 98, 36, white) +
      rect(170, 25, 34, 12, c) +
      line('M187 36v10M187 68v30l22 14', c, 7) +
      check(221, 105, 2.2),
    () =>
      panel(
        110,
        35,
        161,
        114,
        -5,
        rect(80, 0, 81, 114, black, 8) + label('A', 17, 84, 71, c) + label('a', 100, 83, 66, white),
      ),
    () =>
      panel(
        93,
        56,
        191,
        77,
        0,
        label('Aa', 22, 57, 52, c) + rect(94, 25, 72, 10, m) + rect(94, 43, 46, 10, bg),
      ) + line('M109 31v14m0-7h156m0-7v14M109 143v14m0-7h156m0-7v14', c, 3),
    () =>
      seq(4, (j) =>
        panel(
          125 + (j % 2) * 68,
          29 + Math.floor(j / 2) * 68,
          57,
          57,
          j === 1 ? 13 : 0,
          j === 1 ? cross(29, 29, white) : rect(11, 12, 34, 32, m),
          j === 1 ? c : white,
        ),
      ) + cursor(221, 84),
    () =>
      panel(
        119,
        33,
        147,
        119,
        6,
        seq(
          3,
          (k) => check(14, 17 + 31 * k, 1.15) + rect(50, 20 + k * 31, 77 - 15 * k, 12, k ? m : c),
        ),
      ),
    () =>
      panel(
        103,
        40,
        174,
        108,
        -4,
        rect(13, 15, 63, 80, bg) +
          rect(95, 15, 66, 80, m) +
          dot(46, 55, 20, c) +
          dot(127, 55, 20, white),
      ) +
      line('M189 23V159', black, 3) +
      dot(189, 92, 13, black) +
      line('M181 92h16', white, 3),
    () =>
      panel(
        111,
        36,
        157,
        110,
        -6,
        seq(
          3,
          (k) =>
            dot(22, 24 + 31 * k, 10, m) +
            seq(3, (j) =>
              (k + j) % 3
                ? check(50 + 34 * j, 16 + 30 * k, 1)
                : rect(50 + 34 * j, 16 + 30 * k, 18, 18, bg),
            ),
        ),
      ),
    () =>
      line('M114 117l66-61 84 66', c, 6, 'stroke-dasharray="8 6"') +
      seq(3, (k) =>
        panel(
          93 + 74 * k,
          k === 1 ? 34 : 91,
          48,
          48,
          k * 6 - 6,
          dot(24, 24, 12, k === 1 ? white : c),
          k === 1 ? c : white,
        ),
      ) +
      cursor(200, 70),
  ]
  return `<svg viewBox="0 0 380 184" aria-hidden="true" class="art"><defs><pattern id="dot${i}" width="14" height="14" patternUnits="userSpaceOnUse">${dot(2, 2, 1, c)}</pattern></defs>${rect(0, 0, 380, 184, 'url(#dot' + i + ')', 0, 'opacity=".16"')}
 ${cross(68, 127, c)}${cross(301, 61, c)}<g class="mini">${ill[i]()}</g></svg>`
}
