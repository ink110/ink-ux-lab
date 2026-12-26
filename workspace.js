import { icon } from './art.js?v=4'
const suite = {
  selection: ['bag', '交易中心', 'Orders', '批量处理', 'Bulk actions'],
  forms: ['layers', '物流设置', 'Dispatch', '新建规则', 'New rule'],
  surfaces: ['list', '交易中心', 'Orders', '待核对', 'Review queue'],
  filters: ['search', '履约中心', 'Fulfilment', '发货查询', 'Shipments'],
  import: ['grid', '商品管理', 'Catalog', '批量导入', 'Imports'],
  undo: ['layers', '团队空间', 'Studio', '设计项目', 'Projects'],
  parts: ['bag', '门店开单', 'Parts desk', '临港仓', 'Harbor depot'],
  approval: ['list', '流程中心', 'Workflow', '采购审批', 'Purchases'],
  gaps: ['bolt', '数据分析', 'Insights', '订单表现', 'Volume'],
  access: ['grid', '库存管理', 'Inventory', '可用库存', 'Availability'],
  edit: ['tune', '资源管理', 'Resources', '仓库配额', 'Allocation'],
  export: ['download', '数据中心', 'Data hub', '导出任务', 'Export jobs'],
  grouping: ['layers', '配送中心', 'Dispatch', '包裹出库', 'Parcels'],
  signals: ['bolt', '运行监控', 'Monitor', '实时告警', 'Live alerts'],
  defaults: ['tune', '成员管理', 'Team', '邀请成员', 'Invitation'],
}
export function bar(id, t) {
  if (!suite[id]) return ''
  const [glyph, cn, en, page, eng] = suite[id]
  return `<div class="suite"><i>${icon(glyph, 16)}</i><b>${t(cn, en)}</b>${icon('next', 13)}${t(page, eng)}<span>${t('林', 'RL')}</span></div>`
}
export const chip = (label, tone = '') => `<span class="chip ${tone}">${label}</span>`
export function product(i, t, label = '') {
  const n = i % 4
  const shape = [
    '<path d="M9 21h13v4H9zM10 9h12v10H10z" fill="white"/><path d="M11 10h10v6H11z" fill="#3875e2"/><path d="M7 21h18l-2 2H9z"/>',
    '<path d="M8 14h16v12H8z" fill="white"/><path d="M8 15l2-7h12l2 7z"/><path d="M14 15h4v11h-4z" fill="#f3da86"/>',
    '<path d="M7 17v-3a9 9 0 0 1 18 0v3" stroke="currentColor" stroke-width="3" fill="none"/><rect x="5" y="13" width="8" height="13" rx="4"/><rect x="19" y="13" width="8" height="13" rx="4"/>',
    '<path d="M10 7h12l-1 20H11z" fill="#fff"/><path d="M9 6h14v4H9zM10 14h12v8H10z"/>',
  ][n]
  return `<span class="sku"><svg viewBox="0 0 32 32" aria-hidden="true" style="color:${['#2150b4', '#c47c27', '#744dc2', '#158372'][n]};background:${['#e5efff', '#fcf0d8', '#f1ebff', '#dff5ee'][n]}" fill="currentColor">${shape}</svg><span>${label}<small>${[t('便携支架', 'Stand'), t('收纳盒', 'Storage box'), t('头戴耳机', 'Headphones'), t('随行杯', 'Tumbler')][n]}</small></span></span>`
}
export const progress = (labels, at) =>
  `<div class="milestones">${labels.map((l, i) => `<span class="${i === at ? 'here' : i < at ? 'past' : ''}"><i>${i < at ? icon('check', 12) : i + 1}</i>${l}</span>`).join('')}</div>`
export const fileCard = (name, copy, type = 'CSV') =>
  `<div class="file-card"><i>${type}</i><div><b>${name}</b><small>${copy}</small></div></div>`
