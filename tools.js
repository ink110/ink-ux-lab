import { toolHeader, setupDesk, outputFeedback } from './work-ui.js?v=7'
import { calendar } from './work-controls.js?v=7'
import { picker } from './picker.js?v=7'
import { progressFile, restoreKit } from './progress-file.js?v=7'
import { icon } from './art.js?v=4'
import { esc } from './sim-ui.js'
import { labs } from './content.js?v=5'
import { planning } from './planning.js?v=7'
import { delivery } from './delivery.js?v=7'
import { visual } from './visual.js?v=7'

const registry = { ...planning, ...delivery, ...visual }
const drafts = new Map()
const num = (i) => String(i + 1).padStart(2, '0')
const csvCell = (v) => {
  const raw = String(v)
  const safe =
    typeof v === 'string' && /^[\s\u0000-\u001f]*[=+@\-＝＋＠－]/.test(raw) ? "'" + raw : raw
  return '"' + safe.replaceAll('"', '""') + '"'
}
function download(name, data, type) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([data], { type }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 15000)
}
function markdownTable(rows) {
  if (!rows?.length) return ''
  const lines = rows.map(
    (r) =>
      '| ' +
      r.map((x) => esc(x).replaceAll('|', '\\|').replaceAll('\n', '<br>')).join(' | ') +
      ' |',
  )
  lines.splice(1, 0, '|' + rows[0].map(() => '---').join('|') + '|')
  return lines.join('\n')
}
export function openKit(main, w, index, guide, translate, copy, toast) {
  const t = (a, b) => (b === undefined ? translate(a) : translate(false, true) ? b : a)
  const id = w[0],
    title = t(w[1], w[2]),
    kit = registry[id]
  const key = id + t('.zh', '.en')
  if (!drafts.has(key)) drafts.set(key, { demo: true, sample: kit.init(t, true) })
  const pair = drafts.get(key)
  const current = () => (pair.demo ? pair.sample : pair.personal)
  let d = current(),
    result,
    output,
    disposed = false,
    timer
  const $ = (selector) => main.querySelector(selector)
  const value = (k) => (k.includes('.') ? d.rows[k.split('.')[0]][k.split('.')[1]] : d[k])
  const set = (k, v) => {
    if (k.includes('.')) d.rows[k.split('.')[0]][k.split('.')[1]] = v
    else d[k] = v
  }
  const button = (action, label, cl = 'sbtn', attrs = '') =>
    `<button type="button" class="${cl}" data-kit="${action}" ${attrs}>${label}</button>`
  function field(k, label, kind = '', options) {
    const v = value(k) ?? '',
      a = `data-k="${k}" autocomplete="off"`
    if (kind === 'check')
      return `<label class="tick"><input type="checkbox" ${a} ${v ? 'checked' : ''}>${label}</label>`
    if (kind === 'date' || (k === 'off' && id === 'schedule')) {
      const multiple = k === 'off'
      return `<div class="date-field"><label for="date-${k}">${label}</label><div><input id="date-${k}" ${a} value="${esc(v)}" placeholder="${multiple ? t('选择一个或多个日期', 'Choose one or more dates') : 'YYYY-MM-DD'}" ${multiple ? 'maxlength="2000"' : 'readonly aria-haspopup="dialog"'}><button type="button" data-date="${k}" aria-label="${t('选择日期', 'Pick date')} · ${label}" aria-haspopup="dialog"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4m8-4v4M3 10h18m-13 5h2m4 0h2"/></svg></button></div></div>`
    }
    let input
    if (Array.isArray(kind)) input = picker(label, kind, v, a)
    else if (kind === 'area')
      input = `<textarea ${a} rows="${options || 3}" maxlength="${options > 5 ? 60000 : 2000}">${esc(v)}</textarea>`
    else
      input = `<input ${a} type="${kind === 'range' ? kind : 'text'}" value="${esc(v)}" ${kind === 'number' ? 'inputmode="decimal" maxlength="10"' : 'maxlength="240"'} ${options || ''}>`
    return `<label>${label}${input}</label>`
  }
  const grid = (...fields) => `<div class="kit-grid">${fields.join('')}</div>`
  const hint = (msg) => `<div class="hint">${msg}</div>`
  const block = (label, msg) => `<section><h4>${esc(label)}</h4><p>${esc(msg)}</p></section>`
  const stat = (...items) =>
    `<div class="metrics">${items.map(([v, k]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('')}</div>`
  const callout = (msg, warn = false) =>
    `<div class="kit-alert ${warn ? 'problem' : ''}">${esc(msg)}</div>`
  const bar = (label, n, p, extra = '', tone = '') =>
    `<div class="kit-bar ${tone}"><div><b>${esc(label)}</b><span>${esc(n)}</span></div><div><i style="width:${Math.min(100, Math.max(0, p || 0))}%"></i></div>${extra ? hint(esc(extra)) : ''}</div>`
  function list(label, render, max = 40) {
    return (
      d.rows
        .map(
          (r, i) =>
            `<div class="kit-card"><div class="srow"><small>${label} · ${num(i)}</small>${button('drop:' + i, icon('trash', 15), 'icon', `aria-label="${t('移除', 'Remove')} ${num(i)}"`)}</div>${render((n, ...params) => field(i + '.' + n, ...params), i, r)}</div>`,
        )
        .join('') +
      (d.rows.length < max
        ? button('add', icon('plus', 15) + t('添加', 'Add ') + label, 'sbtn add-row')
        : '') +
      (pair.removed ? button('undo', t('撤销移除', 'Undo removal'), 'textbtn') : '')
    )
  }
  const number = (v, min = 0, max = 1e8) =>
    /^\d+(\.\d+)?$/.test(String(v).trim()) && +v >= min && +v <= max
  const tools = {
    field,
    button,
    block,
    stat,
    callout,
    grid,
    list,
    number,
    hint,
    bar,
    t,
    toast,
    $,
    download,
    rerender: () => {
      if (!disposed) paint(true)
    },
    alive: (x) => !disposed && d === x,
  }
  const example = () => (pair.demo ? t('虚构示例', 'Fictional example') : t('个人草稿', 'My draft'))
  const lab = labs.find((l) => l.id === guide.lab)
  main.innerHTML = `<section class="page wrap workshop kit" data-tool="${id}">${toolHeader(id, t, w, guide, lab)}
 <div class="workgrid"><div class="work-jumps" role="group" aria-label="${t('工作区导航', 'Workshop navigation')}"><button data-act="jump-work" data-i="0" aria-current="location">${icon('list', 16)}${t('编辑', 'Edit')}</button><button data-act="jump-work" data-i="1">${icon('read', 16)}${t('预览', 'Preview')}</button><button data-act="jump-work" data-i="2">${icon('download', 16)}${t('导出', 'Export')}</button></div><div class="panel writer" tabindex="-1"><div class="srow"><h3>${t('工作台', 'Workspace')}</h3>${button('switch', '', 'textbtn')}</div><div class="srow"><div class="hint" id="mode"></div>${button('preview', t('预览 ↓', 'Preview ↓'), 'textbtn jump')}</div><div class="inputs"></div></div>
 <div class="panel result" tabindex="-1"><div class="srow"><h3>${t('实时结果', 'Live output')}</h3><small>INK / ${num(index)}</small>${button('top', t('编辑 ↑', 'Edit ↑'), 'textbtn jump')}</div><div id="live"></div>
 <div class="row deliver">${button('copy', icon('copy', 15) + t('复制', 'Copy'), 'btn') + button('md', icon('download', 15) + 'Markdown', 'btn' + (guide.format === 'MD' ? ' blue' : '')) + (guide.format === 'MD' ? '' : button('extra', icon('download', 15) + guide.format, 'btn blue'))}</div>
 ${hint(t('方法参考', 'Reading') + ' · ' + t(w[7], w[8]))}</div></div>
 <p class="hint">${t('所有材料仅在本标签页内处理，刷新前请导出。示例和个人草稿分别保留。', 'Inputs stay in this tab until reload. Export first. Examples and personal drafts are separate.')}</p></section>`
  function paint(full = false) {
    result = kit.view({ ...tools, d })
    if (full) {
      $('.inputs').innerHTML = result.edit
      $('#mode').textContent = example() + t(' · 刷新前请保存', ' · Save before reload')
      $('[data-kit=switch]').innerHTML =
        (pair.demo
          ? pair.personal
            ? t('回到草稿', 'Resume draft')
            : t('从空白开始', 'Start blank')
          : t('查看示例', 'View example')) + icon('arrow', 15)
    }
    outputFeedback($('#live'), result.html)
    if (!result.html)
      $('#live').textContent = t('添加一项后查看结果', 'Add a row to see the results.')
    $('.result').classList.toggle('invalid', !!result.invalid)
    if (id === 'compare') $('[data-k=split]')?.style.setProperty('--split', d.split + '%')
    result.after?.()
    const rows = result.rows || []
    output = [
      '# ' + title + (pair.demo ? ' · ' + example() : ''),
      result.summary,
      markdownTable(rows),
      result.note,
    ]
      .filter(Boolean)
      .join('\n\n')
    $('.deliver')
      .querySelectorAll('button')
      .forEach(
        (el) =>
          (el.disabled =
            !!result.invalid || (el.dataset.kit === 'extra' && !result.extra && !rows.length)),
      )
  }
  main.oninput = (e) => {
    const node = e.target,
      k = node.dataset.k
    if (!k) return
    if (id === 'states' && k.startsWith('case')) d['ok' + k.slice(4)] = false
    if (id === 'states' && k === 'task')
      Object.keys(d)
        .filter((x) => x.startsWith('ok'))
        .forEach((x) => (d[x] = false))
    if (id === 'states' && node.type !== 'checkbox')
      main.querySelectorAll('[data-k^="ok"]').forEach((x) => (x.checked = d[x.dataset.k]))
    set(k, node.type === 'checkbox' ? node.checked : node.value)
    const focus = node.matches('.ink-pick') || node.type === 'checkbox'
    paint(focus)
    if (focus) $(`[data-k="${k}"]`)?.focus({ preventScroll: true })
  }
  main.onkeydown = (e) => {
    if (
      e.target.matches('.date-field input[readonly]') &&
      ['Enter', ' ', 'ArrowDown'].includes(e.key)
    ) {
      e.preventDefault()
      e.target.click()
    }
  }
  main.onclick = (e) => {
    const date = e.target.closest('.date-field')
    if (date && e.target.closest('button,input[readonly]')) {
      const input = date.querySelector('input')
      calendar(
        t,
        input,
        input.dataset.k === 'off',
        date.querySelector('label').textContent,
        d.start,
      )
      return
    }
    const btn = e.target.closest('[data-kit]')
    if (!btn || btn.disabled) return
    const [cmd, arg] = btn.dataset.kit.split(':')
    const name = 'ink-' + id
    switch (cmd) {
      case 'switch':
        pair.demo = !pair.demo
        pair.personal ??= kit.init(t, false)
        pair.removed = null
        d = current()
        paint(true)
        $('.result').scrollTop = 0
        break
      case 'copy':
        copy(id === 'brief' ? result.summary : output)
        break
      case 'top':
        $('.writer').scrollIntoView()
        $('.writer button').focus({ preventScroll: true })
        break
      case 'preview':
        $('.result').focus({ preventScroll: true })
        $('.result').scrollIntoView()
        break
      case 'md':
        download(name + '.md', output, 'text/markdown;charset=utf-8')
        toast(t('已生成 Markdown 文件', 'Markdown file ready'))
        break
      case 'extra':
        if (result.extra) result.extra()
        else
          download(
            name + '.csv',
            '\ufeff' + result.rows.map((r) => r.map(csvCell).join(',')).join('\r\n'),
            'text/csv;charset=utf-8',
          )
        toast(t('已生成 ', 'Prepared ') + guide.format)
        break
      case 'locate': {
        const el = $(`[data-k="case${arg}"]`)
        el.focus({ preventScroll: true })
        el.scrollIntoView({ block: 'center' })
        break
      }
      case 'drop': {
        const last = (pair.removed = { i: +arg, row: d.rows.splice(+arg, 1)[0] })
        paint(true)
        toast(
          t('已移除第 ' + (+arg + 1) + ' 项', 'Removed item ' + (+arg + 1)),
          () => {
            if (disposed || pair.removed !== last) {
              toast(t('请在原草稿中撤销', 'Undo in the original draft'))
              return false
            }
            $('[data-kit=undo]').click()
          },
          t('已恢复移除的内容', 'Item restored'),
        )
        break
      }
      case 'undo':
        d.rows.splice(pair.removed.i, 0, pair.removed.row)
        pair.removed = null
        paint(true)
        break
      case 'add':
        d.rows.push(kit.add(d, t))
        paint(true)
        $('.inputs .kit-card:last-of-type :is(input,textarea)')?.focus({ preventScroll: true })
        $('.inputs .kit-card:last-of-type')?.scrollIntoView({ block: 'nearest' })
        break
      default:
        if (Object.hasOwn(result.actions || {}, cmd)) {
          const offset = $('.matrix-scroll')?.scrollLeft || 0
          result.actions[cmd](arg || btn.dataset.family)
          paint(true)
          if (cmd === 'cycle') {
            $('.matrix-scroll').scrollLeft = offset
            $(`[data-kit="cycle:${arg}"]`)?.focus({ preventScroll: true })
          }
        }
    }
  }
  paint(true)
  progressFile(
    main,
    id,
    t,
    toast,
    () => ({ example: pair.demo, data: d }),
    (data, example) => {
      const incoming = restoreKit(id, data, kit, t)
      const previous = { ...pair }
      function use() {
        d = current()
        paint(true)
        $('.result').scrollTop = 0
      }
      pair[example ? 'sample' : 'personal'] = incoming
      pair.demo = example
      pair.removed = null
      try {
        use()
      } catch (error) {
        Object.assign(pair, previous)
        use()
        throw error
      }
      return () => {
        Object.assign(pair, previous)
        use()
      }
    },
  )
  setupDesk(main, id, t)
  if (kit.tick) timer = setInterval(() => kit.tick(d, $), 250)
  return () => {
    main.onkeydown = null
    disposed = true
    clearInterval(timer)
  }
}
