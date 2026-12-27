import { toolHeader, setupDesk, outputFeedback, present } from './work-ui.js?v=7'
import { poster } from './previews.js?v=7'
import { progressFile } from './progress-file.js?v=7'
import { labs } from './content.js?v=6'
import { workCopy, outlines, guides } from './work-content.js?v=3'
import { icon, colors } from './art.js?v=4'
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const drafts = new Map()
const no = (n) => String(n + 1).padStart(2, '0')

export function showWork(main, id, t, copy, toast) {
  const en = t(false, true)
  const tr = (r, k = 0) => r[k + Number(en)]
  const index = workCopy.findIndex((x) => x[0] === id)
  if (index < 0) return catalogue(main, t, tr)
  if (guides[id].format) return openKit(main, workCopy[index], index, guides[id], t, copy, toast)
  const w = workCopy[index],
    title = tr(w, 1),
    deck = outlines[id]
  const guide = guides[id],
    practice = labs.find((l) => l.id === guide.lab)
  const config = {
    competition: [
      [
        '用户与任务',
        'Actor & task',
        '外部客户首次从邀请链接入会',
        'External guest joining a call from an invite',
      ],
      [
        '要做的产品决策',
        'Decision',
        '是否优先提供免安装入会？',
        'Prioritize joining without installation?',
      ],
      [
        '选择两款产品的依据',
        'Selection criteria',
        '服务同一类客户，一款依赖客户端，一款支持浏览器。',
        'Same customers, different approaches to browser access.',
      ],
      ['方案 A', 'Option A', '云会 A', 'Cloud A'],
      ['方案 B', 'Option B', '连线 B', 'Meet B'],
      ['A · 入口', 'A · Entry', '邀请链接先跳到下载页', 'Invite opens a download page'],
      ['B · 入口', 'B · Entry', '邀请页直接显示浏览器入口', 'Browser option on the invite page'],
      [
        'A · 关键操作',
        'A · Main task',
        '安装后输入会议号，核对姓名',
        'Install, enter meeting ID and confirm name',
      ],
      [
        'B · 关键操作',
        'B · Main task',
        '预填会议号，访客确认姓名',
        'Pre-filled ID, guest confirms name',
      ],
      [
        'A · 失败恢复',
        'A · Recovery',
        '无法安装时只能联系主持人',
        'Contact host if installation fails',
      ],
      [
        'B · 失败恢复',
        'B · Recovery',
        '不支持的浏览器可复制拨入号码',
        'Copy dial-in number on unsupported browsers',
      ],
      [
        '观察证据与局限',
        'Evidence & limits',
        '同一台受限电脑各走查一次，A 停在安装页，B 进入等候室。未测试音视频质量。',
        'One managed laptop. A stalled at install, B reached the lobby. Call quality untested.',
      ],
      [
        '建议与例外',
        'Recommendation & exception',
        '先验证浏览器访客入口。依赖专业会控的主持人仍用客户端。',
        'Test browser entry for guests. Keep native controls for hosts.',
      ],
      [
        '验证计划',
        'Test plan',
        '招募首次参会者，同机型比较入会成功率和误入会议数。',
        'Recruit first-time attendees and compare join success and wrong-room entries on matched devices.',
      ],
    ],
    funnel: [
      [
        '任务与统计口径',
        'Task & counting rule',
        '同一渠道首次访客，7 天内按用户去重',
        'First-time visitors from one channel, distinct users over 7 days',
      ],
      ['起点', 'Start', '浏览', 'View'],
      ['中间行为', 'Middle', '加购', 'Add to cart'],
      ['终点', 'End', '付款', 'Pay'],
      ['上期 · 起点', 'Prior · Start', '1000', '1000'],
      ['上期 · 中间', 'Prior · Middle', '600', '600'],
      ['上期 · 终点', 'Prior · End', '300', '300'],
      ['本期 · 起点', 'Current · Start', '1200', '1200'],
      ['本期 · 中间', 'Current · Middle', '720', '720'],
      ['本期 · 终点', 'Current · End', '288', '288'],
      [
        '待证假设与其他解释',
        'Hypothesis & alternative',
        '运费前置可能影响决策，也可能是本期优惠券到期。',
        'Shipping visibility may matter. A coupon may also have expired.',
      ],
      [
        '先查哪些证据？',
        'Next evidence',
        '先核对付款埋点，再分新老优惠券人群比对，回放失败会话。',
        'Verify payment tracking, split by coupon eligibility, inspect failures.',
      ],
    ],
    research: [
      [
        '决策与时间范围',
        'Decision & horizon',
        '下季度是否试点小店自助排班？',
        'Pilot self-service scheduling next quarter?',
      ],
      [
        '先研究哪个细分市场？',
        'Initial segment',
        '有 2 到 5 家分店、经常跨店调班的餐饮店',
        'Restaurants with 2–5 sites and frequent shift swaps',
      ],
      [
        '现有替代与公开线索',
        'Alternatives & desk research',
        '对照同类工具公开价目、评价与更新记录，记录日期。替代方案包括纸笔和群聊。',
        'Date and compare public pricing, reviews and changelogs. Include paper and group chat.',
      ],
      [
        '招募与对照',
        'Recruitment & contrast',
        '访谈排班店长、换班员工和付费老板。另找调班少的门店，避免只找重度用户。',
        'Include schedulers, staff and buyers, plus low-frequency stores for contrast.',
      ],
      [
        '待核实假设',
        'Hypothesis',
        '跨店调班最费时间的是反复确认到岗。',
        'Reconfirming attendance accounts for most coordination time.',
      ],
      [
        '基于过去行为的追问',
        'Behavioral probe',
        '上一次临时换班从谁发起到谁确认？能否用脱敏记录还原实际花费？',
        'Walk through the last swap. Can a redacted record show who confirmed and how long it took?',
      ],
      [
        '什么会推翻假设？',
        'Disconfirming evidence',
        '若多家店的时间主要花在核算工时，先验证核算工具。',
        'If accounting dominates at several stores, test hour reconciliation first.',
      ],
      [
        '如何做决策？',
        'Decision rule',
        '不同角色与记录相互印证后做小规模试点。访谈只能发现机制，另用抽样调查估计普遍程度。',
        'Pilot if records and roles agree. Estimate prevalence in a separate sampling study.',
      ],
    ],
    critique: [
      [
        '设计目标与受众',
        'Audience & intent',
        '让通勤用户一眼确认出发时间和站台',
        'Help commuters locate departure time and platform',
      ],
      [
        '层级 · 第一眼看见了什么？',
        'Hierarchy · First fixation',
        'B 版先看到 08:30，站台与地点在同一行。',
        'In B, 08:30 leads and the gate sits beside the destination.',
      ],
      [
        '节奏 · 哪些元素应当成组？',
        'Rhythm · Grouping',
        '同一行程靠近，次要的票号与行程拉开。',
        'Keep journey details together and separate the ticket ID.',
      ],
      [
        '色彩 · 强调色承担什么语义？',
        'Color · Purpose',
        '只给需要操作的入口用高饱和蓝，状态另用文字。',
        'Reserve saturated blue for the action. Label status in text.',
      ],
      [
        '风格 · 与使用情境是否相符？',
        'Tone · Fit',
        '安静的票面有利于匆忙查找，在活动主视觉里可能不够醒目。',
        'Calm styling suits retrieval but could be too quiet for promotion.',
      ],
      [
        '结论与验证',
        'Recommendation & test',
        '选 B 进入测试。限时展示后让用户复述车次信息，观察错读而非只问喜好。',
        'Test B. Briefly expose the ticket and check recall errors as well as preference.',
      ],
    ],
  }
  const labels = deck
    ? deck.flatMap((s) => [
        [tr(s, 0) + ' · ' + t('本页结论', 'Claim'), tr(s, 4)],
        [tr(s, 2), tr(s, 6)],
      ])
    : config[id].map((r) => [tr(r, 0), tr(r, 2)])
  const key = id + (en ? '-en' : '-zh')
  const sample = () => ({ values: labels.map((x) => x[1]), example: true, step: 0, variant: 1 })
  if (!drafts.has(key)) drafts.set(key, sample())
  let d = drafts.get(key)
  const val = (i) => d.values[i].trim() || t('待补充', 'To supply')
  const text = (i) => esc(val(i))
  let output = ''
  function field(i) {
    const numeric = id === 'funnel' && i >= 4 && i < 10
    const short =
      numeric ||
      (id === 'funnel' && [1, 2, 3].includes(i)) ||
      (id === 'competition' && [3, 4].includes(i)) ||
      (deck && i % 2 === 0)
    const attrs = `data-field-id="${i}" autocomplete="off" maxlength="${short ? (numeric ? 10 : 60) : deck ? 175 : 550}"`
    return `<label>${esc(labels[i][0])}${short ? `<input ${attrs} ${numeric ? 'inputmode="numeric"' : ''} value="${esc(d.values[i])}">` : `<textarea ${attrs} rows="${deck ? 5 : 2}">${esc(d.values[i])}</textarea>`}</label>`
  }
  function artwork() {
    const present = !!d.images?.[d.step]
    return `<div class="srow"><label class="sbtn attach">${present ? t('更换配图', 'Replace image') : t('为本页配图', 'Add slide image')}<input type="file" class="upload" accept="image/png,image/jpeg"></label>${present ? `<button class="textbtn" data-cmd="remove">${t('移除图片', 'Remove image')}</button>` : `<small>${t('可选 · 图片仅写入 PPTX', 'Optional · PPTX only')}</small>`}</div>`
  }
  function editor() {
    if (deck)
      return `<div class="slide-tabs">${deck.map((s, j) => `<button data-cmd="page" data-index="${j}" aria-pressed="${j === d.step}"><span class="film film${j}">${d.images?.[j] ? `<img src="${d.images[j].src}" alt="">` : '<i></i><i></i><i></i>'}</span><span>${no(j)} ${tr(s)}</span></button>`).join('')}</div>${field(d.step * 2)}${field(d.step * 2 + 1)}${artwork()}<div class="srow">${pager(-1)}<small>${d.step + 1} / 6</small>${pager(1)}</div>`
    if (id === 'funnel')
      return (
        field(0) +
        `<div class="number-grid">${Array.from({ length: 9 }, (_, j) => field(j + 1)).join('')}</div>` +
        field(10) +
        field(11)
      )
    if (id === 'competition')
      return (
        labels
          .slice(0, 3)
          .map((_, i) => field(i))
          .join('') +
        `<div class="matrix">${labels
          .slice(3, 11)
          .map((_, j) => field(j + 3))
          .join('')}</div>` +
        field(11) +
        field(12) +
        field(13)
      )
    return labels.map((_, i) => field(i)).join('')
  }
  function pager(n) {
    return `<button class="sbtn" data-cmd="page" data-index="${d.step + n}" ${d.step + n < 0 || d.step + n > 5 ? 'disabled' : ''}>${n < 0 ? t('上一页', 'Previous') : t('下一页', 'Next')}</button>`
  }
  const note = () =>
    d.example
      ? d.edited
        ? t('已修改教学示例 · 仍可能含虚构内容', 'Edited example · May contain fictional material')
        : t('教学示例 · 数据与项目均为虚构', 'Example · Fictional scenario and data')
      : t('我的草稿 · 仅保留在当前标签页，刷新后清除', 'My draft · Stays in this tab until reload')
  function switchDraft() {
    const mode = d.example ? 'sample' : 'draft',
      other = d.example ? 'draft' : 'sample'
    drafts.set(key + mode, d)
    d =
      drafts.get(key + other) ||
      (d.example ? { values: labels.map(() => ''), step: 0, example: false, variant: 1 } : sample())
    drafts.set(key, d)
  }
  let filePanel
  function layout() {
    const open = main.querySelector('.method')?.open
    const mobile = window.matchMedia('(max-width:865px)').matches
    main.innerHTML = `<section class="page wrap workshop" data-tool="${id}">${toolHeader(id, t, w, guide, practice, open)}
 <div class="workgrid"><div class="work-jumps" role="group" aria-label="${t('工作区导航', 'Workshop navigation')}"><button data-act="jump-work" data-i="0" aria-current="location">${icon('list', 16)}${t('编辑', 'Edit')}</button><button data-act="jump-work" data-i="1">${icon('read', 16)}${t('预览', 'Preview')}</button><button data-act="jump-work" data-i="2">${icon('download', 16)}${t('导出', 'Export')}</button></div><div class="panel writer" tabindex="-1"><div class="srow"><h3>${deck ? t('逐页编写', 'Slide editor') : t('填入材料', 'Inputs')}</h3>
 <button class="textbtn" data-cmd="example">${d.example ? (drafts.has(key + 'draft') ? t('回到草稿', 'Resume draft') : t('从空白开始', 'Start blank')) : t('查看示例', 'View example')} ${icon('arrow', 15)}</button></div>
 <div class="srow"><div class="hint" id="kind">${note()}</div><button class="textbtn jump" data-cmd="preview">${t('预览 ↓', 'Preview ↓')}</button></div>
 ${id === 'critique' && mobile ? `<div id="visual"></div>` : ''}${editor()}</div>
 <div class="panel result" tabindex="-1"><div class="srow"><h3>${deck ? t('演示预览', 'Slide preview') : t('实时预览', 'Live output')}</h3><small>INK / ${no(index)}</small></div>
 ${id === 'critique' && !mobile ? `<div id="visual"></div>` : ''}<div id="live"></div>
 <div class="row"><button class="btn ${deck ? '' : 'blue'}" data-cmd="copy">${icon('copy', 16)}${t('复制', 'Copy')}</button><button class="btn" data-cmd="md">${icon('download', 16)}Markdown</button>
 ${deck ? `<button class="btn blue" data-cmd="ppt">${icon('download', 16)}${t('导出 6 页 PPTX', 'Export 6 slides')}</button>` : ''}</div>
 <div class="hint">${t('方法参考', 'Reading')} · ${tr(w, 7)}</div></div></div><p class="hint">${t('所有输入仅在浏览器内处理。请先导出再刷新，切换语言使用独立草稿。', 'Inputs stay in this browser. Export before refreshing. Each language has its own draft.')}</p></section>`
    refresh()
    const writer = main.querySelector('.writer')
    if (filePanel) writer.insertBefore(filePanel, writer.children[2])
    else
      filePanel = progressFile(
        main,
        id,
        t,
        toast,
        () => ({ example: d.example, data: d }),
        (content, example) => {
          if (
            !Array.isArray(content.values) ||
            content.values.length !== labels.length ||
            content.values.some((x) => typeof x !== 'string' || x.length > 2000)
          )
            throw Error()
          const previous = d
          const other = key + (example ? 'sample' : 'draft'),
            backup = drafts.get(other)
          if (example !== d.example) switchDraft()
          d = {
            example,
            edited: true,
            values: content.values,
            step:
              deck && Number.isInteger(content.step) && content.step >= 0 && content.step < 6
                ? content.step
                : 0,
            variant: content.variant === 0 ? 0 : 1,
          }
          drafts.set(key, d)
          layout()
          return () => {
            d = previous
            drafts.set(key, d)
            if (backup) drafts.set(other, backup)
            else drafts.delete(other)
            layout()
          }
        },
      )
    setupDesk(main, id, t, deck ? () => present(t, title, id, d.step, deck, slide) : null)
    if (id === 'critique') visual()
    if (deck) {
      const chooser = main.querySelector('.attach input')
      chooser.onchange = async () => {
        const file = chooser.files[0]
        if (!file) return
        if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 6 * 1024 * 1024) {
          toast(t('请选择 6 MB 内的 PNG 或 JPEG', 'Choose a PNG or JPEG under 6 MB'))
          return
        }
        const url = URL.createObjectURL(file)
        try {
          const img = new Image()
          img.src = url
          await img.decode()
          if (!chooser.isConnected) return
          const images = d.images ?? []
          if (images[d.step]) URL.revokeObjectURL(images[d.step].src)
          images[d.step] = { file, src: url, ratio: img.naturalWidth / img.naturalHeight }
          d.images = images
          d.edited = true
          layout()
        } catch {
          toast(t('无法读取图片，请换一张。', 'Could not read this image.'))
        } finally {
          if (!d.images?.some((x) => x?.src === url)) URL.revokeObjectURL(url)
        }
      }
    }
  }
  function visual() {
    const v = main.querySelector('#visual')
    v.innerHTML = `<div class="srow"><div class="seg">${(d.image ? [0, 1, 2] : [0, 1]).map((n) => `<button data-cmd="variant" data-index="${n}" aria-pressed="${d.variant === n}">${n === 2 ? t('配图', 'Image') : t('票面', 'Ticket') + ' ' + 'AB'[n]}</button>`).join('')}</div>
 <label class="sbtn">${t('本地看图', 'Open image')}<input class="upload" type="file" accept="image/png,image/jpeg,image/webp"></label></div>
 ${d.variant === 2 ? `<img src="${d.image}" alt="${t('待评价界面', 'Your image')}">` : `<div class="boarding v${d.variant}"><small>IN 122 · ${t('已出票', 'ISSUED')}</small><div class="journey"><b>08:30</b><span>${t('海岸站', 'Coast')} → ${t('北站', 'North')}</span><strong>${t('站台', 'Gate')} 06</strong></div><div class="srow"><small>TKT 3057-19</small><span>${t('查看车票', 'View ticket')}</span></div></div>`}`
    v.querySelector('input').onchange = async (e) => {
      const file = e.target.files[0]
      if (!file) return
      if (
        !['image/png', 'image/jpeg', 'image/webp'].includes(file.type) ||
        file.size > 12 * 1024 * 1024
      ) {
        toast(t('请选 12 MB 内的 PNG、JPEG 或 WebP', 'Choose a PNG, JPEG or WebP under 12 MB'))
        return
      }
      const url = URL.createObjectURL(file)
      try {
        const img = new Image()
        img.src = url
        await img.decode()
        if (!e.target.isConnected) {
          URL.revokeObjectURL(url)
          return
        }
      } catch {
        URL.revokeObjectURL(url)
        e.target.value = ''
        toast(t('图片无法读取，请重新选择', 'Could not read this image'))
        return
      }
      if (d.example) {
        const source = d
        switchDraft()
        if (source.edited)
          source.values.forEach((val, i) => {
            if (val !== labels[i][1] && !d.values[i]) d.values[i] = val
          })
      }
      if (d.image) URL.revokeObjectURL(d.image)
      d.image = url
      d.variant = 2
      layout()
    }
  }
  function slide(s) {
    const pic = d.images?.[s]
    const cover = s === 0 || s === 5
    return `<div class="slide slide${s}"><small>${esc(title)}　 / 　${no(s)}　　${tr(deck[s], 0)}</small>
 <div class="slide-body ${pic || cover ? 'visual-slide' : s % 2 ? 'split-slide' : 'plain-slide'}"><div class="claim"><h3>${text(2 * s)}</h3>${pic || cover ? `<p>${text(2 * s + 1)}</p>` : ''}</div>
 ${pic ? `<img src="${pic.src}" alt="${t('本页配图', 'Slide image')}">` : cover ? '<div class="slide-mark"><i></i><i></i><i></i></div>' : `<p>${text(2 * s + 1)}</p>`}</div><div class="slide-track" style="--pct:${((s + 1) / 6) * 100}%"></div></div>`
  }
  function refresh() {
    const live = main.querySelector('#live')
    main.querySelector('#kind').textContent = note()
    const list = labels.map(([label], i) => '## ' + label + '\n' + val(i))
    const fmt = (label, detail) => `<section><h4>${esc(label)}</h4><p>${esc(detail)}</p></section>`
    const slice = (indices) => indices.map((i) => fmt(labels[i][0], val(i))).join('')
    let html = '',
      valid = true
    if (deck) {
      html =
        slide(d.step) +
        `<div class="hint">${t('每页先给出一个判断，再放证据。演讲者备注里保留本页要回答的问题。', 'One claim per slide. Support it with evidence. Each guiding question goes into the speaker notes.')}</div>`
    } else if (id === 'competition') {
      const rows = [t('入口', 'Entry'), t('操作', 'Task'), t('恢复', 'Recovery')]
      const entry = (x) => esc(x).replaceAll('|', '\\|').replaceAll('\n', ' ')
      const md = [
        '| | ' + entry(val(3)) + ' | ' + entry(val(4)) + ' |',
        '|---|---|---|',
        ...rows.map(
          (r, j) => '| ' + r + ' | ' + entry(val(5 + j * 2)) + ' | ' + entry(val(6 + j * 2)) + ' |',
        ),
      ].join('\n')
      list.splice(3, 8, md)
      html =
        slice([0, 1, 2]) +
        `<table><thead><tr><th></th><th>${text(3)}</th><th>${text(4)}</th></tr></thead><tbody>${rows.map((r, j) => `<tr><th>${r}</th><td>${text(5 + j * 2)}</td><td>${text(6 + j * 2)}</td></tr>`).join('')}</tbody></table>` +
        slice([11, 12, 13])
    } else if (id === 'funnel') {
      const raw = d.values.slice(4, 10),
        v = raw.map(Number)
      valid =
        raw.every((x) => /^\d{1,10}$/.test(x.trim())) &&
        [0, 3].every((k) => v[k] > 0 && v[k] >= v[k + 1] && v[k + 1] >= v[k + 2])
      if (!valid)
        html =
          slice([0]) +
          `<div class="receipt warn">${t('请输入非负整数人数。每期起点须大于 0，后一步人数不可超过前一步。', 'Enter whole counts. Start above zero and keep each subsequent count at or below its predecessor.')}</div>`
      else {
        const rate = (a, b) => (b ? (a * 100) / b : null),
          pct = (x) => (x === null ? '—' : x.toFixed(1) + '%')
        const prior = rate(v[2], v[0]),
          now = rate(v[5], v[3])
        const pp = (x) => (x > 0 ? '+' : '') + x.toFixed(1) + t(' 个百分点', ' pp')
        const delta = pp(now - prior)
        html =
          slice([0]) +
          `<div class="funnel-total"><b>${pct(now)}</b><span>${t('总转化率变化', 'Overall change')} ${delta}</span></div>`
        const summary = [
          t('总转化率', 'Overall') + ' ' + pct(prior) + ' → ' + pct(now) + ' (' + delta + ')',
        ]
        const diffs = []
        for (let i = 0; i < 3; i++) {
          const a = i ? rate(v[i], v[i - 1]) : 100,
            b = i ? rate(v[i + 3], v[i + 2]) : 100
          const change = i && a !== null && b !== null ? b - a : null
          if (change !== null) diffs.push([change, i])
          const detail = [0, 3].map(
            (k) =>
              (k ? t('本期', 'Now') : t('上期', 'Prior')) +
              ' ' +
              v[i + k] +
              ' · ' +
              pct(k ? b : a) +
              (i ? t(' · 流失 ', ' · lost ') + (v[k + i - 1] - v[k + i]) : ''),
          )
          const name = val(i + 1),
            tag = change === null ? '' : pp(change)
          summary.push(name + ' · ' + detail.join(' → ') + ' ' + tag)
          html += `<div class="funnel-stage"><div class="srow"><b>${esc(name)}</b>${tag}</div>${detail.map((txt, k) => `<div><i style="width:${(v[i + k * 3] / v[k * 3]) * 100}%"></i><span>${txt}</span></div>`).join('')}</div>`
        }
        const [diff, j] = diffs.sort((x, y) => x[0] - y[0])[0]
        const result =
          diff < 0
            ? t('优先核查', 'Inspect first') +
              ' · ' +
              val(j) +
              ' → ' +
              val(j + 1) +
              ' (' +
              pp(diff) +
              ')'
            : t('可比较的步骤没有转化率下滑。', 'No comparable step declined.')
        const caution = t(
          '条长按各期起点归一化，百分比按上一步计算。分母为零时不计算。先核对人群、周期与埋点，变化不能单独证明因果。',
          'Bar lengths use each starting cohort. Rates use the previous step. A zero denominator has no rate. Check cohort, period and tracking before attributing causes.',
        )
        html +=
          `<div class="receipt">${esc(result)}</div><div class="hint">${caution}</div>` +
          slice([10, 11])
        list.splice(1, 9, [...summary, result, caution].join('\n\n'))
      }
    } else {
      html = slice(labels.map((_, i) => i))
      if (id === 'research') {
        const questions = [
          t('最近一次遇到这个问题时，发生了什么？', 'Walk me through the last occurrence.'),
          val(5),
          t(
            '试过哪些替代办法？谁决定继续用，谁承担成本？',
            'Which alternatives did you try? Who decided and who paid?',
          ),
          t(
            '什么情况下这件事很顺利？和刚才的例子差在哪？',
            'When did this go smoothly? What differed?',
          ),
        ]
        const guide = t('访谈提纲', 'Interview guide')
        html += fmt(guide, questions.map((s, i) => i + 1 + '. ' + s).join('\n'))
        list.push('## ' + guide + '\n' + questions.map((s, i) => i + 1 + '. ' + s).join('\n'))
      }
    }
    outputFeedback(live, html)
    main.querySelector('.result').classList.toggle('invalid', !valid)
    output = '# ' + title + (d.example ? ' · ' + note() : '') + '\n\n' + list.join('\n\n')
    main.querySelectorAll('[data-cmd=copy],[data-cmd=md]').forEach((el) => (el.disabled = !valid))
  }
  function capture(e) {
    const cmd = e.target.closest('[data-cmd]')
    if (!cmd) return
    const n = +cmd.dataset.index
    switch (cmd.dataset.cmd) {
      case 'remove':
        URL.revokeObjectURL(d.images[d.step].src)
        delete d.images[d.step]
        layout()
        break
      case 'page':
        d.step = n
        layout()
        main.querySelector('.slide-tabs [aria-pressed=true]').focus({ preventScroll: true })
        main.querySelector('.writer').scrollIntoView({ block: 'nearest' })
        break
      case 'variant':
        d.variant = n
        visual()
        break
      case 'preview':
        main.querySelector('.result').focus({ preventScroll: true })
        main.querySelector('.result').scrollIntoView()
        break
      case 'example':
        switchDraft()
        layout()
        break
      case 'copy':
        copy(output)
        break
      case 'md': {
        const a = document.createElement('a')
        a.href = URL.createObjectURL(new Blob([output], { type: 'text/markdown;charset=utf-8' }))
        a.download = 'ink-' + id + '.md'
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 1500)
        toast(t('已生成 Markdown 文件', 'Markdown file ready'))
        break
      }
      case 'ppt':
        cmd.disabled = true
        const caption = cmd.innerHTML
        cmd.setAttribute('aria-busy', 'true')
        cmd.textContent = t('正在生成…', 'Preparing…')
        exportSlides(title, deck, d.values.slice(), d.example, id, t, tr, d.images?.slice())
          .then(() => toast(t('已生成 6 页 PPTX', '6-slide deck ready')))
          .catch(() =>
            toast(t('导出失败，请检查网络后重试。', 'Could not load the exporter. Retry.')),
          )
          .finally(() => {
            cmd.disabled = false
            cmd.innerHTML = caption
            cmd.removeAttribute('aria-busy')
          })
    }
  }
  layout()
  main.onclick = capture
  main.oninput = (e) => {
    if (e.target.dataset.fieldId !== undefined) {
      d.values[+e.target.dataset.fieldId] = e.target.value
      d.edited = true
      refresh()
    }
  }
}

