import { brand, greet } from './brand.js?v=10'
import { watchVersion } from './updates.js?v=6'
import { scopeTrigger, chooseReview } from './review-scope.js?v=7'
import { picker } from './picker.js?v=7'
import { revealPage } from './motion.js?v=7'
import { poster } from './previews.js?v=7'
import { showWork, synonyms } from './work.js?v=8'
import { workCopy, guides } from './work-content.js?v=3'
import { plain, labQuestions } from './plain-cards.js?v=5'
import {
  jobs,
  introduction,
  initTicket,
  toolGuide,
  trackNames as tracks,
  trackIntro,
} from './guide.js?v=6'
const audiences = [
  ['全部', 'All'],
  ['办公软件', 'Work apps'],
  ['日常应用', 'Everyday apps'],
]
audiences.push(['设计心理学', 'Psychology'])
const routes = ['all', 'b2b', 'consumer', 'psychology', 'saved']
const side = (i) => labs[i].audience || (i < 12 ? 1 : 2)
let audience = 0,
  mapIndex = 0
import { labs, groups } from './content.js?v=6'
import { icon, colors } from './art.js?v=4'
import { simulator } from './experiments.js?v=6'

const $ = (s) => document.querySelector(s)
const main = $('main'),
  modal = $('dialog'),
  repo = 'https://github.com/ink110/ink-ux-lab'
const memory = {}
function save(k, val) {
  memory[k] = val
  try {
    localStorage.setItem('inklab.' + k, JSON.stringify(val))
  } catch {}
}
function read(k, init) {
  try {
    return memory[k] ?? JSON.parse(localStorage.getItem('inklab.' + k)) ?? init
  } catch {
    return init
  }
}
const locale = new URLSearchParams(location.search).get('lang')
let en = locale === 'en' || (locale !== 'zh' && read('english', false)),
  filter = 0,
  stars = read('stars', []),
  checks = read('checks', {}),
  scope = -1
let draft = {}
let active = -1,
  stop,
  toastTimer,
  zoom = 1,
  conditions = 0,
  option = 0,
  sim,
  peer,
  dual = false,
  peerIndex = 1,
  otherDraft = {}
const t = (cn, eng) => (Array.isArray(cn) ? cn[+en] : en ? eng : cn)
const num = (i) => String(i + 1).padStart(2, '0')
const updateNotice = watchVersion(import.meta.url, t)
const tabs = (items, n, act) =>
  items
    .map(
      (x, i) =>
        `<button data-act="${act}" data-i="${i}" aria-pressed="${n === i}">${t(x)}</button>`,
    )
    .join('')
const iname = (key, action, title, attr = '', size = 19) =>
  `<button class="icon" data-act="${action}" title="${title}" aria-label="${title}" ${attr}>${icon(key, size)}</button>`
const git = () =>
  `<a class="git" href="${repo}" target="_blank" rel="noopener" aria-label="GitHub">${icon('github', 20)}<span>GitHub</span></a>`
const closeBtn = () => iname('close', 'close', t('关闭', 'Close'))
const fave = (i) =>
  `<button data-act="star" data-i="${i}" aria-pressed="${stars.includes(i)}" class="fave icon" aria-label="${t('收藏实验', 'Save lab')} ${num(i)}">${icon('book', 18, stars.includes(i) ? 'currentColor' : 'none')}</button>`
