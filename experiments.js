import { psychLabs } from './psych-labs.js'
import {
  bar,
  beforeDraw,
  feedback,
  chip,
  product,
  progress,
  fileCard,
  springCover,
} from './workspace.js'
import { ticketLab } from './rail.js?v=4'
import { icon } from './art.js?v=4'

import { esc, btn, info, row, heading, table, fn } from './sim-ui.js'
import { scenarios } from './scenarios.js?v=5'
import { labs } from './content.js?v=6'
const ord = (i) => `#IN-${1852 + i}`
const amount = (i) => `¥${[256, 896, 258, 120, 859, 650, 480, 620, 760, 228, 121, 699][i]}`
function selection(t, c, o) {
  let tagged = new Set(),
    page = 0,
    set = new Set(),
    done = false,
    moved = false
  const checkbox = (i, on) =>
    `<input type="checkbox" aria-label="${i === 'page' ? t('选择本页', 'Select this page') : ord(i)}" data-do="${i}" ${on ? 'checked' : ''}>`
  const ids = () => [0, 1, 2, 3].map((n) => n + page * 4)
  const count = () => ids().filter((i) => set.has(i)).length
  return fn(
    () => {
      const scope = t('已选', 'Selected') + ' ' + set.size + ' / 12'
      return (
        `<div class="picked srow">${heading(t('订单列表', 'Orders'))}<strong>${scope}</strong></div>
<div class="scope-view"><span>${t('影响范围', 'Scope')}</span><div>${Array.from({ length: 12 }, (_, i) => `<i class="${set.has(i) ? 'on' : tagged.has(i) ? 'tagged' : ''}"></i>`).join('')}</div><b>¥${[...set].reduce((sum, i) => sum + Number(amount(i).slice(1)), 0).toLocaleString('en-US')}</b></div>` +
        table(
          [
            checkbox('page', count() === 4),
            t('订单号', 'Order'),
            t('金额', 'Amount'),
            t('状态', 'Status'),
          ],
          ids().map((i) => [
            checkbox(i, set.has(i)),
            product(i, t, ord(i)),
            amount(i),
            tagged.has(i) ? chip(t('已标记', 'Tagged'), 'ok') : chip(t('待处理', 'Pending')),
          ]),
        ) +
        row(
          o ? btn('all', t('选中全部 12 条', 'Select all 12')) : t('仅限本页', 'Page only'),
          row(
            btn('prev', '‹', '', page ? 'aria-label="Prev"' : 'disabled aria-label="Prev"'),
            page + 1 + ' / 3',
            btn('next', '›', '', page < 2 ? 'aria-label="Next"' : 'disabled aria-label="Next"'),
          ),
          btn(
            'apply',
            t('标记', 'Tag') + ' (' + set.size + ')',
            'primary',
            set.size && !done ? '' : 'disabled',
          ),
        ) +
        info(
          done
            ? t('标记成功，共 ' + set.size + ' 条。', 'Tagged ' + set.size + ' orders.')
            : moved && !o
              ? t('已翻页，本页模式会清除旧选择。', 'Page changed. Previous selection cleared.')
              : o
                ? t(
                    '翻页保留已选订单，可逐行取消。',
                    'Selections persist across pages. Uncheck to exclude.',
                  )
                : t(
                    '表头只影响本页 4 条，翻页时清空选择。',
                    'Only 4 rows on this page. Changing pages clears selection.',
                  ),
        )
      )
    },
    (key) => {
      moved = false
      if (key === 'apply') {
        set.forEach((i) => tagged.add(i))
        done = true
        return
      }
      if (key === 'next' || key === 'prev') {
        page += key === 'next' ? 1 : -1
        moved = true
        if (!o) {
          set.clear()
          done = false
        }
        return
      }
      done = false
      if (key === 'page') {
        const clear = count() === 4
        ids().forEach((i) => (clear ? set.delete(i) : set.add(i)))
      } else if (key === 'all') set = new Set(Array.from({ length: 12 }, (_, n) => n))
      else if (set.has(+key)) set.delete(+key)
      else set.add(+key)
    },
    {
      after: (el) => {
        el.querySelector('thead input').indeterminate = count() > 0 && count() < 4
      },
    },
  )
}