export function allocation(t, draft, total, dirty) {
  return `<div class="balance"><div class="srow"><b>${dirty ? t('草稿配额', 'Draft') : t('当前分配', 'Allocation')}</b><b>${total}</b></div><div class="splitbar">${draft.map((v, i) => `<i style="width:${(v * 100) / (total || 1)}%"></i>`).join('')}</div><div class="srow"><span>${t('东仓', 'East')} · ${draft[0]}</span><span>${t('西仓', 'West')} · ${draft[1]}</span></div></div>`
}
export const springCover = `<svg viewBox="0 0 400 102" aria-hidden="true"><rect width="400" height="102" fill="#103d37"/><circle cx="314" cy="50" r="84" fill="#f6b15a"/><path fill="#eb683d" d="M91 102Q170-63 320 102"/><path fill="#feeaad" d="M100 103Q150 15 203 54T389 28V103Z"/><g transform="translate(303 47)">${Array.from({ length: 9 }, (_, i) => `<ellipse cx="0" cy="-34" rx="15" ry="33" fill="#ffffff" transform="rotate(${i * 40})"/>`).join('')}<circle r="17" fill="#fc942f"/></g><text x="22" y="44" font-size="22" font-family="Georgia" fill="#fff">Spring</text><text x="23" y="66" font-size="9" letter-spacing="2" fill="#fff">COLLECTION</text></svg>`
const reduce = matchMedia('(prefers-reduced-motion:reduce)')
export function beforeDraw(el) {
  const cache = new Map()
  if (!reduce.matches)
    for (const node of el.querySelectorAll('.splitbar i,.track>div,.status-fill,.usage i'))
      cache.set(
        node.parentElement.className + ':' + [...node.parentElement.children].indexOf(node),
        getComputedStyle(node).width,
      )
  return cache
}
export function feedback(el, key, cache) {
  if (reduce.matches || !el.animate) return
  const animate = (node, frames, ms = 290, delay = 0) =>
    node.animate(frames, {
      duration: ms,
      delay,
      fill: 'backwards',
      easing: 'cubic-bezier(.22,.76,.24,1)',
    })
  for (const node of el.querySelectorAll('.splitbar i,.track>div,.status-fill,.usage i')) {
    const old = cache.get(
      node.parentElement.className + ':' + [...node.parentElement.children].indexOf(node),
    )
    if (old) animate(node, [{ width: old }, { width: getComputedStyle(node).width }], 380)
  }
  const id = el.dataset.scene
  const targets = {
    selection:
      key === 'next' || key === 'prev'
        ? 'tbody tr'
        : '.picked strong,tbody tr:has(:checked) td:last-child',
    forms: key === 'fill' ? '.fields input' : '.fields label',
    surfaces: key === 'confirm' ? 'tr:has(.verified)' : key === 'adjacent' ? '.amount' : '.prior',
    filters: !key ? 'tbody tr' : '.receipt',
    import:
      key === 'step'
        ? '.figures b,.fix-preview'
        : key?.startsWith('fix')
          ? '.fix-preview .chip'
          : '.fix-preview tbody tr',
    undo: '.project,.removed',
    parts: '.choices button,.quote',
    approval: '.here,.proof',
    gaps: '.chart circle:nth-of-type(3),.stat-value',
    access: '.capability',
    edit: '.balance b:last-child',
    export: '.here,.file-card,.job-queue',
    pickup: '.pin.selected',
    search: '.hits button,.destination',
    inbox: key === 'start' || key === 'expand' ? '.messages button' : '.messages .just-read',
    feed: '.post-detail',
    empty: '.discover,.project',
    hotel: '.booking,.pick.picked',
    plate: '.plate .fresh',
    offline: '.bubble.out',
    sale: '.shop-timer,.cupArt',
    membership: '.stamp.new,.net',
    services: '.booking,.provider .picked',
    grouping: '.parcel.active',
    signals: '.alarm.chosen',
    defaults: '.role-select.selected',
    decoy: '.plan.selected,.third',
    wallet: '.cash-out',
    ending: '.lost-result,.journey .here',
  }
  if (!targets[id]) return
  const dx = key === 'prev' ? -12 : key === 'next' ? 12 : 0
  el.querySelectorAll(targets[id]).forEach((node, i) =>
    animate(
      node,
      [
        { opacity: 0.52, transform: `translate(${dx}px,${dx ? 0 : 6}px)` },
        { opacity: 1, transform: 'none' },
      ],
      280,
      Math.min(4, i) * 30,
    ),
  )
}