function toast(msg, undo, restored) {
  const el = $('#toast')
  el.textContent = msg
  if (undo) {
    const button = document.createElement('button')
    button.textContent = t('撤销', 'Undo')
    button.onclick = () => {
      if (undo() !== false) toast(restored || t('已恢复勾选', 'Checks restored'))
    }
    el.append(button)
  }
  el.classList.add('up')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(
    () => {
      el.classList.remove('up')
      el.replaceChildren()
    },
    undo ? 8000 : 2300,
  )
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
    if (modal.open && $('#prompt')) {
      const button = modal.querySelector('[data-act=prompt]')
      button.innerHTML = icon('check', 16) + t('已复制', 'Copied')
      button.classList.add('copied')
    } else toast(t('已复制到剪贴板', 'Copied to clipboard'))
  } catch {
    openDialog(t('请手动复制', 'Copy manually'), '<textarea readonly rows="9"></textarea>')
    $('dialog textarea').value = text
    $('dialog textarea').select()
  }
}
function header(page) {
  const nav = [
    ['home', '首页', 'Home'],
    ['labs', '交互实验', 'Labs'],
    ['work', '工作实战', 'Workshops'],
    ['checklist', '评审清单', 'Checklist'],
  ]
  $('#top').innerHTML =
    `<div class="wrap barline">${brand(t)}<nav id="nav">${nav.map(([path, cn, eng]) => `<a href="#${path}" ${page === path ? 'aria-current="page"' : ''}>${t(cn, eng)}</a>`).join('')}<button data-act="skill">AI Skill ${icon('out', 14)}</button></nav>
 <div class="tools"><button data-act="search" class="search" aria-label="${t('搜索', 'Search')}">${icon('search', 18)}<span>${t('搜索', 'Search')}</span><kbd>${navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'} K</kbd></button>
 <button data-act="lang" aria-label="${t('Switch to English', '切换中文')}" class="lang">${icon('globe', 17)} ${t('EN', '中文')}</button>${git()}
 ${iname('menu', 'menu', t('导航', 'Menu'), 'aria-controls="nav" aria-expanded="false"')}</div></div>`
  $('footer').innerHTML =
    `<div class="wrap foot">${brand(t)}<span>${t('为设计师、产品经理和开发者而作', 'Built for designers, product managers and developers')}</span><button data-act="skill">AI Skill ${icon('out', 14)}</button>${git()}</div>`
}
function experiments() {
  main.innerHTML = `<section class="hero"><div class="wrap">
 <div class="intro"><div class="eyebrow"><i></i> INTERACTIVE UX LAB</div>
 <h1>${t('设计决策<span>实验室</span>', 'UX Decision <span>Lab</span>')}</h1>
 <p>${t('1,000 条商品资料中，17 条缺编号。<br>切换业务规则，看看剩下 983 条能不能先上线。', '17 out of 1,000 products are missing IDs. Change the business rule and see whether the other 983 can go live.')}</p>
 <div class="row"><a class="btn blue" data-open-import href="#lab/import">${t('试试批量导入', 'Try bulk import')} ${icon('arrow', 19)}</a><a class="btn" href="#library/all">${icon('layers')}${t('全部 30 个实验', 'All 30 labs')}</a></div></div>
 <section class="import-preview" aria-label="${t('批量导入预览', 'Import preview')}"></section>
 </div></section><section class="wrap library" id="library"></section>`
  preview(0)
  library()
}
function library() {
  const matches = (i) =>
    !audience ||
    (audience === 4
      ? stars.includes(i)
      : audience === 3
        ? !!labs[i].audience
        : audience === side(i))
  const topics = groups.map((g, n) => [
    n,
    n ? t(g) : t('全部主题', 'All topics'),
    false,
    labs.filter((l, i) => matches(i) && (!n || l.group === n)).length,
  ])
  const count = topics[filter][3]
  let items = labs
    .map((l, i) =>
      matches(i) && (!filter || filter === l.group)
        ? `
 <article class="labcard" style="--bg:${colors[i][0]};--color:${colors[i][1]}"><a href="#lab/${l.id}"><div class="poster"><small>EXP. ${num(i)}</small>${poster(i < 24 ? i : i + 20, en)}</div>
 <div class="summary"><h3>${t(l.title)}${icon('out', 19)}</h3><p>${t(l.desc)}</p><div class="metadata">${t(audiences[side(i)])} <span>${t(groups[l.group])}</span><span>${icon('time', 14)}${i === 2 ? '3' : '2'} min</span></div></div></a>${fave(i)}</article>`
        : '',
    )
    .join('')
  $('#library').innerHTML =
    `<div class="section-head"><h2>${t('交互实验', 'Experiments')} <sup aria-live="polite">${count}</sup></h2><div class="filters"><div class="audiences">${tabs(audiences, audience, 'audience')}</div><div class="refine">${picker(t('主题筛选', 'Topic filter'), topics, filter, 'id="category"')}<button data-act="saved" aria-pressed="${audience === 4}">${icon('book', 15)}${t('收藏', 'Saved')}${stars.length ? ' ' + stars.length : ''}</button></div></div></div>
 <div class="cards">${items || `<div class="empty">${icon('book', 32)}<h3>${filter ? t('这个主题下没有匹配的实验', 'No labs for this topic') : t('这里还没有收藏的实验', 'No saved experiments here')}</h3><p>${filter ? t('切换主题，或清除筛选查看全部实验。', 'Change topic or show all labs.') : t('点击实验封面右上角的书签，在这台设备上保存。', 'Use the bookmark on a lab cover to save it on this device.')}</p><button class="btn" data-act="audience" data-i="0">${t('浏览全部', 'View all')}</button></div>`}</div>`
  $('#category').onchange = (e) => {
    filter = +e.target.value
    library()
    $('#category').focus({ preventScroll: true })
  }
}
const pageTitle = (label, title, desc) =>
  `<div class="pagehead"><div class="eyebrow"><i></i>${label}</div><h1>${title}</h1><p>${desc}</p></div>`
const knowledge = (i, j, simple = false) =>
  `<button class="concept" data-act="card" data-i="${i}" data-j="${j}"><span class="mark" style="background:${colors[i][1]}"></span>${simple ? t(...plain[labs[i].id][j].slice(0, 2)) : t(labs[i].cards[j][0])} ${icon('out', 15)}</button>`
function home() {
  main.innerHTML = `${introduction(t)}
 <section class="wrap questions" id="guide-cards" tabindex="-1">
 <div class="section-head"><h2>${t('从一个问题读懂设计', 'Explore design through questions')}</h2><a class="textbtn" href="#labs">${t('全部实验', 'All labs')} ${icon('arrow', 16)}</a></div>
 <p>${t('挑一个熟悉的话题。点彩色标题，亲手做实验。点下面的小问题，用一个例子读懂原因。', 'Choose a topic. Open a colored heading to try an experiment or select a question below it for a short explanation.')}</p>
 <div id="topic-panel"></div></section>
 ${toolGuide(t)}`
  preview(0)
  initTicket(main, t)
  mapTree()
}
function mapTree() {
  const section = labs.slice(mapIndex * 6, mapIndex * 6 + 6)
  $('#topic-panel').innerHTML =
    ` <div class="tracks">${tabs(tracks, mapIndex, 'track')}</div>${trackIntro(mapIndex, t)}<div class="mapbox"><div class="zoom">${iname('minus', 'zoom', '−', 'data-i="-1"')}<button data-act="zoom" data-i="0">100%</button>${iname('plus', 'zoom', '+', 'data-i="1"')}</div>
 <div class="scrollmap"><div class="tree">
 <svg class="branches" viewBox="0 0 1080 540" aria-hidden="true">${section
   .map((l, i) => {
     let x = i < 3 ? 320 : 760,
       y = 100 + (i % 3) * 170
     return `<path d="M540 270 C${x} 270 540 ${y} ${x} ${y}" stroke="${colors[i + mapIndex * 6][1]}" fill="none" stroke-width="2"/>`
   })
   .join('')}</svg>
 <div class="root"><img alt="" src="./assets/mark.svg?v=10" width="36" height="36">${t(tracks[mapIndex])}</div>
 ${section.map((l, i) => `<div class="branch b${i}" style="--c:${colors[i + mapIndex * 6][1]};--bg:${colors[i + mapIndex * 6][0]};--y:${100 + (i % 3) * 170}px"><a href="#lab/${l.id}"><small>${num(i + mapIndex * 6)}</small>${t(labQuestions[l.id])}</a><div>${knowledge(i + mapIndex * 6, 0, true)}${knowledge(i + mapIndex * 6, 1, true)}</div></div>`).join('')}</div></div></div>`
  scale()
}
function scale() {
  const el = $('.tree')
  if (!el) return
  const section = $('.scrollmap')
  const width = section.clientWidth
  el.style.zoom = window.innerWidth <= 865 ? '1' : String(Math.min(1.12, width / 1080) * zoom)
  $('.zoom button:nth-child(2)').textContent = Math.round(zoom * 100) + '%'
}
const tasks = (i) => [...labs[i].cards.map((x) => t(x[2])), t(labs[i].check)]
const range = (target = scope) =>
  labs
    .map((_, i) => i)
    .filter(
      (i) =>
        target === -1 ||
        i === target ||
        (target === -2 && side(i) === 1) ||
        (target === -3 && side(i) === 2) ||
        (target === -4 && labs[i].audience),
    )