function forms(t, c, o, refresh, draft) {
  let step = 0,
    values = (draft.values ??= ['', '', '', '']),
    submitted = false,
    err = -1
  const names = [
    t('规则名称', 'Rule name'),
    t('发货仓库', 'Warehouse'),
    t('配送区域', 'Region'),
    t('承运商', 'Carrier'),
  ]
  const hints = [
    t('标准配送', 'Standard'),
    t('上海一仓', 'Shanghai 01'),
    t('华东', 'East'),
    t('自营物流', 'In-house'),
  ]
  const visible = () => (o ? [step * 2, step * 2 + 1] : [0, 1, 2, 3])
  return fn(
    () =>
      row(
        heading(t('配送规则', 'Shipping rule')),
        chip(submitted ? t('已保存', 'Saved') : t('草稿', 'Draft'), submitted ? 'ok' : 'idle'),
      ) +
      (o
        ? progress([t('仓库信息', 'Origin'), t('配送范围', 'Service area')], submitted ? 2 : step)
        : '') +
      `<div class="route-preview"><span>${icon('bag', 16)}${esc(values[1]) || t('发货仓库', 'Warehouse')}</span><i></i>${icon('arrow', 16)}<span>${esc(values[2]) || t('配送区域', 'Region')}</span></div>` +
      (o && step ? `<div class="prior">${esc(values[0])} · ${esc(values[1])}</div>` : '') +
      `<div class="fields">${visible()
        .map(
          (i) =>
            `<label>${names[i]}<input required data-field="${i}" maxlength="36" aria-invalid="${err === i}" value="${esc(values[i])}" placeholder="${hints[i]}"></label>`,
        )
        .join('')}</div>` +
      row(
        btn('fill', t('填入示例', 'Use example')),
        row(
          o && step ? btn('back', t('上一步', 'Back')) : '',
          btn('submit', o && !step ? t('下一步', 'Next') : t('提交', 'Submit'), 'primary'),
        ),
      ) +
      (submitted
        ? info(t('规则已保存', 'Rule saved') + ' · ' + values.map(esc).join(' / '), 'success')
        : err >= 0
          ? info(t('请填写', 'Required — ') + names[err], 'warn')
          : info(
              o
                ? t(
                    '每一步填写两个字段，返回时保留有效输入。',
                    'Two fields per step. Go back without losing input.',
                  )
                : t('请在提交前核对全部四项信息。', 'Review all four fields before saving.'),
            )),
    (key) => {
      submitted = false
      err = -1
      if (key === 'fill') {
        visible().forEach((i) => {
          if (!values[i].trim()) values[i] = hints[i]
        })
        return
      }
      if (key === 'back') {
        step = 0
        return
      }
      err = visible().find((i) => !values[i].trim()) ?? -1
      if (err >= 0) return
      if (o && !step) step = 1
      else submitted = true
    },
    {
      input: (field, val, el) => {
        values[+field] = val
        if (field === '1' || field === '2') {
          const preview = el.querySelectorAll('.route-preview span')[+field - 1]
          preview.lastChild.textContent = val || names[field]
        }
        el.querySelector('.chip').className = 'chip idle'
        el.querySelector('.chip').textContent = t('草稿', 'Draft')
        el.querySelector('.receipt')?.remove()
        el.querySelector('[data-field="' + field + '"]').setAttribute('aria-invalid', 'false')
      },
      after: (el) => {
        if (err >= 0) el.querySelector('[aria-invalid=true]').focus()
      },
    },
  )
}

