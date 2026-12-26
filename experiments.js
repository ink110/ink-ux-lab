import { icon } from './art.js'

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const btn = (id, label, cl = '', attrs = '') =>
  `<button class="sbtn ${cl}" type="button" data-do="${id}" ${attrs}>${label}</button>`
const info = (body, c = '') => `<div class="receipt ${c}" role="status">${body}</div>`
const row = (...parts) => `<div class="srow">${parts.join('')}</div>`
const heading = (s) => `<h3>${s}</h3>`
const table = (head, rows) =>
  `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((d) => `<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table>`
const ord = (i) => `#IN-${1852 + i}`
const amount = (i) => `¥${[256, 896, 258, 120, 859, 650, 480, 620, 760, 228, 121, 699][i]}`
const fn = (draw, click, extra = {}) => ({ draw, click, ...extra })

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
        row(heading(t('订单列表', 'Orders')), `<strong>${scope}</strong>`) +
        table(
          [
            checkbox('page', count() === 4),
            t('订单号', 'Order'),
            t('金额', 'Amount'),
            t('状态', 'Status'),
          ],
          ids().map((i) => [
            checkbox(i, set.has(i)),
            ord(i),
            amount(i),
            tagged.has(i) ? '✓ ' + t('已标记', 'Tagged') : t('待处理', 'Pending'),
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
      heading(t('配送规则', 'Shipping rule') + (o ? ' · ' + (step + 1) + ' / 2' : '')) +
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
            ord(i),
            amount(i),
            btn('view' + i, (confirmed.has(i) ? '✓ ' : '') + t('查看', 'View')),
          ]),
        )
      if (current < 0) return list + info(t('选择订单查看详情。', 'Select an order for details.'))
      const content =
        row(heading(ord(current)), btn('dismiss', icon('close', 16), '', 'aria-label="Close"')) +
        `<div class="amount">${amount(current)}</div><p>${t('普通配送 · 等待核对', 'Standard delivery · Review')}</p>` +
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
            current >= 0 ? '[data-do=dismiss]' : '[data-do=view' + last + ']',
          )?.focus()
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
        row(heading(t('筛选订单', 'Filter orders')), t('请求 ', 'Requests ') + requests) +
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
          dirty ? 'warn' : '',
        ) +
        table(
          [t('订单号', 'Order'), t('区域', 'Region'), t('状态', 'Status')],
          rows.map((i) => [
            ord(i),
            i % 2 ? t('华北', 'North') : names[0],
            i < 2 ? names[1] : t('已发货', 'Sent'),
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
  let phase = 0
  return fn(
    () => {
      const active = phase === 3 ? 1000 : phase && !o ? 983 : 0
      const passed = phase === 3 ? 1000 : phase ? 983 : 0
      const labels = [
        t('模拟导入', 'Run import'),
        t('修复 17 条', 'Fix 17 rows'),
        o ? t('重新校验 1,000 条', 'Recheck 1,000') : t('重试 17 条', 'Retry 17'),
        t('重新体验', 'Start over'),
      ]
      return (
        heading(c ? 'prices.csv' : 'products.csv') +
        `<div class="track" style="background:${phase ? '#ffad85' : '#e7edfa'}"><div style="width:${passed / 10}%"></div></div>
 <div class="figures">${[t('记录总数', 'Rows'), t('校验通过', 'Validated'), t('实际生效', 'Active')].map((a, i) => `<div>${a}<b>${[1000, passed, active][i].toLocaleString('en-US')}</b></div>`).join('')}</div>` +
        info(
          [
            t('模拟文件中有 17 条缺少必填字段。', '17 rows have missing fields.'),
            t(
              '第 24 行等 17 条缺少商品编号。请补齐编号。',
              '17 missing IDs, including row 24. Enter the product IDs.',
            ),
            t('编号已补齐，等待再次提交。', 'IDs corrected. Ready to resubmit.'),
            t('全部生效，无重复记录。', 'All rows active. No duplicates.'),
          ][phase],
          phase === 1 ? 'warn' : phase === 3 ? 'success' : '',
        ) +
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
    () => (phase = (phase + 1) % 4),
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
        `<div class="project">${icon('layers', 36)}<h3>${name}</h3><p>8 ${t('份附件', 'attachments')}</p>${btn('remove', label, 'danger')}</div>` +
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
  const state = [selection, forms, surfaces, filters, batch, undo][id](
    t,
    context,
    option,
    () => draw(),
    draft,
  )
  function draw(key) {
    const focusKey = el.contains(document.activeElement) ? document.activeElement.dataset.do : null
    el.innerHTML = state.draw()
    if (focusKey) el.querySelector('[data-do="' + focusKey + '"]')?.focus({ preventScroll: true })
    state.after?.(el, key)
  }
  el.onclick = (e) => {
    const control = e.target.closest('[data-do]')
    if (!control) return
    const key = control.dataset.do
    state.click(key)
    draw(key)
  }
  el.oninput = (e) => {
    if (e.target.dataset.field) state.input?.(e.target.dataset.field, e.target.value, el)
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
