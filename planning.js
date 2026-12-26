import { esc } from './sim-ui.js'
const pct = (x) => +(x * 100).toFixed(1) + '%'
const lines = (s) =>
  s
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean)
const brief = {
  init: (t, s) => ({
    request: s ? t('给工作台加一张大屏，明天要。', 'Add a dashboard by tomorrow.') : '',
    who: s ? t('夜班调度员交接班时', 'Night dispatchers at shift handover') : '',
    pain: s ? t('要在三张表里核对待派订单', 'Check three tables for unassigned orders') : '',
    evidence: s ? t('交接班回放中有两次漏单', 'Two missed orders in shift recordings') : '',
    goal: '',
    scope: s
      ? t('先覆盖未派单，暂不跟踪在途订单', 'Unassigned orders only. Exclude in-transit work.')
      : '',
    owner: '',
    when: '',
  }),
  view: ({ t, d, field: f, stat, block, callout }) => {
    const items = [
      [
        'request',
        t('需求方原话', 'Original request'),
        t('这次希望交付什么？', 'What deliverable do you expect?'),
      ],
      [
        'who',
        t('目标角色与使用场景', 'Audience and context'),
        t('谁在什么情况下使用？', 'Who needs this and when?'),
      ],
      [
        'pain',
        t('当前阻碍', 'Current friction'),
        t('现在怎么完成任务，卡在哪一步？', 'How does the task work today? Where does it break?'),
      ],
      [
        'evidence',
        t('已有证据', 'Evidence'),
        t('能否看一条脱敏工单或一次操作回放？', 'Can we see a redacted ticket or session replay?'),
      ],
      [
        'goal',
        t('预期变化与验收指标', 'Target & acceptance metric'),
        t(
          '用什么指标判断改善，基线和目标各是多少？',
          'What baseline and target would show improvement?',
        ),
      ],
      [
        'scope',
        t('本次包含和暂不包含', 'In and out of scope'),
        t('本次必须包含和可以推迟的分别是什么？', 'What must ship now and what can wait?'),
      ],
      [
        'owner',
        t('最终确认人', 'Decision owner'),
        t('谁能确认取舍并验收？', 'Who can approve trade-offs and sign off?'),
      ],
      [
        'when',
        t('确认时间与交付节点', 'Decision and delivery dates'),
        t('什么时候确认范围，最晚何时交付？', 'When is scope agreed and when is delivery due?'),
      ],
    ]
    const open = items.filter(([k]) => !d[k].trim()),
      info = items
        .filter(([k]) => d[k].trim())
        .map(([k, l]) => l + ' · ' + d[k])
        .join('\n')
    const ask = open.map((a, i) => i + 1 + '. ' + a[2]).join('\n')
    const message = [
      t(
        '我整理了一下这次需求，请核对我的理解。',
        'Here is my understanding. Please check the following.',
      ),
      info,
      open.length
        ? t('还想确认以下问题。', 'I still need to confirm the following.')
        : t(
            '请确认范围和验收标准，我会据此比较方案。',
            'Please confirm the scope and acceptance criteria so I can compare options.',
          ),
      ask,
    ]
      .filter(Boolean)
      .join('\n\n')
    return {
      edit: items.map(([k, l], i) => f(k, l, i < 6 ? 'area' : '', i < 6 ? 2 : '')).join(''),
      html:
        stat(
          [items.length - open.length + '/8', t('已填写', 'Filled')],
          [open.length, t('待追问', 'Open')],
        ) +
        callout(
          t(
            '指定方案先作为候选，填写完成不等于已经达成共识。',
            'Treat requested solutions as candidates. A filled field is not sign-off.',
          ),
        ) +
        block(t('给需求方的确认消息', 'Message for the requester'), message),
      summary: message,
    }
  },
}
const priority = {
  add: () => ['', '', '1', '80', ''],
  init: (t, s) => ({
    cap: s ? '10' : '',
    period: s ? t('下个自然月 · 去重账号', 'Next month · unique accounts') : '',
    rows: s
      ? [
          [t('保存筛选', 'Save filters'), 600, 1, 80, 4],
          [t('批量导出', 'Bulk export'), 320, 2, 50, 8],
          [t('失败重试', 'Retry errors'), 250, 3, 90, 5],
        ]
      : [priority.add()],
  }),
  view: ({ t, d, field: f, list, grid, stat, number, callout, hint, bar }) => {
    const labels = t(
      ['需求', '人数', '影响', '把握度 %', '成本 · 人天'],
      ['Item', 'Reach', 'Impact', 'Confidence %', 'Person-days'],
    )
    const edit =
      f('period', t('覆盖周期与统计口径', 'Period and unit')) +
      f('cap', t('本期可用人天', 'Capacity in person-days'), 'number') +
      hint(
        t(
          '影响建议用 0.25、0.5、1、2、3 表示从极小到极大。',
          'Suggested impact values from minimal to massive: 0.25, 0.5, 1, 2, 3.',
        ),
      ) +
      list(
        labels[0],
        (g) => g(0, labels[0]) + grid(...labels.slice(1).map((l, i) => g(i + 1, l, 'number'))),
      )
    const note = t(
      'RICE = 人数 × 影响 × 把握度百分比 ÷ 人天。按分数从高到低试排，剩余人天不够时跳过。',
      'RICE = reach × impact × confidence fraction ÷ person-days. Fill in descending order and skip over-budget work.',
    )
    if (
      !number(d.cap) ||
      !d.rows.length ||
      d.rows.some(
        ([n, r, i, c, e]) =>
          !n.trim() ||
          !number(r) ||
          !Number.isInteger(+r) ||
          !number(i, 0, 3) ||
          !number(c, 0, 100) ||
          !number(e, 0.01),
      )
    )
      return {
        edit,
        invalid: true,
        html: callout(
          t(
            '请填写容量、需求名、非负整数人数、0–3 的影响、0–100 的把握度，成本至少 0.01 人天。',
            'Supply capacity, name, whole reach, impact 0–3, confidence 0–100 and at least 0.01 days.',
          ),
          true,
        ),
      }
    let free = +d.cap
    const sorted = d.rows
      .map((r) => ({ r, score: (r[1] * r[2] * r[3]) / 100 / r[4] }))
      .sort((a, b) => b.score - a.score)
    const rows = [labels.concat(['RICE', t('建议', 'Plan')])]
    let chart = ''
    for (const { r, score } of sorted) {
      const fits = free + 1e-9 >= r[4] && score > 0
      if (fits) free -= r[4]
      const plan = fits ? t('本期', 'Include') : t('暂缓', 'Defer')
      rows.push([...r, +score.toFixed(3), plan])
      chart += bar(
        r[0],
        +score.toFixed(2),
        (100 * score) / (sorted[0].score || 1),
        plan + ' · ' + r[4] + t(' 人天', ' days'),
      )
    }
    const summary =
      d.period +
      ' · ' +
      t('容量 ', 'Capacity ') +
      d.cap +
      t(' 人天，剩余 ', ' days, remaining ') +
      +free.toFixed(3)
    return {
      edit,
      rows,
      summary,
      note,
      html:
        stat(
          [+(d.cap - free).toFixed(3), t('已排人天', 'Planned days')],
          [+free.toFixed(3), t('剩余人天', 'Days left')],
        ) +
        chart +
        hint(note) +
        '<a class="textbtn" target="_blank" rel="noopener" href="https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/">Intercom · RICE ↗</a>',
    }
  },
}
const iso = (x) => x.toISOString().slice(0, 10)
const schedule = {
  add: () => ['', '', 1],
  init: (t, s) => ({
    start: s ? '2026-06-01' : '',
    hours: '6',
    off: '',
    rows: s
      ? [
          [t('流程设计', 'Flows'), 12, 0],
          [t('评审与调整', 'Reviews'), 5, 0],
          [t('开发验收', 'QA'), 4, 0],
          [t('新增导出', 'New export'), 10, 1],
        ]
      : [['', '', 0]],
  }),
  view: ({ d, t, grid, field: f, list, hint, stat, bar, callout, block, number }) => {
    const labels = t(['工作项', '工时', '范围'], ['Task', 'Hours', 'Scope']),
      mode = t(['原计划', '追加', '暂缓原任务'], ['Baseline', 'Added', 'Defer original'])
    const edit =
      grid(
        f('start', t('开始日', 'Start date'), 'date'),
        f('hours', t('每天可用小时', 'Hours per day'), 'number'),
      ) +
      f('off', t('另行休息日 · YYYY-MM-DD，逗号分隔', 'Days off · YYYY-MM-DD, comma separated')) +
      list(
        labels[0],
        (g) => g(0, labels[0]) + grid(g(1, labels[1], 'number'), g(2, labels[2], mode)),
      )
    const days = d.off.split(/[\s,，]+/).filter(Boolean)
    const note = t(
      '按单人顺序执行，跳过周六、周日与填入的休息日。首日可用，未计调休补班。',
      'One person, sequential work. Includes start day and skips weekends and entered days off. No makeup workdays.',
    )
    if (
      !/^\d{4}-\d\d-\d\d$/.test(d.start) ||
      !number(d.hours, 1, 24) ||
      !d.rows.length ||
      d.rows.some(([n, h]) => !n.trim() || !number(h, 0.01, 1000)) ||
      days.some(
        (x) =>
          !/^\d{4}-\d\d-\d\d$/.test(x) || !Number.isFinite(Date.parse(x)) || iso(new Date(x)) !== x,
      )
    )
      return {
        edit,
        html: callout(
          t(
            '请核对日期、每天工时（1–24）、任务名称和每项用时（0.01–1000）。',
            'Check dates, daily hours (1–24), task names and hours (0.01–1000).',
          ),
          true,
        ),
        invalid: true,
      }
    const off = new Set(days),
      dates = [],
      dt = new Date(d.start)
    function finish(h) {
      const n = Math.ceil(h / d.hours - 1e-10)
      if (!n) return '—'
      while (dates.length < n) {
        if (dt.getUTCDay() % 6 && !off.has(iso(dt))) dates.push(iso(dt))
        dt.setUTCDate(dt.getUTCDate() + 1)
      }
      return dates[n - 1]
    }
    let old = 0,
      now = 0
    const rows = [labels.concat(t(['原完成日', '新完成日'], ['Before', 'After']))]
    for (const [name, h, k] of d.rows) {
      if (+k !== 1) old += +h
      if (+k !== 2) now += +h
      rows.push([name, h, mode[k], +k === 1 ? '—' : finish(old), +k === 2 ? '—' : finish(now)])
    }
    const delta = Math.ceil(now / d.hours - 1e-10) - Math.ceil(old / d.hours - 1e-10)
    const summary =
      d.start +
      ' · ' +
      d.hours +
      t(' 小时/天', ' h/day') +
      ' · ' +
      finish(old) +
      ' → ' +
      finish(now) +
      ' · ' +
      (delta > 0 ? '+' : '') +
      delta +
      t(' 个工作日', ' workdays') +
      (days.length ? ' · ' + t('休息日 ', 'Days off ') + days.join(', ') : '')
    return {
      edit,
      rows,
      note,
      summary,
      html:
        stat([finish(old), t('原交付日', 'Baseline')], [finish(now), t('新交付日', 'Revised')]) +
        callout(summary, delta > 0) +
        bar(t('原计划', 'Before'), +old.toFixed(2) + ' h', (old / Math.max(old, now)) * 100) +
        bar(t('调整后', 'After'), +now.toFixed(2) + ' h', (now / Math.max(old, now)) * 100) +
        block(
          t('逐项完成日', 'Finish by task'),
          rows
            .slice(1)
            .map((r) => r[0] + ' · ' + r[3] + ' → ' + r[4])
            .join('\n'),
        ) +
        hint(note),
    }
  },
}

