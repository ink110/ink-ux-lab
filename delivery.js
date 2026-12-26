import { esc } from './sim-ui.js'

const system = {
  add: () => ['', '', '', '0'],
  init: (t, s) => ({
    scope: s ? t('商家后台 · 订单与售后 v3', 'Merchant portal · orders and support v3') : '',
    rows: s
      ? [
          [t('按钮', 'Button'), 80, 52, 3],
          [t('金额输入', 'Price input'), 30, 6, 4],
          [t('日期选择', 'Date picker'), 22, 18, 2],
        ]
      : [system.add()],
  }),
  view: ({ d, t, grid, list, number, bar, callout, field: f, stat, hint }) => {
    const cols = t(
      ['组件', '总实例', '标准实例', '合理例外', '可替换', '复用率'],
      ['Component', 'Total', 'Standard', 'Exceptions', 'Replaceable', 'Reuse'],
    )
    const edit =
      f('scope', t('版本与审计范围', 'Release and scope')) +
      list(
        cols[0],
        (g) => g(0, cols[0]) + grid(...cols.slice(1, 4).map((x, i) => g(i + 1, x, 'number'))),
      )
    if (
      !d.rows.length ||
      d.rows.some(
        ([k, n, a, e]) =>
          !k.trim() || [n, a, e].some((v) => !number(v) || !Number.isInteger(+v)) || +a + +e > +n,
      )
    )
      return {
        edit,
        html: callout(
          t(
            '填写组件名和非负整数，标准实例与例外之和不能超过总数。',
            'Enter names and whole counts. Standard plus exceptions cannot exceed total.',
          ),
          true,
        ),
        invalid: true,
      }
    const ratio = (a, n) => (n ? +((a * 100) / n).toFixed(1) + '%' : '—')
    let all = 0,
      used = 0
    const data = d.rows
      .map(([k, n, a, e]) => {
        all += n - e
        used += +a
        return [k, n, a, e, n - e - a, ratio(a, n - e)]
      })
      .sort((a, b) => b[4] - a[4])
    const note = t(
      '复用率 = 标准实例 ÷（总实例 − 合理例外）。按实例加权，可复用数为零时不计算。',
      'Reuse = standard / (total − exceptions). Weighted by eligible instances. No rate for a zero denominator.',
    )
    const summary = d.scope + ' · ' + used + ' / ' + all + ' · ' + ratio(used, all)
    return {
      edit,
      note,
      summary,
      rows: [cols, ...data],
      html:
        stat(
          [ratio(used, all), cols[5]],
          [all - used, cols[4]],
          [all, t('可复用总数', 'Eligible')],
        ) +
        data
          .map((r) =>
            bar(
              r[0],
              r[5],
              (r[2] * 100) / (r[1] - r[3] || 1),
              cols[4] + ' ' + r[4] + ' · ' + cols[3] + ' ' + r[3],
            ),
          )
          .join('') +
        hint(note),
    }
  },
}
const events = {
  add: () => ['', 0, '', '', ''],
  init: (t, s) => ({
    question: s
      ? t('点击领取后有多少人真正领到券？', 'How many claimers actually receive a coupon?')
      : '',
    unit: s ? t('同一活动周期按匿名账号去重', 'Unique anonymous accounts per campaign') : '',
    rows: s
      ? [
          [
            'coupon_view',
            0,
            t('卡片可见超过 1 秒', 'Card visible for 1s'),
            'campaign_id',
            t('单次页面访问只报一次', 'Once per page view'),
          ],
          [
            'coupon_click',
            1,
            t('点击领取', 'Claim tapped'),
            'campaign_id, entry',
            t('忽略连续点击', 'Ignore repeat taps'),
          ],
          [
            'coupon_result',
            2,
            t('服务端返回领取结果', 'Server confirms claim outcome'),
            'campaign_id, result_code',
            t('同一次请求只记最终结果', 'One final result per request'),
          ],
        ]
      : [events.add()],
  }),
  view: ({ t, d, list, field: f, grid, stat, callout, hint }) => {
    const labels = t(
      ['事件标识', '类型', '触发条件', '必要属性', '去重规则'],
      ['Event key', 'Type', 'Trigger', 'Properties', 'Deduplication'],
    )
    const types = t(['曝光', '操作', '结果'], ['Exposure', 'Action', 'Outcome'])
    const edit =
      f('question', t('要验证的问题', 'Question')) +
      f('unit', t('人数口径与周期', 'Counting rule and window')) +
      list(
        t('事件', 'Event'),
        (g) =>
          grid(g(0, labels[0]), g(1, labels[1], types)) +
          g(2, labels[2]) +
          g(3, labels[3]) +
          g(4, labels[4]),
      )
    const names = d.rows.map((r) => r[0].trim().toLowerCase())
    let count = 0
    const rows = [labels.concat(t('待修正', 'Checks'))]
    const flow = d.rows
      .map(([key, k, when, params, once], i) => {
        const errors = []
        if (!/^[a-z][a-z0-9_]*$/.test(key))
          errors.push(
            t(
              '用小写字母开头，只含小写字母、数字或下划线',
              'Start with a–z and use a–z, digits or underscores',
            ),
          )
        if (key && names.indexOf(names[i]) !== names.lastIndexOf(names[i]))
          errors.push(t('事件名重复', 'Duplicate key'))
        if (!when.trim()) errors.push(t('补充触发条件', 'Missing trigger'))
        if (!once.trim()) errors.push(t('补充去重规则', 'Missing deduplication'))
        if (/邮箱|电话|手机号|姓名|email|phone|password/i.test(params))
          errors.push(t('复核敏感属性', 'Review sensitive fields'))
        if (errors.length) count++
        const row = [key, types[k], when, params, once, errors.join(' · ')]
        rows.push(row)
        return (
          `<section><h4>${i + 1} · ${types[k]} <code>${esc(key || '—')}</code></h4>${[when, params, once].map((v, n) => `<div class="event-row"><span>${labels[n + 2]}</span><div>${esc(v || '—')}</div></div>`).join('')}</section>` +
          (errors.length ? callout(row[5], true) : '')
        )
      })
      .join('')
    const gap = types.filter((_, i) => !d.rows.some((r) => +r[1] === i))
    const note = gap.length
      ? t('请核对是否需要这些类型 · ', 'Consider missing types · ') + gap.join(' / ')
      : t(
          '联调时验证曝光、快速连点、失败重试与最终回执的次数。',
          'Verify counts for exposure, repeated taps, retry and final outcome.',
        )
    return {
      edit,
      rows,
      summary: d.question + '\n' + d.unit,
      note,
      invalid: !rows[1],
      html:
        stat([d.rows.length, t('事件', 'Events')], [count, t('需复核', 'Review')]) +
        callout(note, !!gap.length) +
        flow +
        hint(
          t(
            '命名采用本表约定。此处只生成方案，不会采集事件。',
            'Uses this worksheet’s naming convention. No events are collected.',
          ),
        ),
    }
  },
}