function surfaces(t, c, o, refresh, draft) {
  let current = -1,
    last = 0,
    confirmed = new Set(),
    notes = (draft.notes ??= ['', '', ''])
  function close() {
    last = current
    current = -1
  }
  return fn(
    () => {
      const list =
        heading(t('订单核对', 'Order review')) +
        table(
          [t('订单号', 'Order'), t('金额', 'Amount'), t('详情', 'Details')],
          [0, 1, 2].map((i) => [
            product(i, t, ord(i)),
            amount(i),
            btn(
              'view' + i,
              confirmed.has(i) ? t('已核对', 'Reviewed') : t('核对', 'View'),
              confirmed.has(i) ? 'verified' : '',
            ),
          ]),
        )
      if (current < 0) return list + info(t('选择订单查看详情。', 'Select an order for details.'))
      const content =
        row(heading(ord(current)), btn('dismiss', icon('close', 16), '', 'aria-label="Close"')) +
        `<div class="detail-goods">${product(current, t, t('商品明细', 'Item'))}<b>× 1</b></div><div class="amount">${amount(current)}</div><p>${t('普通配送 · 等待核对', 'Standard delivery · Review')}</p>` +
        (o === 2
          ? `<label>${t('内部备注（自动保留）', 'Internal note (auto-saved)')}<input data-field="note" value="${esc(notes[current])}" maxlength="55" placeholder="${t('添加备注', 'Add a note')}"></label>`
          : '') +
        row(
          btn('dismiss', t('返回', 'Back')),
          o === 1 ? btn('adjacent', t('下一条', 'Next')) : '',
          btn('confirm', t('确认', 'Confirm'), 'primary'),
        )
      if (o === 2) return content
      return `<div ${o === 0 ? 'inert' : ''}>${list}</div><div class="cover mode${o}"><div role="dialog" aria-label="${ord(current)}" class="surface">${content}</div></div>`
    },
    (key) => {
      if (key.startsWith('view')) current = +key.slice(4)
      else if (key === 'adjacent') current = (current + 1) % 3
      else {
        if (key === 'confirm') confirmed.add(current)
        close()
      }
    },
    {
      escape: () => {
        if (current >= 0) close()
      },
      input: (_, v) => (notes[current] = v),
      after: (el, key) => {
        if (key)
          el.querySelector(
            key === 'adjacent'
              ? '[data-do=adjacent]'
              : current >= 0
                ? '[data-do=dismiss]'
                : '[data-do=view' + last + ']',
          )?.focus({ preventScroll: true })
      },
    },
  )
}

function filters(t, c, o, refresh) {
  let selected = [false, false],
    applied = [false, false],
    requests = 0,
    timer,
    busy = false
  const names = [t('华东', 'East'), t('待发货', 'Pending')]
  const query = () => {
    clearTimeout(timer)
    busy = true
    requests++
    const snapshot = selected.slice()
    timer = setTimeout(
      () => {
        applied = snapshot
        busy = false
        refresh()
      },
      c ? 1400 : 100,
    )
  }
  return fn(
    () => {
      const dirty = selected.some((f, i) => f !== applied[i])
      const rows = [0, 1, 2, 3].filter(
        (i) => (!applied[0] || i % 2 === 0) && (!applied[1] || i < 2),
      )
      return (
        row(
          heading(t('筛选订单', 'Filter orders')),
          chip(t('请求 ', 'Requests ') + requests, 'idle'),
        ) +
        row(
          row(
            ...names.map((name, i) =>
              btn(
                'f' + i,
                (selected[i] ? '✓ ' : '') + name,
                selected[i] ? 'selected' : '',
                'aria-pressed="' + selected[i] + '"',
              ),
            ),
          ),
          row(
            btn('clear', t('清空', 'Clear')),
            o ? btn('run', t('查询', 'Apply'), 'primary', busy ? 'disabled' : '') : '',
          ),
        ) +
        info(
          busy
            ? t('查询中… 下方为上次结果', 'Loading… showing earlier results')
            : dirty
              ? t('条件已修改，请点击查询', 'Unapplied changes. Select Apply.')
              : t('当前结果 ', 'Results ') + rows.length + (c ? ' · 1.4 s' : ' · 0.1 s'),
          busy ? 'busy' : dirty ? 'warn' : '',
        ) +
        table(
          [t('订单号', 'Order'), t('区域', 'Region'), t('状态', 'Status')],
          rows.map((i) => [
            product(i, t, ord(i)),
            i % 2 ? t('华北', 'North') : names[0],
            i < 2 ? chip(names[1]) : chip(t('已发货', 'Sent'), 'ok'),
          ]),
        )
      )
    },
    (key) => {
      if (key === 'clear') {
        selected = [false, false]
        query()
        return
      }
      if (key.startsWith('f')) {
        let i = +key.slice(1)
        selected[i] = !selected[i]
      }
      if (!o || key === 'run') query()
    },
    { stop: () => clearTimeout(timer) },
  )
}