const decisions = {
  add: () => ['', 0, '', '', ''],
  init: (t, s) => ({
    topic: s ? t('缩短新用户开通时间', 'Reduce time to activation') : '',
    rows: s
      ? [
          [
            t('运营希望首屏先放活动', 'Marketing wants a campaign first'),
            0,
            t('需补充转化数据', 'Need conversion evidence'),
            t('运营', 'Marketing'),
            '2026-06-05',
          ],
          [
            t('保留快速开通', 'Keep quick setup'),
            1,
            t('首次操作回放发现入口难找', 'New users struggled to find setup'),
            t('设计', 'Design'),
            '',
          ],
        ]
      : [decisions.add()],
  }),
  view: ({ t, d, grid, field: f, list, stat, callout, block }) => {
    const labels = t(
      ['反馈原话', '处理', '依据与下一步', '负责人', '复核日'],
      ['Feedback', 'Decision', 'Reason and next step', 'Owner', 'Review date'],
    )
    const options = t(
      ['待验证', '采纳', '不采纳', '下期再议'],
      ['Investigate', 'Accept', 'Decline', 'Defer'],
    )
    const edit =
      f('topic', t('本次评审目标', 'Review objective')) +
      list(
        labels[0],
        (g) =>
          g(0, labels[0], 'area', 2) +
          grid(g(1, labels[1], options), g(3, labels[3])) +
          g(2, labels[2], 'area', 2) +
          g(4, labels[4], 'date'),
      )
    let pending = 0,
      gaps = 0
    const rows = [labels.concat(t('还缺', 'Missing'))]
    const output = d.rows
      .map((r) => {
        const open = +r[1] === 0 || +r[1] === 3
        if (open) pending++
        const missing = [0, 2, ...(open ? [3, 4] : [])]
          .filter((i) => !r[i].trim())
          .map((i) => labels[i])
        if (missing.length) gaps++
        const row = [r[0], options[r[1]], ...r.slice(2), missing.join(' / ')]
        rows.push(row)
        return (
          block(row[1] + ' · ' + row[0], row.slice(2, 5).filter(Boolean).join(' · ')) +
          (missing.length ? callout(t('请补充 ', 'Supply ') + row[5], true) : '')
        )
      })
      .join('')
    const summary =
      d.topic + ' · ' + pending + t(' 项待定，', ' open, ') + gaps + t(' 项信息不全', ' incomplete')
    return {
      edit,
      rows,
      summary,
      html: stat([pending, t('待跟进', 'Follow up')], [gaps, t('信息不全', 'Incomplete')]) + output,
      invalid: !d.rows.length,
    }
  },
}
const voices = {
  add: () => ['', ''],
  init: (t, s) => ({
    text: s
      ? t(
          '导出后一直转圈\n订单找不到了\n一直转圈，最后导出失败\n导出后一直转圈\n订单筛选没有结果\n页面里的文字太小',
          'Export keeps spinning\nMissing order\nSpinning then export failed\nExport keeps spinning\nOrder filter shows nothing\nText too small',
        )
      : '',
    dedup: true,
    rows: s
      ? t(
          [
            ['等待', '转圈,加载,慢'],
            ['导出', '导出,下载'],
            ['查找', '找不到,筛选'],
          ],
          [
            ['Waiting', 'spinning,slow'],
            ['Export', 'export,download'],
            ['Discovery', 'missing,filter'],
          ],
        )
      : [voices.add()],
  }),
  view: ({ d, t, field: f, list, stat, bar, hint, callout, block }) => {
    const edit =
      f('text', t('脱敏反馈 · 每行一条', 'Redacted tickets · one per line'), 'area', 7) +
      f('dedup', t('首尾去空格后合并相同原文', 'Merge identical trimmed messages'), 'check') +
      list(
        t('主题', 'Theme'),
        (g) =>
          g(0, t('主题名', 'Name')) + g(1, t('关键词 · 逗号分隔', 'Keywords · comma separated')),
        20,
      )
    const all = lines(d.text),
      unique = [...new Set(all)],
      items = d.dedup ? unique : all
    const rules = d.rows.map(([name, s]) => ({
      name: name.trim(),
      keys: s
        .toLowerCase()
        .split(/[,，、;；]/)
        .map((x) => x.trim())
        .filter(Boolean),
      n: 0,
    }))
    if (
      !items.length ||
      !rules.length ||
      rules.some((r) => !r.name || !r.keys.length) ||
      new Set(rules.map((r) => r.name)).size !== rules.length
    )
      return {
        edit,
        html: callout(
          t(
            '请输入反馈和关键词，不同主题请分别命名。',
            'Supply tickets, keywords and unique theme names.',
          ),
          true,
        ),
        invalid: true,
      }
    const misses = [],
      multi = [],
      summaryRows = []
    const rows = [t(['原文', '命中主题', '关键词'], ['Ticket', 'Themes', 'Keywords'])]
    for (const x of items) {
      const lower = x.toLowerCase(),
        tags = [],
        matched = []
      for (const rule of rules) {
        const hits = rule.keys.filter((k) => lower.includes(k))
        if (hits.length) {
          tags.push(rule.name)
          matched.push(...hits)
          rule.n++
        }
      }
      if (!tags.length) misses.push(x)
      if (tags.length > 1) multi.push(x)
      rows.push([x, tags.join(' / ') || t('未归类', 'Unmatched'), matched.join(' / ')])
    }
    const note = t(
      '按子串匹配，不区分大小写。允许多类命中，百分比之和可能超过 100%。',
      'Case-insensitive substring matches. Overlapping shares can exceed 100%.',
    )
    const chart = rules
      .sort((a, b) => b.n - a.n)
      .map((r) => {
        const label = r.n + ' · ' + pct(r.n / items.length)
        summaryRows.push(r.name + ' ' + label)
        return bar(r.name, label, (100 * r.n) / items.length)
      })
      .join('')
    const summary =
      all.length +
      t(' 条原文，计入 ', ' tickets, counted ') +
      items.length +
      ' · ' +
      t('交叉命中 ', 'Multiple ') +
      multi.length +
      ' · ' +
      t('未归类 ', 'Unmatched ') +
      misses.length +
      '\n' +
      summaryRows.join('\n')
    return {
      edit,
      rows,
      summary,
      note,
      html:
        stat(
          [items.length, t('计入条数', 'Counted')],
          [all.length - unique.length, t('重复原文', 'Duplicates')],
          [multi.length, t('交叉命中', 'Overlap')],
        ) +
        chart +
        hint(note) +
        block(t('未归类', 'Unmatched') + ' · ' + misses.length, misses.slice(0, 5).join('\n')) +
        block(
          t('多类命中', 'Multiple themes') + ' · ' + multi.length,
          multi.slice(0, 5).join('\n'),
        ) +
        hint(
          t(
            '各显示前 5 条。导出可查看全部原文和命中词。',
            'First five per group. Export for all matches.',
          ),
        ),
    }
  },
}
const usability = {
  add: () => ['', 0, '', ''],
  init: (t, s) => ({
    task: s ? t('在订单中心找到上月发票并下载', 'Download last month’s invoice') : '',
    finish: s ? t('打开正确月份的文件', 'Open the file for the correct month') : '',
    rows: s
      ? [
          ['P01', 1, 24, ''],
          ['P02', 2, 46, t('提示切换月份', 'Hint about date filter')],
          ['P03', 3, 62, t('误入报表', 'Opened reports')],
          ['P04', 1, 30, ''],
        ]
      : [usability.add()],
  }),
  tick(d, $) {
    const node = $('.elapsed')
    if (node && d.running) node.textContent = Math.floor((Date.now() - d.running) / 1000) + ' s'
  },
  view: ({ t, d, field: f, button, list, grid, number, callout, stat, block, hint, bar }) => {
    const labels = t(
      ['匿名编号', '结果', '秒数', '观察记录'],
      ['Participant ID', 'Outcome', 'Seconds', 'Observation'],
    )
    const options = t(
      ['未记录', '独立完成', '提示后完成', '未完成'],
      ['Pending', 'Unaided', 'Assisted', 'Failed'],
    )
    const edit =
      f('task', t('测试任务', 'Task')) +
      f('finish', t('成功标准', 'Finish line')) +
      `<div class="srow"><b class="elapsed">${d.running ? Math.floor((Date.now() - d.running) / 1000) : 0} s</b>${button('clock', d.running ? t('结束并记录一次', 'Stop and log attempt') : t('开始一次计时', 'Time an attempt'), 'sbtn primary')}</div>` +
      list(
        t('尝试', 'Attempt'),
        (g) =>
          grid(g(0, labels[0]), g(1, labels[1], options)) +
          g(2, labels[2], 'number') +
          g(3, labels[3], 'area', 2),
        100,
      )
    const actions = {
      clock: () => {
        if (!d.running) {
          d.running = Date.now()
          return
        }
        const elapsed = Math.max(1, Math.round((Date.now() - d.running) / 1000))
        const r = d.rows.find((r) => !+r[1] && !r[2]) || usability.add()
        if (!d.rows.includes(r)) d.rows.push(r)
        if (!r[0]) {
          let i = 1
          while (d.rows.some((x) => x[0] === 'P' + i)) i++
          r[0] = 'P' + i
        }
        r[2] = elapsed
        d.running = 0
      },
    }
    const done = d.rows.filter((r) => +r[1])
    const ids = done.map((r) => r[0].trim())
    if (done.some((r) => !r[0].trim() || !number(r[2], 0.01)) || new Set(ids).size !== ids.length)
      return {
        edit,
        actions,
        invalid: true,
        html: callout(
          t(
            '已记录的尝试需要唯一编号和正数用时。',
            'Enter a unique ID and positive time for each recorded attempt.',
          ),
          true,
        ),
      }
    const n = done.length,
      counts = options.map((_, i) => d.rows.filter((r) => +r[1] === i).length)
    const times = done
        .filter((r) => +r[1] === 1)
        .map((r) => +r[2])
        .sort((a, b) => a - b),
      m = times.length / 2
    const median = m
      ? +((times[Math.floor(m)] + times[Math.ceil(m) - 1]) / 2).toFixed(2) + ' s'
      : '—'
    const rate = n ? pct(counts[1] / n) : '—'
    const note = t(
      '分母仅含已记录结果的尝试。中位耗时只统计独立完成。',
      'Pending outcomes are excluded. Median time includes unaided completions only.',
    )
    const summary = [
      d.task,
      d.finish,
      t('独立完成率 ', 'Unaided ') + rate + ' · ' + t('中位用时 ', 'Median ') + median,
    ].join('\n')
    const rows = [labels, ...d.rows.map((r) => [r[0], options[r[1]], ...r.slice(2)])]
    const html =
      stat(
        [rate, t('独立完成率', 'Unaided')],
        [median, t('中位用时', 'Median')],
        [n, t('有效尝试', 'Counted')],
      ) +
      options
        .slice(1)
        .map((l, i) => bar(l, counts[i + 1], n ? (counts[i + 1] / n) * 100 : 0))
        .join('') +
      hint(note) +
      (counts[0]
        ? callout(
            counts[0] + t(' 次待选择结果，暂不计入。', ' pending. Set outcomes to include them.'),
            true,
          )
        : '') +
      block(
        t('观察记录', 'Observations'),
        d.rows
          .filter((r) => r[3])
          .map((r) => r[0] + ' · ' + r[3])
          .join('\n'),
      )
    return { edit, html, rows, summary, note, actions }
  },
}
export const planning = { brief, priority, schedule, decisions, voices, usability }
