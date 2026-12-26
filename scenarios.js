// All tasks run locally. "c" is the real constraint and "o" is the selected design.
import { coast, books, room, letter, merch, face, street } from './places.js'
import { icon } from './art.js?v=4'
import { btn, info, row, heading, table, fn, esc } from './sim-ui.js'
import { progress, allocation, fileCard, chip, product } from './workspace.js'
const small = (s) => `<small>${s}</small>`
const tag = (s) => `<span class="token">${s}</span>`
const choose = (id, label, on) => btn(id, label, on ? 'selected' : '', `aria-pressed="${on}"`)
const tools = (...list) => `<div class="row options">${list.join('')}</div>`
const tile = (k, title, body, on = false) =>
  `<button class="pick ${on ? 'picked' : ''}" data-do="${k}" aria-pressed="${on}"><b>${title}</b><span>${body}</span></button>`
const group = (...list) => `<div class="choices">${list.join('')}</div>`
const headline = (a, b) => row(heading(a), tag(b))
const status = (msg, ok) => info(msg, ok ? 'success' : 'warn')
const success = (msg) => info(msg, 'success')
function parts(t, c, o) {
  let model = '',
    lookup = false,
    chosen = '',
    steps = 0
  return fn(
    () => {
      const target = c
        ? t('S2 车型 · 空调滤芯', 'S2 · Air filter')
        : t('清洁剂 · CL-1', 'Cleaner · CL-1')
      const models = tools(...['S1', 'S2'].map((m) => choose(m, m, model === m)))
      const list = c ? ['S1', 'S2'].filter((m) => !model || m === model) : ['CL-1']
      const valid = chosen === (c ? 'S2' : 'CL-1')
      return (
        headline(t('前置仓开单', 'Parts counter'), t('操作 ', 'Actions ') + steps) +
        `<div class="parts-order"><div><small>${t('客户需求 · 工单 8516', 'Request · WO 8516')}</small><b>${target}</b><span>${c ? t('核对车型后报价', 'Check the fit first') : t('通用耗材 · 无车型限制', 'Fits all models')}</span></div>
        <svg viewBox="0 0 128 78" aria-hidden="true"><path fill="#d6e1ff" d="M3 57H125v5H3z"/><path fill="#517ef1" d="M9 40l17-5L44 16h42l19 20 17 6 1 14H6Z"/><path fill="#193977" d="M33 35l14-15h15v15zm34 0V20h17l13 15zm-57 8h110v4H10z"/><g fill="#172943" stroke="#edf1ff" stroke-width="4"><circle cx="30" cy="55" r="11"/><circle cx="99" cy="55" r="11"/></g><path stroke="white" stroke-width="3" d="M108 40h9M68 39h8"/></svg></div>` +
        (lookup ? row(heading(t('可用配件', 'Available parts')), tag(list.length)) : '') +
        (o || (lookup && c) ? row(t('适配车型', 'Vehicle'), models) : '') +
        (!lookup
          ? btn(
              'query',
              c ? t('查询滤芯', 'Find filters') : t('查询 CL-1', 'Find CL-1'),
              'primary',
              o && !model ? 'disabled' : '',
            )
          : group(
              ...list.map((v, i) =>
                tile(
                  v === 'CL-1' ? 'clean' : 'add' + v,
                  c ? t('空调滤芯', 'Air filter') : t('通用清洁剂', 'Cleaner'),
                  c ? `F-${v.slice(1)}0　·　${v}` : 'CL-1',
                  v === chosen,
                ),
              ),
            )) +
        (valid
          ? `<div class="srow quote"><span>${t('报价 · 含税', 'Quote · incl. tax')}</span><b>${c ? '¥89.00' : '¥28.00'}</b></div>`
          : '') +
        (chosen
          ? status(
              valid
                ? t('型号匹配，可以报价。', 'Matched. Ready for a quote.')
                : t('型号不符，请选 S2 适用的滤芯。', 'Mismatch. Pick an S2 filter.'),
              valid,
            )
          : o && !c
            ? info(
                t(
                  '通用件也被要求选择车型，多了一次无关输入。',
                  'An irrelevant vehicle is required for this universal item.',
                ),
                'warn',
              )
            : '')
      )
    },
    (k) => {
      steps++
      if (k === 'query') lookup = true
      else if (k.startsWith('S')) {
        model = model === k && !o ? '' : k
        chosen = ''
      } else chosen = k === 'clean' ? 'CL-1' : k.slice(3)
    },
  )
}
function approval(t, c, o) {
  let n = 0
  return fn(
    () => {
      const needs = n === 2 && o,
        invalid = n === 2 && c && !o
      const phase = [
        t('已退回', 'Returned'),
        t('已修改', 'Revised'),
        t('已重提', 'Resubmitted'),
        t('已复核', 'Rechecked'),
      ][n]
      return (
        headline(t('采购单', 'Purchase') + ' · 027', phase) +
        `<div class="purchase"><small>${t('供应链部 · 办公用品', 'Operations · Supplies')}</small>` +
        row(t('采购金额', 'Cost'), `<strong>¥800 ${n && c ? ' → ¥1,800' : ''}</strong>`) +
        '</div>' +
        progress(
          [t('申请人', 'Owner'), t('主管', 'Manager'), t('财务', 'Finance')],
          n < 2 ? 0 : needs ? 1 : 2,
        ) +
        `<div class="proof">${icon(n ? 'check' : 'time', 16)}${n ? (c ? t('报价单已更新', 'Quote revised') : t('发票已补交', 'Receipt added')) : t('主管已签批 ¥800', 'Manager signed ¥800')}</div>` +
        info(
          n
            ? t('退回记录 · ', 'Return log · ') +
                (c
                  ? t('原报价有误，已更正为 ¥1,800。', 'Quote corrected to ¥1,800.')
                  : t('原单缺少发票，已补交。', 'Missing invoice attached.'))
            : c
              ? t('财务退回 · 报价有误，改为 1,800 元。', 'Returned · Correct the quote to ¥1,800.')
              : t('财务退回 · 请补交发票。', 'Returned · Attach the invoice.'),
        ) +
        (n < 2
          ? btn(
              'advance',
              n
                ? t('重新提交', 'Resubmit')
                : c
                  ? t('更正金额', 'Revise amount')
                  : t('补交发票', 'Add invoice'),
              'primary',
            )
          : invalid
            ? info(
                t(
                  '风险 · 主管只签过 800 元，新金额跳过了主管。',
                  'Risk · Manager signed 800 only. New cost bypassed review.',
                ),
                'warn',
              )
            : needs
              ? info(
                  c
                    ? t(
                        '旧签批已失效，等待主管复核新金额。',
                        'Previous approval invalid. Manager reviews new amount.',
                      )
                    : t(
                        '金额未变，主管需要重复确认。',
                        'Amount unchanged. Duplicate manager review.',
                      ),
                  c ? '' : 'warn',
                ) + btn('advance', t('模拟主管复核', 'Simulate review'), 'primary')
              : success(t('主管签批有效，下一步由财务核对。', 'Approval valid. Finance is next.')))
      )
    },
    () => n++,
  )
}
function gaps(t, c, o) {
  let back = false,
    inspect = false
  return fn(
    () => {
      const values = [24, 36, back ? (c ? 30 : 0) : o ? null : 0, 42, 18],
        subset = values.filter((x) => x !== null)
      const x = (i) => 28 + 81 * i,
        y = (v) => 118 - 2.25 * v
      const graph = `<svg viewBox="0 0 380 151" role="img" aria-label="${t('每日订单量', 'Daily orders')}">${[0, 20, 40].map((v) => `<path d="M20 ${y(v)}H368" stroke="#dfe7f4" stroke-dasharray="4 4"/>`).join('')}
 ${values
   .map(
     (
       v,
       i,
     ) => `${i && v !== null && values[i - 1] !== null ? `<path d="M${x(i - 1)} ${y(values[i - 1])}L${x(i)} ${y(v)}" stroke="#325dff" stroke-width="3"/>` : ''}
 ${i === 2 ? `<rect x="${x(i) - 24}" y="1" width="48" height="147" rx="8" fill="#ffb55d24"/><circle cx="${x(i)}" cy="${y(v ?? 20)}" r="10" fill="#ed871937"/>` : ''}<circle cx="${x(i)}"  cy="${y(v ?? 20)}" fill="${i === 2 ? '#e2670e' : '#325dff'}" r="5"/><text x="${x(i)}" y="${y(v ?? 20) - 11}">${v ?? '?'}</text><text x="${x(i)}" y="141">${t('一二三四五'[i], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i])}</text>`,
   )
   .join('')}</svg>`
      return (
        headline(t('订单趋势', 'Orders'), t('计入 ', 'Included ') + subset.length + '/5') +
        row(
          t('日均订单', 'Mean orders'),
          `<strong class="stat-value">${(subset.reduce((s, n) => s + n, 0) / subset.length).toFixed(1)}</strong>`,
        ) +
        `<button class="chart" aria-pressed="${inspect}" data-do="point"  aria-label="${t('检查周三记录', 'Inspect Wednesday')}">${graph}</button>` +
        row(
          btn(
            'inspect',
            inspect ? t('收起采集记录', 'Hide log') : t('周三采集记录', 'Check Wednesday'),
          ),
          btn(
            'fill',
            c ? t('模拟补报', 'Backfill') : t('按流水校正', 'Reconcile'),
            'primary',
            back ? 'disabled' : '',
          ),
        ) +
        (inspect
          ? `<div class="srow logline"><span>${t('周三 · 数据源', 'Wed · Source')}</span>${back ? chip(c ? t('已补报 30 单', '30 restored') : t('已核实 0 单', 'Verified zero'), 'ok') : c ? chip(t('中断 · 待补报', 'Offline')) : chip(t('正常 · 0 单', 'Online · 0'), 'ok')}</div>`
          : '') +
        (back
          ? success(
              c
                ? t('补报 30 单，完整日均为 30。', '30 orders restored. Mean 30.')
                : t('核对结果为 0，完整日均为 24。', 'Confirmed zero. Mean 24.'),
            )
          : inspect
            ? status(
                (c
                  ? t('采集中断，周三未知。', 'Outage. Wednesday unknown.')
                  : t('当日营业，确认为 0 单。', 'Open, with zero orders.')) +
                  (o === c ? '' : t(' 当前图表与证据不符。', ' Plot contradicts evidence.')),
                o === c,
              )
            : '')
      )
    },
    (k) => {
      if (k === 'fill') back = true
      else inspect = !inspect
    },
  )
}
function access(t, c, o) {
  let state = 0
  return fn(
    () =>
      headline(t('库存报表', 'Inventory'), c ? t('项目成员', 'Member') : t('访客', 'Guest')) +
      table(
        [t('库区', 'Depot'), t('库存', 'Units'), t('占比', 'Share')],
        [
          ['A-02', 328, '<div class="ratio"><i style="width:39%"></i></div> 39%'],
          ['B-03', 516, '<div class="ratio"><i style="width:61%"></i></div> 61%'],
        ],
      ) +
      `<div class="srow capability"><b>${t('报表导出权限', 'Report export')}</b>${chip(state >= 2 ? t('临时授权', 'Temporary') : state === 1 ? t('审批中', 'Pending') : t('只读', 'Read-only'), state >= 2 ? 'ok' : 'idle')}</div>` +
      (state >= 2
        ? success(
            state === 3
              ? t('已模拟导出本项目汇总。', 'Project summary exported in simulation.')
              : t('临时授权 · 仅限本项目。', 'Temporary access · This project only.'),
          ) +
          row(btn('expire', t('模拟到期', 'Expire')), btn('get', t('导出', 'Export'), 'primary'))
        : state === 1
          ? info(
              t('申请已提交 · 等待负责人批准，仍为只读。', 'Pending owner approval. Read-only.'),
            ) + btn('approve', t('模拟审批通过', 'Simulate approval'), 'primary')
          : o
            ? info(
                c
                  ? t('只读 · 可申请本项目临时导出权。', 'Read-only. You can request export.')
                  : t('访客不可申请，操作没有可达路径。', 'Guests cannot apply. No usable action.'),
                c ? '' : 'warn',
              ) + btn('request', t('申请导出', 'Request export'), 'primary', c ? '' : 'disabled')
            : info(
                c
                  ? t(
                      '你可以申请导出，但当前找不到入口。',
                      'Eligible to apply, but no route is shown.',
                    )
                  : t('访客只能查看报表。', 'Guests may only view this report.'),
              )) +
      (state === 0 ? btn('why', t('核对角色规则', 'Check role rule')) : '') +
      (state === -1
        ? info(
            c
              ? t('项目成员可向负责人申请。', 'Members can ask the project owner.')
              : t('仅内部成员可申请。', 'Only members may request access.'),
          )
        : ''),
    (k) => (state = { why: -1, request: 1, approve: 2, get: 3, expire: 0 }[k]),
  )
}
function edit(t, c, o) {
  let live = [60, 40],
    draft = [60, 40],
    broken = false,
    saved = false
  return fn(
    () => {
      const sum = draft[0] + draft[1],
        total = live[0] + live[1],
        dirty = live.some((v, i) => v !== draft[i])
      return (
        headline(t('分配上限', 'Depot limits'), t('已生效 ', 'Live ') + total) +
        allocation(t, draft, sum, dirty) +
        table(
          [t('仓库', 'Site'), t('修改', 'Edit'), t('生效值', 'Live')],
          draft.map((v, i) => [
            t(i ? '西仓' : '东仓', i ? 'West' : 'East'),
            tools(
              btn('minus' + i, '−', '', v ? '' : 'disabled'),
              `<strong>${v}</strong>`,
              btn('plus' + i, '+', '', v === 100 ? 'disabled' : ''),
            ),
            live[i],
          ]),
        ) +
        (o
          ? row(
              btn('cancel', t('丢弃草稿', 'Discard'), '', dirty ? '' : 'disabled'),
              btn(
                'save',
                t('提交总数 ', 'Apply ') + sum,
                'primary',
                dirty && (!c || sum === 100) ? '' : 'disabled',
              ),
            )
          : '') +
        (broken
          ? info(
              t(
                '曾出现配额不等于 100 的线上状态。',
                'Live allocation departed from 100 during editing.',
              ),
              'warn',
            )
          : c && sum !== 100
            ? info(
                t('总数应为 100，修改另一仓才可提交。', 'Balance both depots to 100 to apply.'),
                'warn',
              )
            : saved
              ? success(t('已生效', 'Applied'))
              : info(
                  o
                    ? t('修改先暂存，提交后才生效。', 'Changes stay staged until applied.')
                    : t('修改立即生效。', 'Changes apply immediately.'),
                ))
      )
    },
    (k) => {
      saved = false
      if (k === 'cancel') {
        draft = live.slice()
        return
      }
      if (k !== 'save') draft[Number(k.slice(-1))] += k.startsWith('plus') ? 10 : -10
      if (!o || k === 'save') {
        live = draft.slice()
        saved = true
        if (c && live[0] + live[1] !== 100) broken = true
      }
    },
  )
}
function report(t, c, o) {
  let n = -1,
    away = false,
    taken = false,
    blocked = false
  const end = c ? 3 : 1
  return fn(
    () => {
      const ready = n === end,
        pct = Math.round((Math.max(n, 0) * 100) / end)
      return (
        headline(
          away ? t('订单任务', 'Orders') : t('报表导出', 'Reports'),
          n < 0 ? 'CSV' : 'JOB 021',
        ) +
        (away
          ? `<div class="job-queue">${row(product(0, t, '#IN-1852'), chip(t('待复核', 'Review')))}${row(product(2, t, '#IN-1854'), chip(t('已完成', 'Done'), 'ok'))}</div>`
          : fileCard(
              t('订单明细.csv', 'orders.csv'),
              c
                ? t('年度流水 · 86,400 行', 'Annual ledger · 86,400 rows')
                : t('今日汇总 · 240 行', 'Today · 240 rows'),
            )) +
        (n >= 0 && c
          ? progress([t('汇总', 'Collect'), t('生成', 'Build'), t('校验', 'Verify')], n)
          : '') +
        (n < 0
          ? info(
              c
                ? t('年度流水 · 3 个阶段', 'Yearly ledger · 3 steps')
                : t('今日汇总 · 1 个阶段', 'Daily totals · 1 step'),
            ) + btn('start', t('发起导出', 'Export'), 'primary')
          : (away
              ? info(t('正在处理其他订单。', 'Working on other orders.'))
              : row(t('订单明细.csv', 'orders.csv'), small(pct + '%')) +
                `<div class="track" style="background:#e4eaff"><div style="width:${pct}%"></div></div>`) +
            row(
              btn(
                'switch',
                away ? t('回到任务中心', 'Return to jobs') : t('去处理订单', 'Go to orders'),
              ),
              ready && !away
                ? btn('take', t('模拟取回', 'Retrieve'), 'primary', taken ? 'disabled' : '')
                : !ready
                  ? btn('advance', t('推进时间', 'Advance time'), 'primary')
                  : '',
            ) +
            (taken
              ? success(t('已取回同一份文件。', 'Retrieved the same file.'))
              : ready
                ? success(t('文件就绪，回到导出任务即可取回。', 'File ready in the job view.'))
                : blocked
                  ? info(
                      t('当前流程阻塞，需在此等待。', 'Blocked until generation finishes.'),
                      'warn',
                    )
                  : info(t('已受理，文件尚未生成。', 'Accepted. File not ready.'))))
      )
    },
    (k) => {
      blocked = false
      if (k === 'switch') {
        if (o || n === end) away = !away
        else blocked = true
      } else if (k === 'take') taken = true
      else n++
    },
  )
}