const scopeRoutes = ['', ...routes.slice(1, 4)]
const parseScope = (id) => {
  const category = scopeRoutes.indexOf(id)
  return category >= 0 ? -1 - category : labs.findIndex((l) => l.id === id)
}
const checkedCount = (i) => tasks(i).filter((_, j) => checks[i + '-' + j]).length
function markdown(list, ai = false) {
  const body = list
    .map(
      (i) => `## ${t(labs[i].title)}
${tasks(i)
  .map((q, j) => `- [${!ai && checks[i + '-' + j] ? 'x' : ' '}] ${q}`)
  .join('\n')}

${t(labs[i].metric)}
https://ink110.github.io/ink-ux-lab/${en ? '?lang=en' : ''}#lab/${labs[i].id}`,
    )
    .join('\n\n')
  return ai
    ? t(
        '请用下面的标准评审我的界面。先确认用户任务和业务限制，区分可见证据和待验证的推断。对每个问题写明影响、修改建议和一个可执行的验收用例。',
        'Review my interface using the following criteria. Identify the task and constraints. Separate observations from hypotheses. Include impact, a fix and a test for each issue.',
      ) +
        '\n\n' +
        body
    : '# Ink UX Lab · ' + t('设计评审清单', 'UX review') + '\n\n' + body
}
function checklist() {
  const ids = range()
  const groups = [t('全部实验', 'All labs'), ...audiences.slice(1).map((a) => t(a))].map(
    (title, n) => ({ title, ids: range(-1 - n) }),
  )
  const config = { t, scope, groups }
  main.innerHTML = `<section class="wrap page narrow review-list">${pageTitle('REVIEW CHECKLIST', t('设计评审清单', 'Design review checklist'), t('按场景检查设计细节，勾选进度自动保存在当前浏览器。', 'Review a design by scenario. Progress is saved in this browser.'))}
 <div class="scope-toolbar"><div class="actions">${scopeTrigger(config)}
 <div class="review-actions"> <button class="btn" data-act="clear">${icon('reset', 16)}${t('重置', 'Reset')}</button><button class="btn" data-act="download">${t('下载 .md', 'Save .md')}</button><button class="btn blue" data-act="copy">${icon('copy', 16)}${t('复制清单', 'Copy list')}</button></div></div>
 <div id="progress"></div></div>
 ${ids
   .map(
     (i) =>
       `<section class="panel checkgroup" data-lab-index="${i}"><a class="section-head" href="#lab/${labs[i].id}"><h3><small>EXP. ${num(i)}</small> ${t(labs[i].title)}</h3><span class="review-count"></span>${icon('out', 17)}</a>${tasks(
         i,
       )
         .map(
           (x, j) =>
             `<label><input type="checkbox" value="${i}-${j}" ${checks[i + '-' + j] ? 'checked' : ''}><span>${x}</span></label>`,
         )
         .join('')}</section>`,
   )
   .join('')}</section>`
  progress()
  $('#scope').onclick = () =>
    chooseReview({
      ...config,
      openDialog,
      completed: checkedCount,
      choose: (next) => {
        modal.close()
        if (scope !== next) {
          scope = next
          const id = scope >= 0 ? labs[scope].id : scopeRoutes[-1 - scope]
          history.replaceState(null, '', id ? '#checklist/' + id : '#checklist')
          updateNotice()
          checklist()
        }
        $('#scope').focus({ preventScroll: true })
      },
    })
  main.querySelectorAll('input').forEach(
    (el) =>
      (el.onchange = () => {
        checks[el.value] = el.checked
        save('checks', checks)
        progress()
      }),
  )
}
function progress() {
  const all = main.querySelectorAll('input').length,
    done = main.querySelectorAll('input:checked').length
  $('[data-act=clear]').disabled = !done
  for (const block of main.querySelectorAll('.checkgroup')) {
    const count = checkedCount(+block.dataset.labIndex)
    block.classList.toggle('complete', count === 3)
    block.querySelector('.review-count').textContent = count + ' / 3'
  }
  $('#progress').innerHTML =
    `<span>${t('已检查', 'Reviewed')} <b>${done}</b> / ${all}</span><progress aria-label="${t('已检查', 'Reviewed')}" value="${done}" max="${all}"></progress><b>${Math.round((done * 100) / all)}%</b>`
}
function lab(i) {
  const l = labs[i],
    next = labs[(i + 1) % labs.length],
    prev = labs[(i + labs.length - 1) % labs.length],
    practical = workCopy.find((w) => guides[w[0]].lab === l.id)
  const sideLink = (to, key) =>
    `<a class="icon" href="#lab/${to.id}" title="${t(to.title)}" aria-label="${key === 'prev' ? t('上一个实验', 'Previous lab') : t('下一个实验', 'Next lab')} · ${t(to.title)}">${icon(key, 17)}</a>`
  main.innerHTML = `<section class="wrap page detail" data-lab="${l.id}">
 <div class="section-head trail"><a href="#library">${icon('grid', 16)}${t('全部实验', 'All labs')}</a>
 <div>${sideLink(prev, 'prev')}<span class="lab-index">${num(i)} <i>/</i> ${labs.length}</span>${sideLink(next, 'next')}<em></em>${fave(i)}${iname('link', 'share', t('复制当前条件与方案链接', 'Copy link to this scenario and option'))}</div></div>
 <div class="lab-title">${pageTitle(t(audiences[side(i)]) + '　/　' + t(groups[l.group]), t(l.title), t(l.task))}</div>
 <div class="workbench">
 <div class="stage panel">
 <div id="controls"></div>
 <div class="sandbox">
 <div class="sample primary-sample"><div class="sample-name"></div><div class="shell"><div id="sim"></div></div></div>
 <div class="sample secondary-sample" hidden><div class="sample-name"></div><div class="shell"><div id="peer"></div></div></div>
 </div></div>
 <aside class="notes panel">
 <div class="label">${icon('tune', 17)}${t('切换场景', 'Scenario')}</div>
 <div class="scenarios" role="group" aria-label="${t('切换场景', 'Choose a scenario')}">${tabs(l.situations, conditions, 'condition')}</div>
 <div id="reason" aria-live="polite"></div>
 <div class="learn"><div class="label">${icon('read', 17)}${t('背后的设计原理', 'Design principles')}</div>
 <div class="row">${knowledge(i, 0)}${knowledge(i, 1)}</div></div></aside></div>
 <div class="review panel"><div><h3>${icon('target', 19)} ${t('如何验证', 'How to validate')}</h3><p>${t(l.metric)}</p></div><div class="row"><button class="btn" data-act="ai">${icon('copy', 16)}${t('复制 AI 评审指令', 'Copy AI prompt')}</button><a class="btn blue" href="#checklist/${l.id}">${t('查看评审清单', 'Review checklist')}${icon('arrow')}</a></div></div>
 ${l.source ? `<div class="reading"><div class="label">${t('案例线索', 'Case notes')} · ${t(l.source)}</div><p>${t(l.story)}</p><a class="textbtn" href="#lab/${l.related}">${t('关联实验', 'Related')} · ${t(labs.find((x) => x.id === l.related).title)} ${icon('arrow', 15)}</a></div>` : ''}
 ${practical ? `<a class="textbtn" href="#work/${practical[0]}">${t('工作实战', 'Workshop')} · ${t(practical[3], practical[4])} ${icon('arrow', 15)}</a>` : ''}
 <a class="next" href="#lab/${next.id}">${t('下一个实验', 'Next lab')} · ${t(next.title)} ${icon('arrow')}</a></section>`
  simulate()
}
function updateReason() {
  const l = labs[active]
  $('#reason').innerHTML =
    `<div class="rec">${icon('bolt', 16)}${t('建议采用', 'Recommended')} · ${t(l.options[conditions])}</div><p>${t(l.reasons[conditions])}</p>${conditions !== option && !dual ? `<button class="textbtn" data-act="option" data-i="${conditions}">${t('试试推荐方案', 'Try recommendation')} ${icon('arrow', 16)}</button>` : ''}`
  if (l.id === 'import' && !dual && conditions === option) {
    const next = 1 - conditions
    const label = next
      ? t('换成整批调价，重新模拟', 'Run with batch pricing')
      : t('换成独立商品，重新模拟', 'Run with individual items')
    $('#reason').insertAdjacentHTML(
      'beforeend',
      `<button class="textbtn" data-act="contrast-import" data-i="${next}">${label} ${icon('arrow', 16)}</button>`,
    )
  }
}
function updateControls() {
  const l = labs[active]
  const letters = l.options
    .map(
      (v, i) =>
        `<button data-act="option" data-i="${i}" aria-pressed="${i === option}"><b>${String.fromCharCode(65 + i)}</b>${t(v)}</button>`,
    )
    .join('')
  $('#controls').innerHTML =
    `<div class="seg" role="group" aria-label="${t('切换设计方案', 'Design option')}">${letters}</div>
 <div class="compare-hint">${icon('compare', 18)}${l.id === 'type' ? t('拖动任一滑块，同步对比字号', 'Drag either slider to sync sizes') : t('两个方案可以分别操作', 'Try each design independently')}</div>
 <div class="stage-tools"><button data-act="compare" aria-pressed="${dual}">${icon('compare', 17)}${dual ? t('退出对比', 'Exit split') : t('对比方案', 'Compare')}</button>${iname('reset', 'reset', t('重置练习', 'Reset exercise'), '', 17)}</div>`
}
function setupPeer() {
  const l = labs[active]
  peer?.stop?.()
  peer = null
  const second = $('.secondary-sample')
  second.hidden = !dual
  $('#peer').replaceChildren()
  $('.workbench').classList.toggle('dual', dual)
  if (!dual) {
    sim?.refresh?.()
    return
  }
  if (peerIndex === option || peerIndex >= l.options.length) peerIndex = option === 0 ? 1 : 0
  const label = (index, other) =>
    `<b>${String.fromCharCode(65 + index)}</b>${
      l.options.length === 2
        ? t(l.options[index])
        : picker(
            other ? t('第二个方案', 'Second design') : t('第一个方案', 'First design'),
            l.options.map((name, i) => [i, t(name), i === (other ? option : peerIndex)]),
            index,
            `data-side="${other ? 'other' : 'main'}"`,
          )
    }`
  $('.primary-sample .sample-name').innerHTML = label(option, false)
  $('.secondary-sample .sample-name').innerHTML = label(peerIndex, true)
  if (l.id === 'type') otherDraft.scale = draft.scale
  peer = simulator($('#peer'), active, conditions, peerIndex, t, otherDraft)
  sim?.refresh?.()
}
function toggleCompare() {
  dual = !dual
  peerIndex = option === 0 ? 1 : 0
  otherDraft = {}
  updateControls()
  setupPeer()
  updateReason()
  $('[data-act=compare]').focus({ preventScroll: true })
}
function simulate() {
  stop?.()
  peer = null
  updateControls()
  updateReason()
  sim = simulator($('#sim'), active, conditions, option, t, draft)
  setupPeer()
  stop = () => {
    sim?.stop?.()
    peer?.stop?.()
  }
}
main.addEventListener('change', (e) => {
  const side = e.target.dataset.side
  if (!side) return
  if (side === 'other') {
    peerIndex = +e.target.value
    otherDraft = {}
    setupPeer()
  } else {
    option = +e.target.value
    simulate()
  }
  main.querySelector('button[data-side="' + side + '"]').focus({ preventScroll: true })
})
main.addEventListener('railsize', (e) => {
  if (dual) (e.target.id === 'sim' ? peer : sim)?.sync(e.detail)
  const next = Number(e.detail >= 140)
  if (conditions !== next) {
    conditions = next
    $('.scenarios').innerHTML = tabs(labs[active].situations, conditions, 'condition')
    updateReason()
  }
})

