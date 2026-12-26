import { palette } from './work-controls.js?v=7'
import { esc } from './sim-ui.js'
import { compare } from './comparison.js?v=7'
const parseColor = (raw) => {
  let value = raw.trim().replace(/^#/, '')
  if (!/^([a-f0-9]{3}|[a-f0-9]{6})$/i.test(value)) return null
  if (value.length === 3)
    value = value
      .split('')
      .map((x) => x + x)
      .join('')
  return value.match(/../g).map((x) => parseInt(x, 16))
}
const hex = (rgb) =>
  '#' +
  rgb
    .map((x) => x.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()
function luminance(rgb) {
  return rgb.reduce((sum, b, i) => {
    const x = b / 255
    return (
      sum + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
    )
  }, 0)
}
export function ratio(a, b) {
  const x = luminance(a),
    y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
function suggest(a, b, target) {
  for (let i = 1; i <= 255; i++)
    for (const end of [0, 255]) {
      const mix = a.map((x) => Math.round(x + ((end - x) * i) / 255))
      if (ratio(mix, b) >= target) return hex(mix)
    }
  return null
}
const contrast = {
  init: (t, s) => ({
    fg: s ? '#637499' : '#000000',
    bg: '#FFFFFF',
    sample: s ? t('订单已提交', 'Order submitted') : '',
    goal: s ? 2 : 0,
  }),
  view: ({ t, d, field: f, hint, grid, callout, button, stat, download, $ }) => {
    const fg = parseColor(d.fg),
      bg = parseColor(d.bg)
    const names = t(
      ['普通文字 · AA', '大字 · AA', '普通文字 · AAA', '大字 · AAA'],
      ['Normal · AA', 'Large · AA', 'Normal · AAA', 'Large · AAA'],
    )
    const target = [4.5, 3, 7, 4.5]
    const swatch = (k, label, rgb) =>
      `<div class="swatch">${f(k, label)}<button class="ink-swatch" type="button" data-hex="${k}" aria-haspopup="dialog" aria-label="${label} · ${t('取色', 'Choose')}"></button></div>`
    const edit =
      grid(swatch('fg', t('文字色', 'Text'), fg), swatch('bg', t('背景色', 'Background'), bg)) +
      button('swap', t('交换前景与背景', 'Swap colors')) +
      f('sample', t('预览文字', 'Sample text')) +
      f('goal', t('校验目标', 'Target'), names) +
      hint(
        t(
          '仅支持不透明的三位或六位 HEX 色值。大字定义见三步练习。',
          'Opaque 3- or 6-digit hex colors. See the guide for large text.',
        ),
      )
    const after = () => {
      for (const k of ['fg', 'bg']) {
        const input = $(`[data-hex="${k}"]`)
        const rgb = parseColor(d[k])
        input.style.setProperty('--shade', rgb ? hex(rgb) : 'transparent')
        input.onclick = () =>
          palette(
            t,
            input.getAttribute('aria-label'),
            $(`[data-k="${k}"]`),
            rgb || [0, 0, 0],
            k === 'fg' ? bg : fg,
            ratio,
            hex,
            parseColor,
          )
      }
    }
    const actions = {
      swap: () => {
        ;[d.fg, d.bg] = [d.bg, d.fg]
      },
    }
    if (!fg || !bg)
      return {
        edit,
        after,
        actions,
        html: callout(
          t('请填入三位或六位 HEX 色值。', 'Supply a three- or six-digit hex color.'),
          true,
        ),
        invalid: true,
      }
    const r = ratio(fg, bg),
      ok = r >= target[d.goal],
      fix = !ok && suggest(fg, bg, target[d.goal])
    const fmt = (x) => (Math.floor(x * 100) / 100).toFixed(2) + ':1'
    const verdict = (x) => (x ? t('通过', 'Pass') : t('未达标', 'Fail'))
    const rows = [
      t(['文字', '最小比值', '结果'], ['Text', 'Minimum', 'Result']),
      ...names.map((s, i) => [s, target[i] + ':1', verdict(r >= target[i])]),
    ]
    const css = `color: ${hex(fg)};\nbackground-color: ${hex(bg)};`
    const summary =
      hex(fg) + ' / ' + hex(bg) + ' · ' + fmt(r) + ' · ' + names[d.goal] + ' · ' + verdict(ok)
    const note = fix
      ? t('可试文字色 ', 'Alternative ') + fix + ' · ' + fmt(ratio(parseColor(fix), bg))
      : ''
    const html =
      stat([fmt(r), t('对比度', 'Contrast')], [verdict(ok), names[d.goal]]) +
      `<div class="specimen" style="background:${hex(bg)};color:${hex(fg)};font-size:${d.goal % 2 ? 24 : 16}px">${esc(d.sample || 'Aa 123')}</div>` +
      (fix
        ? button(
            'apply',
            `<i style="background:${fix}"></i>${t('采用', 'Apply')} ${fix} · ${fmt(ratio(parseColor(fix), bg))}`,
            'sbtn candidate',
          )
        : !ok
          ? callout(
              t(
                '仅调文字色无法达标，请同时调整背景色。',
                'Change the background too. No foreground reaches this target.',
              ),
              true,
            )
          : '') +
      rows
        .slice(1)
        .map(
          (row, i) =>
            `<div class="test-row"><b>${row[0]}</b><span>${row[1]}</span><span class="verdict ${r >= target[i] ? 'ok' : 'fail'}">${row[2]}</span></div>`,
        )
        .join('') +
      hint(
        t(
          '按原始精度判断，展示值向下截至两位小数。CSS 导出当前色值。',
          'Tested at full precision, displayed to two truncated decimals. CSS uses current colors.',
        ),
      ) +
      '<a class="textbtn" target="_blank" rel="noopener" href="https://www.w3.org/TR/WCAG22/#contrast-minimum">WCAG 2.2 ↗</a>'
    actions.apply = () => {
      d.fg = fix
    }
    return {
      edit,
      html,
      summary,
      rows,
      note,
      actions,
      after,
      extra: () =>
        download(
          'ink-contrast.css',
          '.ink-text {\n  ' + css.replace('\n', '\n  ') + '\n}\n',
          'text/css',
        ),
    }
  },
}
const fit = {
  init: (t, s) => ({
    strings: s
      ? '确认订单\nConfirm order\nBestellung bestätigen\nKonfirmasi pesanan\nยืนยันคำสั่งซื้อ'
      : '',
    w: '160',
    pad: '16',
    size: '16',
    weight: 0,
  }),
  view: ({ t, d, number, field: f, grid, stat, button, callout, hint }) => {
    const edit =
      f('strings', t('候选文案 · 每行一条', 'Labels · one per line'), 'area', 6) +
      grid(
        f('w', t('按钮总宽 px', 'Width px'), 'number'),
        f('pad', t('单侧内边距 px', 'Padding per side'), 'number'),
        f('size', t('字号 px', 'Font px'), 'number'),
        f('weight', t('字重', 'Weight'), ['400', '700']),
      )
    const strings = d.strings.split(/\r?\n/).filter((x) => x.trim())
    if (
      !number(d.w, 20, 1800) ||
      !number(d.pad, 0, 500) ||
      !number(d.size, 8, 96) ||
      +d.w <= d.pad * 2 ||
      !strings.length ||
      strings.length > 300
    )
      return {
        edit,
        invalid: true,
        html: callout(
          t(
            '请填 1–300 条文案，字号 8–96，总宽 20–1800 且大于两侧内边距之和。',
            'Enter 1–300 strings, size 8–96, width 20–1800 exceeding the combined padding.',
          ),
          true,
        ),
      }
    const weight = +d.weight ? 700 : 400,
      font = weight + ' ' + d.size + 'px ' + getComputedStyle(document.body).fontFamily
    const context = document.createElement('canvas').getContext('2d')
    context.font = font
    const widths = strings.map((s) => Math.ceil(context.measureText(s).width + 2 * d.pad))
    const max = Math.max(...widths),
      over = widths.filter((w) => w > d.w).length
    const rows = [
      t(['文案', '所需总宽 px', '还缺 px'], ['String', 'Required px', 'Shortfall px']),
      ...strings.map((s, i) => [s, widths[i], Math.max(0, widths[i] - d.w)]),
    ]
    const summary =
      t('总宽 ', 'Width ') +
      d.w +
      ' px · ' +
      d.size +
      ' px / ' +
      weight +
      ' · ' +
      t('单侧内边距 ', 'Padding ') +
      d.pad +
      ' px · ' +
      t('建议总宽 ', 'Required ') +
      max +
      ' px'
    const note = t(
      '按本机系统字体估算单行宽度。预览可左右滚动，导出包含全部文案。',
      'Single-line estimate with system fonts. Scroll previews horizontally. Export includes every string.',
    )
    const html =
      stat(
        [over + '/' + strings.length, t('预计截断', 'Truncated')],
        [max + ' px', t('最长所需', 'Required')],
      ) +
      (over && max <= 1800 ? button('widen', t('采用最长所需宽度', 'Apply required width')) : '') +
      rows
        .slice(1, 13)
        .map(
          ([s, w, n]) =>
            `<div><div class="size-demo"><div style="width:${d.w}px;padding:10px ${d.pad}px;font-weight:${weight};font-size:${d.size}px" dir="auto">${esc(s)}</div></div><div class="srow"><small>${w} px</small><span class="${n ? 'shortfall' : ''}">${n ? t('差 ', 'Short by ') + n + ' px' : t('放得下', 'Fits')}</span></div></div>`,
        )
        .join('') +
      hint((strings.length > 12 ? t('仅预览前 12 条。', 'First 12 shown. ') : '') + note)
    return { edit, html, summary, note, rows, actions: { widen: () => (d.w = max) } }
  },
}
export const visual = { contrast, fit, compare }