let loader
async function exportSlides(title, deck, values, example, id, t, tr, images = []) {
  if (!window.PptxGenJS) {
    loader ??= new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = './vendor/pptxgen.bundle.js'
      s.onload = resolve
      s.onerror = () => {
        loader = null
        reject()
      }
      document.head.append(s)
    })
    await loader
  }
  const ppt = new window.PptxGenJS()
  ppt.layout = 'LAYOUT_WIDE'
  ppt.author = 'Ink UX Lab'
  ppt.title = title
  const embedded = await Promise.all(
    images.map((pic) =>
      pic
        ? new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve({ data: reader.result, ratio: pic.ratio })
            reader.onerror = reject
            reader.readAsDataURL(pic.file)
          })
        : null,
    ),
  )
  deck.forEach((s, i) => {
    const page = ppt.addSlide(),
      accent = i === 0 || i === 5
    const brand = { annual: '08665F', promotion: '5634AD', upgrade: '244CE3' }[id]
    const ink = accent ? 'FFFFFF' : '121B34',
      sub = accent ? 'DFE8FF' : '41506D',
      blue = accent ? 'FFFFFF' : brand
    page.background = { color: i === 0 ? brand : i === 5 ? '121B34' : 'F7F9FF' }
    function label(text, x, y, w, h, fontSize, color, bold = false) {
      page.addText(text, {
        x,
        y,
        w,
        h,
        fontFace: t('Microsoft YaHei', 'Arial'),
        fontSize,
        bold,
        color,
        margin: 0,
        fit: 'shrink',
        valign: 'middle',
        wrap: true,
        paraSpaceAfter: 0,
      })
    }
    label(
      title + (example ? t('   /   虚构示例', '   /   FICTIONAL EXAMPLE') : ''),
      0.85,
      0.52,
      10,
      0.48,
      15,
      sub,
    )
    label(no(i) + '   /   06', 11.25, 0.52, 1.65, 0.48, 14, sub)
    page.addShape(ppt.ShapeType.line, {
      x: 0.85,
      y: 1.32,
      w: 11.62,
      h: 0,
      line: { color: accent ? '728DEA' : 'CFD9F6', width: 1 },
    })
    const shape = (name, x, y, w, h, color) =>
      page.addShape(ppt.ShapeType[name], {
        x,
        y,
        w,
        h,
        fill: { color },
        line: { transparency: 100 },
      })
    const claim = values[i * 2].trim() || t('待补充', 'To supply')
    const proof = values[i * 2 + 1].trim() || t('待补充', 'To supply')
    const pic = embedded[i]
    const size = (str, n, limit) =>
      Math.min(n, n * Math.sqrt(limit / Math.max(1, str.replace(/[^\x00-\xff]/g, 'xx').length)))
    label(tr(s), 0.85, 1.62, 10, 0.45, 16, blue, true)
    if (accent || pic) {
      const w = pic ? 6.2 : 7.5
      label(claim, 0.85, 2.18, w, 1.83, size(claim, 32, pic ? 38 : 48), ink, true)
      label(proof, 0.85, 4.18, w, 2.34, size(proof, 18, pic ? 168 : 202), sub)
      if (pic) {
        const iw = Math.min(4.92, 4.36 * pic.ratio),
          ih = iw / pic.ratio
        page.addImage({
          data: pic.data,
          x: 10 - iw / 2,
          y: 4.1 - ih / 2,
          w: iw,
          h: ih,
          altText: tr(s),
        })
      } else {
        const fills =
          id === 'annual'
            ? ['41AB94', '8EE2CA', 'F7FFF9']
            : id === 'promotion'
              ? ['9275DF', 'C7B4FF', 'FFF9FF']
              : ['6C90FF', 'A7BFFF', 'FFFFFF']
        fills.forEach((color, j) => {
          if (id === 'annual')
            shape('rect', 8.9 + j * 1.18, 4.7 - j * 0.89, 0.97, 1.32 + j * 0.89, color)
          else if (id === 'promotion') shape('chevron', 8.75 + j * 1.04, 2.91, 1.67, 2.72, color)
          else shape('diamond', 8.95, 4.05 - j * 0.67, 3.42, 1.75, color)
        })
      }
    } else if (i % 2) {
      shape('rect', 6.75, 2.28, 5.74, 3.96, 'E9EFFF')
      shape('rect', 6.75, 2.28, 0.065, 3.96, brand)
      label(claim, 0.85, 2.28, 5.48, 3.96, size(claim, 32, 56), ink, true)
      label(proof, 7.16, 2.5, 4.98, 3.5, size(proof, 18, 182), sub)
    } else {
      label(claim, 0.85, 2.18, 11.58, 1.75, size(claim, 34, 76), ink, true)
      shape('rect', 0.85, 4.15, 0.69, 0.06, brand)
      label(proof, 0.85, 4.47, 11.44, 1.95, size(proof, 19, 236), sub)
    }
    shape('rect', 0.85, 6.96, 11.62, 0.038, accent ? '5978CE' : 'D9E2FC')
    shape('rect', 0.85, 6.96, (11.62 * (i + 1)) / 6, 0.038, blue)
    page.addNotes(tr(s, 2))
  })
  await ppt.writeFile({ fileName: 'ink-' + id + '.pptx', compression: true })
}