function openDialog(title, body) {
  modal.innerHTML = `<div class="section-head"><h2 id="dialogtitle">${title}</h2>${closeBtn()}</div>${body}`
  modal.setAttribute('aria-labelledby', 'dialogtitle')
  if (!modal.open) modal.showModal()
  else modal.querySelector('button').focus()
  modal.scrollTop = 0
}
function card(i, j) {
  const l = labs[i],
    c = l.cards[j]
  const [question, enQuestion, story, enStory] = plain[l.id][j]
  openDialog(
    `${t(question, enQuestion)}<small class="proper-term">${t('设计里叫「', 'Design term · ')}${t(c[0])}${t('」', '')}</small>`,
    `<p class="simple-story">${t(story, enStory)}</p>
    <a class="btn blue" href="#lab/${l.id}">${t('动手试试', 'Try it')} ${icon('arrow', 16)}</a>
    <details class="deeper"><summary>${icon('read', 16)}${t('深入了解这个设计方法', 'Read the design principle')}${icon('down', 16)}</summary>
    <p>${t(c[1])}</p><div class="note"><div class="label">${t('检查自己的设计时，问一问', 'Ask when reviewing your work')}</div>${t(c[2])}</div></details>
    ${l.source ? `<p class="reading-source">${t('案例线索', 'Case notes')} · ${t(l.source)}</p>` : `<p class="reading-source">${t('延伸阅读', 'Further reading')} · <a class="textbtn" target="_blank" rel="noopener" href="${l.ref[1]}">${l.ref[0]} ↗</a></p>`}`,
  )
}
function skill() {
  openDialog(
    'Ink UX Review',
    `<p>${t('把实验中的判断方法带进 AI 设计评审。适用于能读取 SKILL.md 的编程助手，无需向本站上传项目。', 'Use the lab criteria in an assistant that supports SKILL.md. Your project stays off this site.')}</p>
 <div class="note"><strong>Codex</strong><p>${t('将下方文件保存为项目中的', 'Save the file in your project at')} <code>.agents/skills/ink-ux-review/SKILL.md</code>${t('，在新会话中输入以下指令。', ', then start a new session and try the prompt below.')}</p><div id="prompt">$ink-ux-review ${t('请评审当前界面的操作范围、反馈与出错恢复，给出可复现的验收步骤。', 'Review this interface for scope, feedback and recovery. Give reproducible acceptance tests.')}</div></div>
 <div class="row"><a href="./skills/ink-ux-review/SKILL.md" download="SKILL.md" class="btn blue">${icon('download', 17)} SKILL.md</a><button class="btn" data-act="prompt">${icon('copy', 16)}${t('复制指令', 'Copy prompt')}</button><a class="textbtn" href="${repo}/tree/main/skills/ink-ux-review" target="_blank" rel="noopener">GitHub ↗</a></div>`,
  )
}
function search() {
  const names = [
    t('全部', 'All'),
    t('交互实验', 'Labs'),
    t('工作工具', 'Tools'),
    t('知识卡', 'Lessons'),
  ]
  const symbols = ['', 'cursor', 'bag', 'read']
  const entries = []
  const add = (kind, title, sub, link, words) =>
    entries.push({
      kind,
      title,
      sub,
      link,
      index: [title, sub, ...words].flat(Infinity).join(' ').toLowerCase(),
    })
  labs.forEach((l, i) => {
    add(1, t(l.title), t(labQuestions[l.id]), `href="#lab/${l.id}"`, [
      l.title,
      l.desc,
      l.story,
      l.source,
      l.task,
      l.options,
      l.situations,
      labQuestions[l.id],
      audiences[side(i)],
      l.audience ? ['心理学', 'psychology', l.cards.map((c) => c[0])] : [],
      side(i) === 1 ? 'B 端 B端 B2B' : 'C 端 C端 consumer',
    ])
  })
  workCopy.forEach((w, i) =>
    add(2, t(w[1], w[2]), t(jobs[w[0]]), `href="#work/${w[0]}"`, [
      w.slice(1, 7),
      jobs[w[0]],
      synonyms[w[0]] || '',
      guides[w[0]].format || '',
      'markdown md',
      i >= 4 && i < 7 ? 'pptx 幻灯片 汇报 presentation' : '',
    ]),
  )
  labs.forEach((l, i) =>
    l.cards.forEach((c, j) => {
      const item = plain[l.id][j]
      add(
        3,
        t(item[0], item[1]),
        t(c[0]) + ' · ' + t(l.title),
        `data-act="card" data-i="${i}" data-j="${j}"`,
        [c, item, l.title],
      )
    }),
  )
  openDialog(
    t('搜索', 'Search'),
    `<div class="lookup">${icon('search', 22)}<input autofocus type="text" inputmode="search" id="query" placeholder="${t('搜实验、工具或知识卡', 'Search labs and tools')}" aria-label="${t('搜索', 'Search')}" autocomplete="off" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="results"><button class="clear-query" aria-label="${t('清空搜索', 'Clear search')}" hidden>${icon('close', 15)}</button></div>
 <div class="search-tabs">${names.map((n, i) => `<button data-kind="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
 <div id="results" role="listbox" aria-label="${t('搜索结果', 'Search results')}"></div>
 <div class="search-foot"><span role="status"></span><div><kbd>↑</kbd><kbd>↓</kbd> ${t('选择', 'Navigate')} <kbd>↵</kbd> ${t('打开', 'Open')} <kbd>esc</kbd> ${t('关闭', 'Close')}</div></div>`,
  )
  const q = $('#query'),
    results = $('#results')
  let kind = 0,
    items = [],
    selected = -1
  const select = (i, scroll = true) => {
    if (!items.length) return
    items[selected]?.setAttribute('aria-selected', 'false')
    selected = (i + items.length) % items.length
    const current = items[selected]
    current.setAttribute('aria-selected', 'true')
    q.setAttribute('aria-activedescendant', current.id)
    if (scroll) {
      const top = current.offsetTop,
        bottom = top + current.offsetHeight
      if (top < results.scrollTop) results.scrollTop = top
      else if (bottom > results.scrollTop + results.clientHeight)
        results.scrollTop = bottom - results.clientHeight
    }
  }
  const renderResults = () => {
    $('.clear-query').hidden = !q.value
    const term = q.value.trim().normalize('NFKC').toLowerCase()
    const hits = entries.filter(
      (item) =>
        (!kind || item.kind === kind) &&
        term.split(/\s+/).every((word) => item.index.includes(word)),
    )
    if (term)
      hits.sort(
        (a, b) =>
          Number(b.title.toLowerCase().includes(term)) -
          Number(a.title.toLowerCase().includes(term)),
      )
    else if (!kind)
      hits.sort(
        (a, b) =>
          Number(/lab\/type"|work\/contrast"|work\/annual"|lab\/undo"/.test(b.link)) -
          Number(/lab\/type"|work\/contrast"|work\/annual"|lab\/undo"/.test(a.link)),
      )
    results.innerHTML =
      hits
        .map(({ kind: k, title, sub, link }, i) => {
          const tag = k === 3 ? 'button' : 'a'
          return `<${tag} ${link} role="option" id="hit-${i}" aria-selected="false" tabindex="-1" class="find-${k}"><i>${icon(symbols[k], 17)}</i><span><b>${title}</b><small>${sub}</small></span><em>${names[k]}</em>${icon('enter', 15)}</${tag}>`
        })
        .join('') ||
      `<p>${t('没有找到匹配项。试试「车票」「断网」或「年度」。', 'No matches. Try “ticket”, “offline” or “annual”.')}</p>`
    $('.search-foot span').textContent = t(hits.length + ' 个结果', hits.length + ' results')
    items = [...results.children].filter((n) => n.id)
    selected = -1
    q.removeAttribute('aria-activedescendant')
    results.scrollTop = 0
    select(0, false)
  }
  for (const filter of modal.querySelectorAll('[data-kind]'))
    filter.onclick = () => {
      kind = +filter.dataset.kind
      modal
        .querySelectorAll('[data-kind]')
        .forEach((x) => x.setAttribute('aria-pressed', x === filter))
      q.focus()
      renderResults()
    }
  results.onpointermove = (e) => {
    const hit = e.target.closest('[role=option]')
    if (hit && e.pointerType === 'mouse' && items.indexOf(hit) !== selected)
      select(items.indexOf(hit), false)
  }
  $('.clear-query').onclick = () => {
    q.value = ''
    renderResults()
    q.focus()
  }
  q.oninput = renderResults
  q.onkeydown = (e) => {
    if (e.isComposing) return
    if (['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
      e.preventDefault()
      if (e.key === 'Enter') items[selected]?.click()
      else select(selected + (e.key === 'ArrowDown' ? 1 : -1))
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      modal.close()
    }
  }
  q.focus()
  renderResults()
}
function render(keep = false) {
  const previous = $('#nav [aria-current]')?.getBoundingClientRect()
  stop?.()
  modal.close()
  main.onclick = main.oninput = null
  sim = peer = null
  if (!keep) {
    dual = false
    otherDraft = {}
  }
  stop = null
  const [page, id, scenario, variant, view, size] = location.hash.slice(1).split('/')
  active = page === 'lab' ? labs.findIndex((l) => l.id === id) : -1
  document.documentElement.lang = en ? 'en' : 'zh-CN'
  // Keep #map links on the homepage and #library links in the experiment catalog.
  const section = ['lab', 'labs', 'library'].includes(page)
    ? 'labs'
    : ['work', 'checklist'].includes(page)
      ? page
      : 'home'
  const titles = {
    home: t('设计评审有分歧？动手试一遍。', 'Design debate? Try both ways.'),
    labs: active >= 0 ? t(labs[active].title) : t('交互实验', 'Labs'),
    checklist: t('评审清单', 'Checklist'),
    work: t('工作实战', 'Workshops'),
  }
  document.title = titles[section] + ' · Ink UX Lab'
  header(section)
  if (active >= 0) {
    if (!keep) {
      const labData = labs[active]
      const index = (key, items) => items.findIndex((_, i) => String(i) === key)
      conditions = Math.max(0, index(scenario, labData.situations))
      const selected = index(variant, labData.options)
      option = selected < 0 ? conditions : selected
      draft = {}
      if (view === 'split' || view === 'single') {
        dual = view === 'split'
        peerIndex = option === 0 ? 1 : 0
        if (id === 'type' && Number(size) >= 100 && Number(size) <= 200 && Number(size) % 5 === 0)
          draft.scale = Number(size)
        if (dual && id !== 'type' && index(size, labData.options) >= 0 && Number(size) !== option)
          peerIndex = Number(size)
      }
    }
    lab(active)
  } else if (page === 'work') {
    const w = workCopy.find((x) => x[0] === id)
    if (w) document.title = t(w[1], w[2]) + ' · Ink UX Lab'
    stop = showWork(main, id, t, copy, toast)
  } else if (section === 'home') {
    const idx = page === 'map' ? Number(id) : 0
    if (!keep) mapIndex = Number.isInteger(idx) && idx >= 0 && idx < tracks.length ? idx : 0
    zoom = 1
    home()
  } else if (page === 'checklist') {
    if (!keep) scope = parseScope(id)
    checklist()
  } else {
    if (page !== 'library' && !keep) {
      filter = 0
      audience = 0
    }
    if (page === 'library' && routes.includes(id) && !keep) {
      audience = routes.indexOf(id)
      filter = 0
    }
    experiments()
  }
  if (previous && !keep) revealPage(previous)
  updateNotice()
  if (!keep) {
    if (page === 'library') $('#library').scrollIntoView()
    else if (page === 'map' && id && /^(tools|[0-4])$/.test(id)) {
      const target = $(id === 'tools' ? '#guide-tools' : '#guide-cards')
      target.scrollIntoView()
      target.focus({ preventScroll: true })
      return
    } else scrollTo(0, 0)
    main.focus({ preventScroll: true })
  }
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]'),
    nav = $('nav'),
    menu = $('[data-act=menu]')
  if (!menu.contains(e.target)) {
    nav.classList.remove('open')
    menu.setAttribute('aria-expanded', 'false')
  }
  if (e.target === modal) {
    const r = modal.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      modal.close()
  }
  const link = e.target.closest('a')
  if (link?.hash && link.origin === location.origin && link.target !== '_blank') {
    modal.close()
    if (link.classList.contains('brand')) greet(e, link)
    if (link.hash === location.hash) {
      e.preventDefault()
      if (link.hash.startsWith('#library')) $('#library')?.scrollIntoView()
      else if (link.hash === '#map/tools') $('#guide-tools')?.scrollIntoView()
      else if (/^#map\/[0-4]$/.test(link.hash)) $('#guide-cards')?.scrollIntoView()
      else scrollTo(0, 0)
    }
  }
  if (!el) return
  const i = +el.dataset.i
  switch (el.dataset.act) {
    case 'jump-work': {
      const target = $(['.writer', '.result', '.result>.row'][i])
      if (!target) break
      target.tabIndex = -1
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: i === 2 ? 'center' : 'start' })
      break
    }
    case 'menu':
      menu.setAttribute('aria-expanded', nav.classList.toggle('open'))
      break
    case 'lang': {
      en = !en
      save('english', en)
      const url = new URL(location.href)
      url.searchParams.set('lang', en ? 'en' : 'zh')
      history.replaceState(null, '', url)
      render(true)
      break
    }
    case 'close':
      modal.close()
      break
    case 'skill':
      skill()
      break
    case 'search':
      search()
      break
    case 'card':
      card(i, +el.dataset.j)
      break
    case 'preview':
      preview(i)
      document.querySelector('[data-act=preview][aria-pressed=true]').focus({ preventScroll: true })
      break
    case 'track':
      mapIndex = i
      zoom = 1
      history.replaceState(null, '', '#map/' + i)
      mapTree()
      $('.tracks [aria-pressed=true]').focus({ preventScroll: true })
      break
    case 'saved':
      audience = audience === 4 ? 0 : 4
      filter = 0
      history.replaceState(null, '', '#library/' + routes[audience])
      library()
      $('[data-act=saved]').focus({ preventScroll: true })
      break
    case 'audience':
      audience = i
      filter = 0
      history.replaceState(null, '', '#library/' + routes[i])
      library()
      $('.filters [aria-pressed=true]').focus({ preventScroll: true })
      break
    case 'star':
      stars = stars.includes(i) ? stars.filter((x) => x !== i) : [...stars, i]
      save('stars', stars)
      if (active >= 0) el.outerHTML = fave(i)
      else library()
      document.querySelector('.fave[data-i="' + i + '"]')?.focus({ preventScroll: true })
      toast(
        stars.includes(i) ? t('已收藏实验', 'Lab saved') : t('已取消收藏', 'Removed from saved'),
      )
      break
    case 'zoom':
      zoom = i ? Math.min(1.6, Math.max(0.7, zoom + i * 0.15)) : 1
      scale()
      break
    case 'compare':
      toggleCompare()
      break
    case 'contrast-import':
    case 'condition':
      if (i === conditions && i === option && labs[active].id !== 'type') break
      if (labs[active].id === 'type') draft.scale = i ? 150 : 100
      conditions = i
      // In split view the same design must stay on each side across scenario changes.
      if (!dual) option = i
      otherDraft = {}
      $('.scenarios').innerHTML = tabs(labs[active].situations, i, 'condition')
      simulate()
      if (el.dataset.act === 'contrast-import') {
        $('#sim [data-do=step]').click()
        $('[data-act=contrast-import]').focus({ preventScroll: true })
        $('#sim .figures').scrollIntoView({ block: 'nearest' })
      } else $('.scenarios [aria-pressed=true]').focus({ preventScroll: true })
      break
    case 'option':
      if (option !== i) {
        option = i
        simulate()
        $('.seg [aria-pressed=true]').focus({ preventScroll: true })
      }
      break
    case 'reset':
      draft = {}
      otherDraft = {}
      simulate()
      toast(t('已重置当前练习', 'Exercise reset'))
      $('[data-act=reset]').focus({ preventScroll: true })
      break
    case 'clear': {
      const previous = Object.keys(checks).filter(
        (key) => checks[key] && range().includes(Number(key.split('-')[0])),
      )
      if (!previous.length) break
      previous.forEach((key) => delete checks[key])
      save('checks', checks)
      checklist()
      toast(t('已重置 ' + previous.length + ' 项', previous.length + ' checks cleared'), () => {
        previous.forEach((key) => (checks[key] = true))
        save('checks', checks)
        if ($('#scope')) checklist()
      })
      break
    }
    case 'share': {
      const url = new URL(location.href)
      url.search = en ? '?lang=en' : '?lang=zh'
      url.hash = `lab/${labs[active].id}/${conditions}/${option}`
      if (dual || draft.scale != null)
        url.hash += '/' + (dual ? 'split' : 'single') + '/' + (draft.scale ?? peerIndex)
      copy(url.href)
      break
    }
    case 'download': {
      const file = new Blob([markdown(range()) + '\n'], { type: 'text/markdown;charset=utf-8' })
      const a = document.createElement('a')
      a.href = URL.createObjectURL(file)
      a.download = `ink-review-${labs[scope]?.id || scopeRoutes[-1 - scope] || 'all'}-${en ? 'en' : 'zh'}.md`
      document.body.append(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(a.href), 30000)
      break
    }
    case 'copy':
      copy(markdown(range()))
      break
    case 'ai':
      copy(
        markdown([active], true) +
          '\n\n' +
          t('业务条件', 'Context') +
          ' · ' +
          t(labs[active].situations[conditions]) +
          '\n' +
          t('待评审方案', 'Review this option') +
          ' · ' +
          t(labs[active].options[option]),
      )
      break
    case 'prompt':
      copy($('#prompt').textContent)
      break
  }
})
addEventListener('keydown', (e) => {
  if (document.querySelector('#work-dialog[open]')) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') e.preventDefault()
    return
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (modal.open && $('#query')) modal.close()
    else search()
  }
  if (e.key === 'Escape' && !modal.open) {
    $('nav').classList.remove('open')
    $('[data-act=menu]').setAttribute('aria-expanded', 'false')
    if ($('#peer')?.contains(document.activeElement)) peer?.escape?.()
    else sim?.escape?.()
  }
})
addEventListener('resize', scale)
addEventListener('hashchange', () => render())
render()

// The preview uses the same initial receipt and business rules as lab/import.
function preview(index) {
  const batch = index === 1
  $('[data-open-import]').href = batch ? '#lab/import/1/1' : '#lab/import'
  const options = [
    ['独立商品', 'Individual items'],
    ['整批调价', 'Batch pricing'],
  ]
  $('.import-preview').innerHTML =
    '<div class="receipt-head"><strong>' +
    t('批量导入 · 模拟结果', 'Bulk import · Simulation') +
    '</strong><span>' +
    icon('layers', 16) +
    (batch ? 'prices.csv' : 'products.csv') +
    '</span></div>' +
    '<div class="preview-switch">' +
    tabs(options, index, 'preview') +
    '</div>' +
    '<div class="preview-data" aria-live="polite">' +
    '<div>' +
    t('已生效', 'Active') +
    '<div><output>' +
    (batch ? 0 : 983) +
    '</output> / 1,000</div></div>' +
    '<div class="preview-counts"><div>' +
    t('校验通过', 'Valid') +
    '<b>983</b></div><div>' +
    t('缺商品编号', 'Missing ID') +
    '<b>17</b></div></div></div>' +
    '<div class="preview-track"><i style="width:' +
    (batch ? 0 : 98.3) +
    '%"></i></div>' +
    '<p>' +
    (batch
      ? t(
          '同一批价格需要同时生效，修好 17 条后整批提交。',
          'Prices must change together. Fix 17 IDs, then submit all rows.',
        )
      : t(
          '每条资料独立生效，只需修正并重试剩下的 17 条。',
          'Each item is independent. Fix and retry just the 17 missing IDs.',
        )) +
    '</p>' +
    '<a href="#checklist/import">' +
    t('查看这道题的评审清单', 'View review checklist') +
    icon('arrow', 17) +
    '</a>'
}