const conditions = [
  [
    'base',
    '首次进入，数据未返回',
    'First load pending',
    '保留页面标题，显示加载状态，避免误显示为空。',
    'Keep the title and show loading instead of empty content.',
  ],
  [
    'base',
    '请求失败或断网',
    'Offline or request failed',
    '交代失败，保留上下文，提供重试入口。',
    'Explain failure, keep context and offer retry.',
  ],
  [
    'base',
    '加载成功',
    'Successful load',
    '显示最新内容和下一步操作，移除加载提示。',
    'Show current data and next actions. Remove loading indicators.',
  ],
  [
    'filter',
    '首次使用，没有记录',
    'No records yet',
    '解释此处会出现什么，提供创建第一条的入口。',
    'Explain what belongs here and offer a first action.',
  ],
  [
    'filter',
    '筛选后没有匹配',
    'No filter matches',
    '保留条件，允许清除筛选并回到全部结果。',
    'Keep criteria visible. Offer a route back to all records.',
  ],
  [
    'filter',
    '上次查询晚于新查询返回',
    'Older response arrives late',
    '保留最新筛选条件对应的结果，忽略过期请求。',
    'Keep results for the latest filter and ignore the stale response.',
  ],
  [
    'write',
    '必填项缺失或格式错误',
    'Invalid field',
    '定位到出错字段，说明修复办法，保留其他输入。',
    'Focus the field, show a remedy and preserve other inputs.',
  ],
  [
    'write',
    '连续提交两次',
    'Double submission',
    '处理中显示进度，重复提交只生成一笔结果。',
    'Show progress and produce only one result for repeated submission.',
  ],
  [
    'write',
    '提交后超时，结果未知',
    'Timeout after submit',
    '先查原请求状态，再决定是否重试，避免重复写入。',
    'Reconcile the original request before offering another write.',
  ],
  [
    'write',
    '有未保存修改时离开',
    'Leave with unsaved work',
    '说明哪些修改会丢失，允许继续编辑。',
    'Identify unsaved work and offer continued editing.',
  ],
  [
    'auth',
    '权限不足或授权过期',
    'Access unavailable or expired',
    '隐藏受限数据，说明原因及可用的申请或返回路径。',
    'Remove restricted data. Explain the request or return path.',
  ],
  [
    'upload',
    '文件格式或大小超限',
    'Unsupported file type or size',
    '列出允许格式与大小，允许重新选择，保留其他文件。',
    'List supported formats and size. Allow replacement without clearing other files.',
  ],
  [
    'upload',
    '传输中断或部分失败',
    'Partial or interrupted transfer',
    '分列成功与失败项，只重试失败文件。',
    'Separate successes and retry only failed files.',
  ],
  [
    'delete',
    '触发不可逆操作',
    'Irreversible action',
    '确认受影响对象与后果，取消后不改变数据。',
    'Confirm affected objects and consequences. Cancellation changes nothing.',
  ],
]
const states = {
  init: (t, s) => {
    const d = {
      task: s ? t('订单中心 · 批量导入', 'Orders · bulk import') : '',
      filter: s,
      auth: s,
      write: s,
      upload: s,
      delete: false,
    }
    conditions.forEach((r, i) => {
      d['case' + i] = t(r[3], r[4])
      d['ok' + i] = s && i < 2
    })
    return d
  },
  view: ({ t, d, field: f, grid, hint, stat, bar, callout }) => {
    const switches = ['filter', 'write', 'auth', 'upload', 'delete']
    const labels = t(
      ['列表与筛选', '编辑与提交', '权限控制', '文件上传', '不可逆操作'],
      ['List and filters', 'Edit and submit', 'Permissions', 'Upload', 'Irreversible action'],
    )
    let edit =
      f('task', t('页面与核心任务', 'Page and task')) +
      grid(...switches.map((k, i) => f(k, labels[i], 'check'))) +
      hint(
        t(
          '下方是可编辑的验收条件。请实际检查后再勾选。',
          'Adapt each expectation and check it only after a test.',
        ),
      )
    const rows = [
      t(
        ['任务', '触发条件', '预期表现与恢复', '状态'],
        ['Task', 'Trigger', 'Expected behavior and recovery', 'Status'],
      ),
    ]
    let missing = [],
      complete = 0
    conditions.forEach(([key, zh, en], i) => {
      if (key !== 'base' && !d[key]) return
      const trigger = t(zh, en),
        done = d['ok' + i] && d['case' + i].trim()
      edit += `<div class="kit-card">${f('case' + i, trigger, 'area', 2)}${f('ok' + i, t('已验证', 'Verified'), 'check')}</div>`
      if (done) complete++
      else missing.push([i, trigger])
      rows.push([
        d.task,
        trigger,
        d['case' + i],
        done ? t('已验证', 'Verified') : t('待验证', 'Pending'),
      ])
    })
    const n = rows.length - 1,
      summary = d.task + ' · ' + complete + '/' + n + ' ' + t('项已验证', 'verified')
    return {
      edit,
      summary,
      rows,
      html:
        stat([n, t('验收用例', 'Cases')], [missing.length, t('待验证', 'Pending')]) +
        bar(d.task || t('本页', 'This page'), complete + '/' + n, (complete * 100) / n) +
        (missing.length
          ? `<ol class="open-cases">${missing.map(([i, x]) => `<li><button data-kit="locate:${i}">${x} ↗</button></li>`).join('')}</ol>`
          : callout(
              t(
                '当前范围全部勾选，请复核有无业务特有分支。',
                'All checked for this scope. Review any product-specific branches.',
              ),
            )),
    }
  },
}
const roles = {
  init: (t, s) => ({
    scope: s ? t('华东区域 · 订单数据', 'East region · orders') : '',
    roles: s ? '3' : '2',
    actions: s ? '4' : '2',
    ...Object.fromEntries(
      t(['访客', '运营', '主管'], ['Guest', 'Operator', 'Manager']).map((x, i) => [
        'r' + i,
        s ? x : '',
      ]),
    ),
    ...Object.fromEntries(
      t(['查看', '编辑', '导出', '审批'], ['View', 'Edit', 'Export', 'Approve']).map((x, i) => [
        'a' + i,
        s ? x : '',
      ]),
    ),
    cells: s
      ? [
          [1, 3, 3, 3],
          [1, 1, 2, 3],
          [1, 1, 1, 0],
        ]
      : [],
  }),
  view: ({ t, d, field: f, button, grid, stat, hint, callout }) => {
    const opts = t(['待定', '允许', '申请', '禁止'], ['TBD', 'Allow', 'Request', 'Deny'])
    const a = t('操作', 'Action'),
      r = t('角色', 'Role')
    const names = (key, n, label) =>
      Array.from({ length: +n }, (_, i) => d[key + i]?.trim() || label + ' ' + (i + 1))
    const actors = names('r', d.roles, r),
      actions = names('a', d.actions, a)
    const namesEditor = (arr, key, label) =>
      `<div class="srow"><h4>${label}</h4><div class="row">${button('less', '−', 'sbtn', `data-family="${key}" aria-label="${t('减少', 'Remove ') + label}" ${arr.length === 1 ? 'disabled' : ''}`)}${button('more', '+', 'sbtn', `data-family="${key}" aria-label="${t('添加', 'Add ') + label}" ${arr.length === 10 ? 'disabled' : ''}`)}</div></div>` +
      grid(...arr.map((_, i) => f(key + i, label + ' ' + (i + 1))))
    const edit =
      f('scope', t('适用数据范围', 'Data scope')) +
      namesEditor(actors, 'r', r) +
      namesEditor(actions, 'a', a) +
      hint(
        t(
          '在右侧或下方矩阵点按单元格，依次切换待定、允许、申请、禁止。缩减时只隐藏末项。',
          'Tap a cell in the output to cycle through permissions. Minus hides the last item.',
        ),
      )
    let missing = 0
    const owners = actions.map(() => 0),
      rows = [[r, ...actions]]
    const body = actors
      .map((actor, i) => {
        const row = [actor]
        const txt = actions
          .map((name, j) => {
            const n = d.cells[i]?.[j] || 0
            if (!n) missing++
            if (n === 1) owners[j]++
            row.push(opts[n])
            return `<td>${button('cycle:' + i + '-' + j, opts[n], 'perm p' + n, `aria-label="${esc(actor + ' · ' + name + ' · ' + opts[n])}"`)}</td>`
          })
          .join('')
        rows.push(row)
        return `<tr><th scope="row">${esc(actor)}</th>${txt}</tr>`
      })
      .join('')
    const dup = [actors, actions].some((list) => new Set(list).size !== list.length)
    const none = actions.filter((_, i) => !owners[i])
    const note = none.length
      ? t('尚无人可直接执行 · ', 'No direct executor · ') + none.join(' / ')
      : t('每个操作至少有一个可执行角色。', 'Every action has an executor.')
    const summary = d.scope + ' · ' + missing + t(' 格待定', ' undecided')
    const html =
      stat([actors.length * actions.length, t('权限格', 'Cells')], [missing, opts[0]]) +
      hint(t('点按切换权限 · 可横向滚动', 'Tap to cycle · Scroll horizontally')) +
      `<div class="matrix-scroll"><table class="permissions"><thead><tr><th>${r}</th>${actions.map((name) => `<th scope="col">${esc(name)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>` +
      callout(note, !!none.length) +
      (dup
        ? callout(
            t(
              '角色名或操作名重复，请区分后导出。',
              'Disambiguate duplicate roles or actions before export.',
            ),
            true,
          )
        : '') +
      hint(
        t(
          '仅供界面设计评审，实际权限由服务端校验。',
          'For interface review only. Enforce permissions on the server.',
        ),
      )
    function resize(key, n) {
      const k = key === 'r' ? 'roles' : 'actions'
      d[k] = +d[k] + n
    }
    return {
      edit,
      summary,
      note,
      rows,
      html,
      invalid: dup,
      actions: {
        cycle: (value) => {
          const [i, j] = value.split('-')
          d.cells[i] ??= []
          d.cells[i][j] = ((d.cells[i][j] || 0) + 1) % 4
        },
        less: (key) => resize(key, -1),
        more: (key) => resize(key, 1),
      },
    }
  },
}
export const delivery = { states, roles, events, system }