function batch(t, c, o) {
  let phase = 0,
    page = 0
  const faults = [24, 51, 113, 157, 228, 277, 301, 412, 502, 534, 569, 592, 657, 688, 746, 808, 939]
  const fixed = new Set()
  const checkRows = () => {
    const shown = faults.slice(page * 3, page * 3 + 3)
    return `<div class="fix-preview">
      <div class="srow"><b>${t('缺失编号', 'Missing IDs')}</b><small>${t('已补齐 ', 'Filled ')}${fixed.size} / 17</small></div>
      ${table(
        [t('行号', 'Row'), t('商品编号', 'SKU'), t('匹配商品库', 'Catalog')],
        shown.map((n) => [
          n,
          fixed.has(n) ? 'IN-' + (2010 + n) : '—',
          fixed.has(n)
            ? chip(t('已补齐', 'Fixed'), 'ok')
            : btn('fix' + n, t('补齐', 'Match'), 'align-sku'),
        ]),
      )}
      <div class="srow"><small>${page * 3 + 1}–${page * 3 + shown.length} / 17</small>${row(btn('earlier', icon('prev', 15), '', `aria-label="${t('上一页', 'Previous')}" ${!page ? 'disabled' : ''}`), btn('later', icon('next', 15), '', `aria-label="${t('下一页', 'Next')}" ${page === 5 ? 'disabled' : ''}`))}</div>
    </div>`
  }
  return fn(
    () => {
      const active = phase === 3 ? 1000 : phase && !o ? 983 : 0
      const passed = phase === 3 ? 1000 : phase ? 983 : 0
      const labels = [
        t('模拟导入', 'Run import'),
        t('批量补齐剩余 ' + (17 - fixed.size) + ' 条', 'Match remaining ' + (17 - fixed.size)),
        o ? t('重新校验 1,000 条', 'Recheck 1,000') : t('重试 17 条', 'Retry 17'),
        t('重新体验', 'Start over'),
      ]
      return (
        fileCard(
          c ? 'prices.csv' : 'products.csv',
          c
            ? t('整批调价 · 1,000 行', 'Batch pricing · 1,000 rows')
            : t('商品档案 · 1,000 行', 'Catalog · 1,000 rows'),
        ) +
        progress([t('校验', 'Check'), t('修复', 'Repair'), t('发布', 'Publish')], phase) +
        `<div class="track" style="background:${phase ? '#ffad85' : '#e7edfa'}"><div style="width:${passed / 10}%"></div></div>
 <div class="figures" aria-live="polite" aria-atomic="true">${[t('记录总数', 'Rows'), t('校验通过', 'Validated'), t('实际生效', 'Active')].map((a, i) => `<div>${a}<b>${[1000, passed, active][i].toLocaleString('en-US')}</b></div>`).join('')}</div>` +
        info(
          [
            t('模拟数据里有 17 条缺少商品编号。', '17 rows are missing product IDs.'),
            o
              ? t(
                  '983 条通过校验，整批 0 条生效。补齐 17 个编号再提交。',
                  '983 valid, 0 live. Fill the 17 missing IDs and submit the entire batch.',
                )
              : t(
                  '983 条已生效。补齐并重试剩下的 17 条。',
                  '983 rows are live. Fix and retry the remaining 17.',
                ),
            t('编号已补齐，等待再次提交。', 'IDs corrected. Ready to resubmit.'),
            t('全部生效，无重复记录。', 'All rows active. No duplicates.'),
          ][phase],
          phase === 1 ? 'warn' : phase === 3 ? 'success' : '',
        ) +
        (phase > 0 && phase < 3 ? checkRows() : '') +
        (c && !o && phase > 0
          ? info(
              t(
                '调价规则已被破坏，出现了两套价格同时生效的时段。',
                'The price rule was breached. Old and new prices overlapped.',
              ),
              'warn',
            )
          : '') +
        btn('step', labels[phase], 'primary')
      )
    },
    (key) => {
      if (key === 'earlier' || key === 'later') {
        page += key === 'later' ? 1 : -1
        return
      }
      if (key.startsWith('fix')) {
        fixed.add(+key.slice(3))
        if (fixed.size === faults.length) phase = 2
        return
      }
      if (phase === 1) faults.forEach((n) => fixed.add(n))
      phase = (phase + 1) % 4
      if (!phase) {
        fixed.clear()
        page = 0
      }
    },
  )
}