import { groupsAtWork } from './tool-content.js'
import { openKit } from './tools.js?v=8'
let group = 0
export const synonyms = {
  schedule: '延期 需求变更 日历 deadline timeline',
  brief: '需求沟通 澄清 brief',
  priority: '排序 人天 rice planning',
  decisions: '复核 意见 纪要 会议 review',
  voices: '用户反馈 归类 分类',
  contrast: '取色 配色 对比度 wcag hex accessibility',
  fit: '国际化 语言 截断 本地化 溢出 i18n',
  compare: '像素 截图 验收 还原度 diff',
  states: '异常 空状态 checklist',
  roles: '矩阵 权限表 rbac',
  events: '数据分析 埋点 analytics tracking',
  research: '用户访谈 招募 调研 interview',
  critique: '审美 评价',
  annual: '年终 总结 述职',
  promotion: '述职 职级 晋升',
  upgrade: '升级 复盘 改版',
  funnel: '转化率 流失 analytics',
  system: '设计系统 组件库 复用率',
}

function catalogue(main, t, tr) {
  main.innerHTML = `<section class="page wrap work"><div class="pagehead"><div><div class="eyebrow"><i></i>UX AT WORK</div><h1>${t('工作实战', 'Workshops')} <sup>20</sup></h1><p>${t('先试用示例，再换成自己的材料。做完直接导出，没做完可保存进度。', 'Start with an example, add your own material and export a working document.')}</p></div>
 <div class="desk-search">${icon('search', 18)}<input type="text" id="find-tool" aria-label="${t('搜索工作工具', 'Search workshops')}" placeholder="${t('搜索工具、任务或文件格式', 'Search tools, tasks or formats')}" autocomplete="off"><button hidden type="button" aria-label="${t('清空', 'Clear')}">${icon('close', 15)}</button></div></div>
 <div class="kit-tabs">${[['全部工具', 'All tools'], ...groupsAtWork].map((g, i) => `<button data-group="${i}" aria-pressed="${i === group}">${tr(g)}</button>`).join('')}</div><div class="desk-found" role="status"></div><div id="shelves"></div></section>`
  const query = main.querySelector('#find-tool')
  const clear = main.querySelector('.desk-search button')
  const shelves = main.querySelector('#shelves')
  function show() {
    const search = query.value.trim().normalize('NFKC').toLowerCase()
    clear.hidden = !query.value
    shelves.innerHTML = groupsAtWork
      .map((g, j) =>
        group && group !== j + 1
          ? ''
          : `<h2>${tr(g)}</h2><div class="cards">${g[2]
              .split(' ')
              .map((id) => {
                const i = workCopy.findIndex((x) => x[0] === id),
                  w = workCopy[i],
                  art = 24 + i,
                  fmt = guides[id].format,
                  formats = outlines[id]
                    ? 'PPTX + MD'
                    : !fmt || fmt === 'MD'
                      ? 'Markdown'
                      : fmt + ' + MD'
                const terms = [
                  ...w.slice(0, 7),
                  ...g.slice(0, 2),
                  synonyms[id],
                  formats,
                  'markdown md',
                ]
                  .join(' ')
                  .toLowerCase()
                if (search && !search.split(/\s+/).every((x) => terms.includes(x))) return ''
                return `<article class="labcard" style="--bg:${colors[art][0]};--color:${colors[art][1]}"><a href="#work/${id}"><div class="poster"><small>W. ${no(i)}</small>${poster(art, t(false, true))}</div><div class="summary"><h3>${tr(w, 3)}${icon('out', 18)}</h3><p>${tr(w, 5)}</p><div class="metadata">${tr(w, 1)}<span>${formats}</span></div></div></a></article>`
              })
              .join('')}</div>`,
      )
      .join('')
    const count = shelves.querySelectorAll('article').length
    main.querySelector('.desk-found').textContent = search
      ? t(
          '匹配到 ' + count + ' 个工具',
          count + (count === 1 ? ' matching tool' : ' matching tools'),
        )
      : ''
    for (const list of shelves.querySelectorAll('.cards:empty')) {
      list.previousElementSibling.remove()
      list.remove()
    }
    if (!count) {
      shelves.innerHTML = `<div class="desk-empty">${icon('search', 26)}<h3>${t('没有找到匹配的工具', 'No tools found')}</h3><p>${t('试试「排期」「汇报」或「对比度」。', 'Try “schedule”, “PPTX” or “contrast”.')}</p><button class="btn">${t('查看全部工具', 'Show all tools')}</button></div>`
      shelves.querySelector('button').onclick = () => {
        query.value = ''
        main.querySelector('[data-group="0"]').click()
        query.focus()
      }
    }
  }
  query.oninput = show
  clear.onclick = () => {
    query.value = ''
    show()
    query.focus()
  }
  query.onkeydown = (e) => {
    if (e.isComposing) return
    if (e.key === 'Escape') clear.click()
    if (e.key === 'Enter') shelves.querySelector('article a')?.click()
  }
  main.querySelectorAll('[data-group]').forEach(
    (b, i) =>
      (b.onclick = () => {
        group = i
        main
          .querySelectorAll('[data-group]')
          .forEach((x, k) => x.setAttribute('aria-pressed', i === k))
        show()
      }),
  )
  show()
}