function pickup(t, c, o) {
  let pick = ''
  return fn(
    () => {
      const marks = [
        t('北门', 'North'),
        t('南门', 'South'),
        t('咖啡馆', 'Café'),
        t('花店', 'Florist'),
      ]
      return (
        headline(
          t('海湾展馆', 'Bay Hall'),
          c ? t('寻找咖啡馆', 'Find café') : t('北门接驾', 'North pickup'),
        ) +
        `<div class="city plan${o}">${street(pick)}<span class="road">${t('滨海路', 'Bay Rd')}</span><span class="me">${t('你', 'You')}</span>
 ${marks.map((name, i) => `<button data-do="p${i}" aria-pressed="${pick === 'p' + i}" class="pin pin${i} ${pick === 'p' + i ? 'selected' : ''}" aria-label="${o || i < 2 ? name : t('商铺', 'Shop') + i}"><b>${'ABCD'[i]}</b>${o || i < 2 ? name : t('商铺', 'Shop')}</button>`).join('')}</div>` +
        (pick
          ? status(
              marks[+pick[1]] +
                ' · ' +
                (pick === (c ? 'p2' : 'p0')
                  ? t('已找到目的地', 'Correct location')
                  : c
                    ? t('不是目标店铺，再看看地标。', 'Try another landmark.')
                    : t('请核对道路北侧的接驾点。', 'Check the north side.')),
              pick === (c ? 'p2' : 'p0'),
            )
          : info(t('点选地图上的位置。', 'Pick a location on the map.')))
      )
    },
    (k) => (pick = k),
  )
}
function search(t, c, o, refresh, d) {
  d.query ??= t('海', 'sea')
  let all = false,
    pick = -1
  const names = [
    t('海岸书店', 'Seaside Books'),
    t('海风咖啡', 'Sea Café'),
    t('海岸公园', 'Seaside Park'),
  ]
  return fn(
    () => {
      const hits = names
        .map((s, i) => ({ s, i }))
        .filter(
          (x) =>
            (all || o || (!d.removed && !x.i)) &&
            x.s.toLowerCase().includes(d.query.trim().toLowerCase()),
        )
      return (
        headline(
          t('地点搜索', 'Find places'),
          all
            ? t('全部结果', 'All results')
            : o
              ? t('地点建议', 'Suggestions')
              : t('历史', 'Recent'),
        ) +
        (pick >= 0
          ? `<div class="destination">${pick === 0 ? books() : pick === 1 ? merch : coast()}<div>${heading(names[pick])}<small>${[t('图书 · 文创', 'Books & gifts'), t('手冲 · 甜点', 'Coffee & pastry'), t('步道 · 海景', 'Trail & coast')][pick]}　·　${(pick + 1) * 200} m</small></div></div>` +
            btn('back', t('返回结果', 'Back to matches'))
          : row(
              icon('search', 18) +
                `<input class="place"  aria-label="${t('关键词', 'Query')}" data-field="q" maxlength="32" value="${esc(d.query)}">`,
              btn('find', all ? t('返回', 'Back') : t('查看全部', 'See all'), 'primary'),
            ) +
            `<div class="hits">${group(...hits.map((x) => `<button class="location-row" data-do="p${x.i}"><i>${[books(), merch, coast()][x.i]}</i><span><b>${x.s}</b><small>${t('步行约 ', 'Walk ')}${[3, 6, 9][x.i]} min</small></span><span>${(x.i + 1) * 200} m</span>${icon('next', 15)}</button>`)) || ''}${!hits.length ? info(t('暂无匹配，请调整输入或查看全部。', 'No matches. Edit or see all.')) : ''}</div>` +
            (!o && !all && !d.removed ? btn('remove', t('移除历史', 'Clear recent')) : ''))
      )
    },
    (k) => {
      if (k === 'back') pick = -1
      else if (k === 'remove') d.removed = true
      else if (k === 'find') all = !all
      else pick = +k[1]
    },
    {
      input: (_, value, el, draw) => {
        d.query = value
        const temp = document.createElement('div')
        temp.innerHTML = draw()
        el.querySelector('.hits').replaceChildren(...temp.querySelector('.hits').childNodes)
      },
    },
  )
}
function inbox(t, c, o) {
  let lastRead = -1,
    start = false,
    seen = new Set(),
    opened = false
  const like = (i) => t('读者 ', 'Reader ') + i + t(' 赞了你的游记', ' liked your post')
  return fn(
    () =>
      headline(t('消息中心', 'Inbox'), t('未读 ', 'Unread ') + (start ? 6 - seen.size : 0)) +
      (!start
        ? `<div class="mail-intro">${letter}<h3>${t('回到旅行社区', 'Back to your travel feed')}</h3><p>${t('离开时有新的互动和行程更新。', 'New activity and trip updates arrived while you were away.')}</p>${btn('start', t('接收 6 条新消息', 'Get 6 new messages'), 'primary')}</div>`
        : `<div class="messages">${!o ? btn('expand', t('游记点赞 × 5', 'Post likes × 5') + ' · ' + t('未读 ', 'Unread ') + (5 - [...seen].filter(Boolean).length) + ' · ' + (opened ? '−' : '+')) : ''}
 ${(o ? [1, 2, 3, 4, 5, 0] : opened ? [0, 1, 2, 3, 4, 5] : [0]).map((i) => `<button data-do="msg${i}" class="${seen.has(i) ? 'read' : ''} ${i === lastRead ? 'just-read' : ''}">${i ? face(String(i)) : `<i>${icon('time', 19)}</i>`}<span>${i ? like(i) : '✦ ' + t('改签待确认 · 08:20', 'Schedule change · 08:20')}<small>${i ? t('社区互动', 'Travel community') : t('出行提醒', 'Trip notice')} · 0${i ? 9 : 8}:${i ? 40 - i : 15}</small></span><b>${seen.has(i) ? '✓' : '●'}</b></button>`).join('')}</div>` +
          (seen.has(0)
            ? success(
                t(
                  '已查看改签通知，逐条点击可读完互动。',
                  'Schedule reviewed. Open likes individually.',
                ),
              )
            : info(
                t(
                  '找到改签通知。展开分组不会清除未读。',
                  'Find the change. Expanding a group keeps unread counts.',
                ),
              ))),
    (k) => {
      if (k === 'start') start = true
      else if (k === 'expand') opened = !opened
      else {
        lastRead = +k.slice(3)
        seen.add(lastRead)
      }
    },
  )
}
function feed(t, c, o) {
  let tried = 0,
    pick = -1
  const posts = [
    t('周六图书馆闭馆维护', 'Library closed Saturday'),
    t('海边散步日记 · 上', 'Coast walk · I'),
    t('海边散步日记 · 下', 'Coast walk · II'),
  ]
  return fn(
    () =>
      headline(
        c ? t('寻找夕阳摄影', 'Find sunset') : t('寻找闭馆消息', 'Find closure'),
        t('尝试 ', 'Tries ') + tried,
      ) +
      `<div class="feed ${o ? 'photos' : ''}">${posts.map((s, i) => `<button data-do="post${i}" aria-pressed="${i === pick}">${o ? (i ? coast(i) : books()) : ''}<span>${s}<small>${i ? t('旅行随笔', 'Journal') : t('社区公告', 'Notice')} · 0${9 - i}:20</small></span>${o ? '' : icon('next', 14)}</button>`).join('')}</div>` +
      (pick < 0
        ? ''
        : `<div class="post-detail">${pick ? coast(pick) : books()}<p>${[t('本周六全天维护，周日 9 点恢复开放。', 'Closed Saturday for repairs. Reopens Sunday at 9.'), t('清晨的海风和白色灯塔。', 'Morning air beside the lighthouse.'), t('傍晚六点，太阳沉进海湾。', 'The sun sets over the bay at six.')][pick]}</p></div>`) +
      (pick < 0
        ? ''
        : status(
            pick === (c ? 2 : 0)
              ? t('找到了！', 'Found it!')
              : t('打开的内容不符合目标，换一条。', 'Wrong story. Try again.'),
            pick === (c ? 2 : 0),
          )),
    (k) => {
      pick = +k.slice(4)
      tried++
    },
  )
}
function empty(t, c, o) {
  let state = 0
  return fn(
    () =>
      headline(
        t('我的收藏', 'Saved places'),
        c && state !== 2 ? t('筛选 · 24 小时', 'Open 24h') : t('全部', 'All'),
      ) +
      (state === 2
        ? `<div class="discover">${books()}${success(t('已显示 1 条收藏 · 海岸书店', 'One saved place · Seaside Books'))}</div>`
        : state === 1
          ? `<div class="discover">${books()}${tile('save', t('海岸书店', 'Seaside Books'), icon('book', 16) + t('点击收藏', 'Tap to save'))}</div>`
          : `<div class="project"><div class="blank-art">${icon(c ? 'search' : 'book', 33)}</div>${heading(c ? t('没有符合条件的收藏', 'No matches') : t('还没有收藏', 'Nothing saved yet'))}<p>${c ? t('当前只看全天营业的地点。', 'Only places open 24 hours are shown.') : t('在地点详情点收藏，就能在这里找到它。', 'Bookmark a place to keep it here.')}</p>${btn('act', o ? t('清除筛选', 'Clear filters') : t('去发现', 'Explore'), 'primary')}</div>` +
            (state === 3
              ? info(
                  c
                    ? t(
                        '原收藏仍被条件隐藏，请切换方案。',
                        'Existing items are still filtered out. Try the other design.',
                      )
                    : t(
                        '没有可清除的条件，请切换方案。',
                        'No filters are active. Try the other design.',
                      ),
                  'warn',
                )
              : '')),
    (k) => (state = k === 'save' ? 2 : c !== o ? 3 : c ? 2 : 1),
  )
}
function hotel(t, c, o) {
  let pick = -1,
    cancel = false
  const rates = ['¥ 680', '¥ 780'],
    terms = [
      t('不可取消退款', 'Non-refundable'),
      t('提前一天可免费取消', 'Free up to 1 day before'),
    ]
  return fn(
    () =>
      headline(t('海角旅店', 'Cape Hotel'), t('2 晚 · 含税', '2 nights incl. tax')) +
      `<div class="room-art">${room}<span>${t('海景大床房 · 32 m²', 'Ocean king · 32 m²')}</span></div>` +
      group(...rates.map((r, i) => tile('r' + i, o ? terms[i] : r, o ? r : terms[i], pick === i))) +
      (pick < 0
        ? info(t('选择一档房价，查看取消成本。', 'Select a rate to check cancellation.'))
        : `<div class="booking srow"><b>${t('合计 ', 'Total ') + rates[pick]}</b>` +
          btn(
            'cancel',
            cancel ? t('已取消', 'Cancelled') : t('模拟提前一天取消', 'Cancel a day ahead'),
            'primary',
            cancel ? 'disabled' : '',
          ) +
          '</div>') +
      (cancel
        ? status(
            t('实际损失 ', 'Loss ') +
              (!pick ? '¥680' : '¥0') +
              t(' · 灵活房价多付 ¥100。', ' · Flexible rate costs ¥100 extra.'),
            !!pick,
          )
        : ''),
    (k) => {
      cancel = k === 'cancel'
      if (!cancel) pick = +k[1]
    },
  )
}
function plate(t, c, o) {
  let chars = '',
    manual = 0,
    g = 0,
    taps = 0
  const sets = ['京沪浙', 'ABC', '1234'],
    target = c ? 'B3A1' : '沪A123'
  const auto = () => {
    if (!o) g = chars.length === 0 ? 0 : chars.length === 1 ? 1 : 2
  }
  return fn(
    () =>
      headline(t('演示编号 ', 'Sample ') + target, t('切换 ', 'Switches ') + manual) +
      `<div class="plate">${Array.from(target, (v, i) => `<b class="${i === chars.length ? 'current' : i === chars.length - 1 ? 'fresh' : ''} ${chars[i] && chars[i] !== v ? 'wrong' : ''}">${chars[i] || '·'}</b>`).join('')}</div>` +
      '<div class="keypad">' +
      tools(...sets.map((s, i) => choose('g' + i, s.slice(0, 3), i === g))) +
      tools(
        ...Array.from(sets[g], (v) =>
          btn('k' + v, v, 'key', chars.length >= target.length ? 'disabled' : ''),
        ),
        btn(
          'del',
          '⌫',
          'key',
          chars ? 'aria-label="Backspace"' : 'disabled aria-label="Backspace"',
        ),
      ) +
      '</div>' +
      status(
        t('点击 ', 'Taps ') +
          taps +
          ' · ' +
          (chars === target
            ? t('输入正确', 'Complete')
            : target.startsWith(chars)
              ? t('按样例输入', 'Match the sample')
              : t('字符有误，请退格', 'Mismatch. Backspace to fix.')),
        target.startsWith(chars),
      ),
    (k) => {
      taps++
      if (k[0] === 'g') {
        if (+k[1] !== g) manual++
        g = +k[1]
      } else {
        chars = k === 'del' ? chars.slice(0, -1) : chars + k.slice(1)
        auto()
      }
    },
  )
}
function offline(t, c, o, refresh, draft) {
  let online = false,
    state = 0,
    stale = false,
    attempted = false
  let value = draft[c] ?? (c ? t('我现在出发', 'Leaving now') : t('谢谢推荐', 'Thanks for the tip'))
  return fn(
    () =>
      headline(t('本地对话', 'Local chat'), online ? t('在线', 'Online') : t('断网', 'Offline')) +
      `<div class="conversation"><small>${c ? t('15 分钟前', '15 min ago') : '14:30'}</small><div>${face('B')}<span class="bubble">${c ? t('现在可以出发了吗？', 'Can you leave now?') : t('推荐你去海岸书店看看。', 'Try Seaside Books!')}</span></div>
      ${state ? `<div class="sent"><span class="bubble out">${esc(value)}</span><small>${state === 1 ? t('待发送', 'Queued') : t('已送达', 'Delivered')}</small></div>` : ''}</div>` +
      (state
        ? ''
        : `<textarea aria-label="${t('留言', 'Message')}" data-field="message" rows="2" maxlength="160">${esc(value)}</textarea>`) +
      (state === 2
        ? status(
            t('模拟送达 1 次', 'Delivered once') +
              (stale ? t(' · 过期消息已自动发出。', ' · Stale text sent automatically.') : ' '),
            !stale,
          )
        : row(
            btn('toggle', online ? t('断开网络', 'Disconnect') : t('模拟重连', 'Reconnect')),
            state === 1
              ? btn('cancel', t('取消排队', 'Cancel queue'))
              : btn(
                  'send',
                  online && o ? t('确认发送', 'Confirm send') : t('发送', 'Send'),
                  'primary',
                  value.trim() ? '' : 'disabled',
                ),
          ) +
          info(
            state === 1
              ? t('排队中，重连后自动发送。', 'Queued. Will send on reconnect.')
              : !value.trim()
                ? t('需要输入内容', 'Enter a message')
                : attempted && !online
                  ? t(
                      '未发送，已保留草稿。重连后请再次确认。',
                      'Unsent. Draft kept. Confirm after reconnecting.',
                    )
                  : t('草稿 · 对方还没收到', 'Draft · No delivery yet'),
          )),
    (k) => {
      if (k === 'toggle') {
        online = !online
        if (state === 1 && online) {
          state = 2
          stale = !!c
        }
      } else if (k === 'cancel') state = 0
      else if (value.trim()) {
        state = online ? 2 : o ? 0 : 1
        attempted = !!o
      }
    },
    {
      input: (_, v, el) => {
        draft[c] = value = v
        const send = el.querySelector('[data-do=send]')
        if (send) send.disabled = !v.trim()
        const notice = el.querySelector('.receipt')
        if (notice)
          notice.textContent = v.trim()
            ? t('草稿 · 对方还没收到', 'Draft · No delivery yet')
            : t('需要输入内容', 'Enter a message')
      },
    },
  )
}
function sale(t, c, o) {
  let step = c,
    remind = false,
    attempted = false,
    won = false
  return fn(
    () =>
      headline(t('限时活动', 'Flash sale'), ['09:45', '10:00', '10:05'][step]) +
      `<div class="deal">${merch}<div><small>INK GOODS</small>${heading(t('随行杯', 'Travel cup'))}<strong>¥ 39</strong></div><span class="shop-timer">${[t('10:00 开售', 'Starts 10:00'), t('剩余 1 件', '1 left'), t('已售罄', 'Sold out')][step]}</span></div>` +
      progress(['09:45', '10:00', '10:05'], step) +
      row(
        btn('tick', t('推进时间', 'Advance time'), '', step === 2 ? 'disabled' : ''),
        btn(
          'act',
          !step && !o
            ? remind
              ? t('取消提醒', 'Cancel reminder')
              : t('设置提醒', 'Remind me')
            : step === 2
              ? t('已售罄', 'Sold out')
              : t('模拟购买', 'Simulate purchase'),
          'primary',
          step === 2 ? 'disabled' : '',
        ),
      ) +
      (won
        ? success(t('模拟购买成功，库存已更新。', 'Simulated purchase. Stock updated.'))
        : attempted
          ? info(t('开售前无法下单。', 'Too early to purchase.'), 'warn')
          : remind && step < 2
            ? info(
                step
                  ? t('开场提醒已触发，尚未购买。', 'Reminder fired. No purchase made.')
                  : t('已设置提醒，不会锁定库存。', 'Reminder set. Stock not reserved.'),
              )
            : ''),
    (k) => {
      attempted = false
      if (k === 'tick') step++
      else if (!step) {
        if (o) attempted = true
        else remind = !remind
      } else {
        step = 2
        won = true
      }
    },
  )
}
function membership(t, c, o) {
  let n = 2,
    reveal = false
  return fn(
    () => {
      const discount = Math.min(n, 6) * 4,
        net = discount - 18
      return (
        headline(t('月度会员', 'Monthly plan'), '¥18 / ' + t('月', 'mo')) +
        `<div class="member"><small>INK　/　PLUS</small><b>${t('本月可抵扣', 'Monthly discount')}　¥${discount}</b><span>${t('每次抵扣 ¥4，每月前 6 次适用。', '¥4 per visit for the first 6 visits.')}</span></div>` +
        row(
          t('每月使用次数', 'Visits per month'),
          tools(
            btn('minus', '−', '', !n ? 'disabled' : ''),
            heading(n),
            btn('plus', '+', '', n >= 9 ? 'disabled' : ''),
          ),
        ) +
        `<div class="uses">${Array.from({ length: 9 }, (_, i) => `<i class="stamp ${i === n - 1 ? 'new' : ''} ${i < n ? (i < 6 ? 'eligible' : 'over') : ''}"></i>`).join('')}</div>` +
        (o || reveal
          ? `<div class="net srow"><span>¥${discount} − ¥18</span><b>${(net < 0 ? '−' : '+') + '¥' + Math.abs(net)}</b></div>` +
            status(
              n > 6
                ? t('第 7 次起优惠不再增加。', 'No additional saving after six.')
                : net < 0
                  ? t('优惠还没有覆盖月费。', 'Still below break-even.')
                  : t('优惠已超过月费。', 'Discount exceeds the fee.'),
              net >= 0,
            )
          : btn('show', t('核对实际差额', 'Check net savings')))
      )
    },
    (k) => {
      if (k === 'plus') n++
      if (k === 'minus') n--
      reveal = k === 'show'
    },
  )
}
function services(t, c, o) {
  const people = [
    ['A', '4.6 · 85', 45, 140],
    ['B', '4.9 · 62', 210, 95],
    ['C', '4.8 · 37', 95, 120],
  ]
  let picked = null
  return fn(
    () =>
      headline(
        t('上门预约', 'Local service'),
        c ? t('周六均可预约', 'All free Sat') : t('限 120 分钟', 'Within 120 min'),
      ) +
      `<div class="provider">${[...people]
        .sort((a, b) => (o ? parseFloat(b[1]) - parseFloat(a[1]) : a[2] - b[2]))
        .map(
          ([key, rating, time, cost]) =>
            `<button class="pick ${picked === key ? 'picked' : ''}" data-do="${key}" aria-pressed="${picked === key}">${face(key)}<span><b>${t('师傅 ', 'Pro ')}${key}</b><small><i>★</i> ${rating}${t(' 评', ' reviews')}</small></span><span><b>${c ? t('周六 ', 'Sat ') + { A: '09:00', C: '11:00', B: '14:00' }[key] : time + ' min'}</b><small>¥${cost}</small></span></button>`,
        )
        .join('')}</div>` +
      (picked
        ? status(
            (!c && picked === 'B' ? t('超出时限', 'Too late') : t('时段可用', 'Available')) +
              ' · ' +
              picked +
              ' · ¥' +
              people.find((v) => v[0] === picked)[3],
            c || picked !== 'B',
          )
        : info(t('选择候选人核对时段与费用。', 'Choose a provider to check availability.'))),
    (k) => (picked = k),
  )
}
export const scenarios = {
  parts,
  approval,
  gaps,
  access,
  edit,
  export: report,
  pickup,
  search,
  inbox,
  feed,
  empty,
  hotel,
  plate,
  offline,
  sale,
  membership,
  services,
}