function undo(t, c, o) {
  let state = 0
  return fn(
    () => {
      const name = t('春季企划', 'Spring campaign')
      const label = c ? t('永久清除', 'Delete forever') : t('移至回收站', 'Move to trash')
      if (state === 1)
        return (
          heading(label + '?') +
          info(
            name +
              ' · ' +
              (c
                ? t(
                    '该项目及 8 份附件将无法恢复。',
                    'Project and 8 attachments cannot be recovered.',
                  )
                : t(
                    '项目和 8 份附件可以从回收站恢复。',
                    'Project and 8 attachments can be restored.',
                  )),
            'warn',
          ) +
          row(btn('cancel', t('取消', 'Cancel')), btn('confirm', label, 'danger'))
        )
      if (state === 2)
        return (
          heading(t('项目已移除', 'Project removed')) +
          `<div class="removed">${icon('trash', 22)}${name} · 8 ${t('份附件', 'files')}</div>` +
          (c
            ? info(
                t(
                  '已永久清除，无法撤销。重置实验可以重新模拟。',
                  'Permanently removed. Undo unavailable. Reset the lab to try again.',
                ),
                'warn',
              )
            : info(t('已移至回收站，附件仍保留。', 'Moved to trash with attachments.')) +
              btn(
                'undo',
                o ? t('从回收站恢复', 'Restore from trash') : t('撤销移除', 'Undo removal'),
                'primary',
              ))
        )
      return (
        heading(t('项目管理', 'Projects')) +
        `<div class="portfolio project">${springCover}<div class="srow"><div><h3>${name}</h3><p>8 ${t('份附件 · 设计组', 'files · Design')}</p></div>${btn('remove', icon('trash', 15) + label, 'danger')}</div></div>` +
        info(
          state === 3
            ? t('已恢复项目与 8 份附件。', 'Project and 8 attachments restored.')
            : c
              ? t('模拟环境 · 无恢复能力', 'Simulation · Recovery unavailable')
              : t('模拟环境 · 保留回收站', 'Simulation · Trash available'),
        )
      )
    },
    (key) =>
      (state = key === 'remove' ? (o ? 1 : 2) : key === 'confirm' ? 2 : key === 'cancel' ? 0 : 3),
    {
      escape: () => {
        if (state === 1) state = 0
      },
      after: (el, key) => {
        if (key) el.querySelector('button')?.focus()
      },
    },
  )
}

export function simulator(el, id, context, option, t, draft) {
  if (labs[id].id === 'type') return ticketLab(el, context, option, t, draft)
  const state = {
    selection,
    forms,
    surfaces,
    filters,
    import: batch,
    undo,
    ...psychLabs,
    ...scenarios,
  }[labs[id].id](t, context, option, () => draw(), draft)
  function draw(key) {
    const focusKey = el.contains(document.activeElement) ? document.activeElement.dataset.do : null
    const previous = el.querySelector('.receipt')?.textContent
    const cache = beforeDraw(el)
    el.dataset.scene = labs[id].id
    el.innerHTML = bar(el.dataset.scene, t) + state.draw()
    if (key || cache.size || el.dataset.scene === 'filters') feedback(el, key, cache)
    const notice = el.querySelector('.receipt')
    if (
      key &&
      notice &&
      notice.textContent !== previous &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      notice.animate(
        [
          { opacity: 0.55, transform: 'translateY(4px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 205 },
      )
    if (focusKey) el.querySelector('[data-do="' + focusKey + '"]')?.focus({ preventScroll: true })
    state.after?.(el, key)
  }
  el.onkeydown = (e) => {
    if (e.key !== 'Enter' || e.isComposing || e.target.tagName !== 'INPUT') return
    const action = { forms: 'submit', search: 'find' }[el.dataset.scene]
    if (action) {
      e.preventDefault()
      el.querySelector('[data-do=' + action + ']')?.click()
    }
  }
  el.onclick = (e) => {
    const control = e.target.closest('[data-do]')
    if (!control) {
      const tr = e.target.closest('tbody tr')
      tr?.querySelector('input[type=checkbox],button[data-do^=view]')?.click()
      return
    }
    const key = control.dataset.do
    state.click(key)
    draw(key)
  }
  el.oninput = (e) => {
    if (e.target.dataset.field)
      state.input?.(e.target.dataset.field, e.target.value, el, state.draw)
  }
  draw()
  return {
    stop: state.stop,
    escape: () => {
      if (state.escape) {
        state.escape()
        draw('escape')
      }
    },
  }
}
