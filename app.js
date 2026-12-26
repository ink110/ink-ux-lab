import { labs, groups } from './content.js'
import { icon, colors, poster, stack } from './art.js'
import { simulator } from './experiments.js'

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
  sim
const t = (cn, eng) => (Array.isArray(cn) ? cn[+en] : en ? eng : cn)
const num = (i) => String(i + 1).padStart(2, '0')
const brand = () =>
  `<a href="#home" class="brand" aria-label="Ink UX Lab"><img src="./assets/mark.svg" width="35" height="35" alt="">Ink UX Lab</a>`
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
function toast(msg) {
  const el = $('#toast')
  el.textContent = msg
  el.classList.add('up')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => el.classList.remove('up'), 2300)
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
    toast(t('已复制到剪贴板', 'Copied to clipboard'))
  } catch {
    openDialog(t('请手动复制', 'Copy manually'), '<textarea readonly rows="9"></textarea>')
    $('dialog textarea').value = text
    $('dialog textarea').select()
  }
}
function header(page) {
  const nav = [
    ['home', '实验室', 'Labs'],
    ['map', '知识地图', 'Knowledge map'],
    ['checklist', '评审清单', 'Checklist'],
  ]
  $('#top').innerHTML =
    `<div class="wrap barline">${brand()}<nav id="nav">${nav.map(([path, cn, eng]) => `<a href="#${path}" ${page === path ? 'aria-current="page"' : ''}>${t(cn, eng)}</a>`).join('')}<button data-act="skill">AI Skill ${icon('out', 14)}</button></nav>
 <div class="tools"><button data-act="search" class="search" aria-label="${t('搜索', 'Search')}">${icon('search', 18)}<span>${t('搜索', 'Search')}</span><kbd>${navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'} K</kbd></button>
 <button data-act="lang" aria-label="${t('Switch to English', '切换中文')}" class="lang">${icon('globe', 17)} ${t('EN', '中文')}</button>${git()}
 ${iname('menu', 'menu', t('导航', 'Menu'), 'aria-controls="nav" aria-expanded="false"')}</div></div>`
  $('footer').innerHTML =
    `<div class="wrap foot">${brand()}<span>${t('为设计师、产品经理和开发者而作', 'Built for designers, product managers and developers')}</span><button data-act="skill">AI Skill ${icon('out', 14)}</button>${git()}</div>`
}
function home() {
  main.innerHTML = `<section class="hero"><div class="wrap">
 <div class="intro"><div class="eyebrow"><i></i> INTERACTIVE UX LAB</div>
 <h1>${t('设计决策<span>实验室</span>', 'UX Decision <span>Lab</span>')}</h1>
 <p>${t('亲手体验不同的交互方案，理解设计背后的取舍。<br>把每一次实验，变成下一次评审的依据。', 'Compare interfaces, explore trade-offs and bring what you learn to your next design review.')}</p>
 <div class="row"><a class="btn blue" href="#lab/selection">${t('开始实验', 'Start a lab')} ${icon('arrow', 19)}</a><a class="btn" href="#map">${icon('map')}${t('探索知识地图', 'Knowledge map')}</a></div></div>
 <button class="blueprint" data-act="stack" aria-pressed="false" aria-label="${t('展开或收合图层', 'Explode or collapse layers')}">${stack(en)}<span class="layer-btn">${icon('layers', 16)}<span>${t('收合图层', 'Collapse')}</span></span></button>
 </div></section><section class="wrap library" id="library"></section>`
  library()
}
function library() {
  let items = labs
    .map((l, i) =>
      filter === 0 || filter === l.group || (filter === 4 && stars.includes(i))
        ? `
 <article class="labcard" style="--bg:${colors[i][0]};--color:${colors[i][1]}"><a href="#lab/${l.id}"><div class="poster"><small>EXP. ${num(i)}</small>${poster(i)}</div>
 <div class="summary"><h3>${t(l.title)}${icon('out', 19)}</h3><p>${t(l.desc)}</p><div class="metadata">${t(groups[l.group])}<span>${icon('time', 14)}${i === 2 ? '3' : '2'} min</span></div></div></a>${fave(i)}</article>`
        : '',
    )
    .join('')
  $('#library').innerHTML =
    `<div class="section-head"><h2>${t('交互实验', 'Experiments')} <sup>06</sup></h2><div class="filters">${tabs(groups, filter, 'filter')}<button data-act="filter" data-i="4" aria-pressed="${filter === 4}">${icon('book', 15)}${t('收藏', 'Saved')}${stars.length ? ' ' + stars.length : ''}</button></div></div>
 <div class="cards">${items || `<div class="empty">${icon('book', 32)}<h3>${t('还没有收藏实验', 'No saved experiments yet')}</h3><p>${t('点击实验封面右上角的书签，在这台设备上保存。', 'Use the bookmark on a lab cover to save it on this device.')}</p><button class="btn" data-act="filter" data-i="0">${t('浏览全部', 'View all')}</button></div>`}</div>`
}
const pageTitle = (label, title, desc) =>
  `<div class="pagehead"><div class="eyebrow"><i></i>${label}</div><h1>${title}</h1><p>${desc}</p></div>`
const knowledge = (i, j) =>
  `<button class="concept" data-act="card" data-i="${i}" data-j="${j}"><span class="mark" style="background:${colors[i][1]}"></span>${t(labs[i].cards[j][0])} ${icon('out', 15)}</button>`
function map() {
  main.innerHTML = `<section class="wrap page">
 ${pageTitle('KNOWLEDGE MAP', t('知识地图', 'Knowledge map'), t('从 6 个实验出发，探索 12 个设计概念。点击分支查看知识卡。', 'Explore twelve design concepts across six labs. Open a branch to read its card.'))}
 <div class="mapbox"><div class="zoom">${iname('minus', 'zoom', '−', 'data-i="-1"')}<button data-act="zoom" data-i="0">100%</button>${iname('plus', 'zoom', '+', 'data-i="1"')}</div>
 <div class="scrollmap"><div class="tree">
 <svg class="branches" viewBox="0 0 1080 540" aria-hidden="true">${labs
   .map((l, i) => {
     let x = i < 3 ? 320 : 760,
       y = 100 + (i % 3) * 170
     return `<path d="M540 270 C${x} 270 540 ${y} ${x} ${y}" stroke="${colors[i][1]}" fill="none" stroke-width="2"/>`
   })
   .join('')}</svg>
 <div class="root"><img alt="" src="./assets/mark.svg" width="36">Ink UX Lab</div>
 ${labs.map((l, i) => `<div class="branch b${i}" style="--c:${colors[i][1]};--bg:${colors[i][0]};--y:${100 + (i % 3) * 170}px"><a href="#lab/${l.id}"><small>${num(i)}</small>${t(l.title)}</a><div>${knowledge(i, 0)}${knowledge(i, 1)}</div></div>`).join('')}</div></div></div></section>`
  scale()
}
function scale() {
  const el = $('.tree')
  if (!el) return
  const section = $('.scrollmap')
  const width = section.clientWidth
  el.style.zoom = width < 770 ? '1' : String(Math.min(1.12, width / 1080) * zoom)
  $('.zoom button:nth-child(2)').textContent = Math.round(zoom * 100) + '%'
}
const tasks = (i) => [...labs[i].cards.map((x) => t(x[2])), t(labs[i].check)]
const range = () => labs.map((_, i) => i).filter((i) => scope === -1 || i === scope)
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
  main.innerHTML = `<section class="wrap page narrow">${pageTitle('REVIEW CHECKLIST', t('设计评审清单', 'Review checklist'), t('逐项核对你的设计，进度保存在当前浏览器。可复制或下载 Markdown 文件。', 'Check your work. Progress stays in this browser. Copy or download your list as Markdown.'))}
 <div class="actions"><select aria-label="${t('选择实验', 'Select lab')}" id="scope"><option value="-1">${t('全部实验', 'All labs')}</option>${labs.map((l, i) => `<option value="${i}" ${scope === i ? 'selected' : ''}>${num(i)} · ${t(l.title)}</option>`).join('')}</select>
 <button class="btn" data-act="clear">${icon('reset', 16)}${t('重置', 'Reset')}</button><button class="btn" data-act="download">${t('下载 .md', 'Save .md')}</button><button class="btn blue" data-act="copy">${icon('copy', 16)}${t('复制清单', 'Copy list')}</button></div>
 <div id="progress"></div>
 ${ids
   .map(
     (i) =>
       `<section class="panel checkgroup"><a class="section-head" href="#lab/${labs[i].id}"><h3><small>EXP. ${num(i)}</small> ${t(labs[i].title)}</h3>${icon('out')}</a>${tasks(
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
  $('#scope').onchange = (e) => {
    scope = +e.target.value
    checklist()
  }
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
  $('#progress').innerHTML =
    `<progress value="${done}" max="${all}"></progress><span>${done} / ${all}</span>`
}
function lab(i) {
  const l = labs[i],
    next = labs[(i + 1) % labs.length]
  main.innerHTML = `<section class="wrap page detail">
 <div class="section-head trail"><a href="#library">${icon('back')}${t('全部实验', 'All labs')}</a><div>${fave(i)}${iname('link', 'share', t('复制当前条件与方案链接', 'Copy link to this scenario and option'))}</div></div>
 <div class="lab-title">${pageTitle('EXP. ' + num(i) + '  /  ' + t(groups[l.group]), t(l.title), t(l.task))}<div class="lab-stamp" style="--bg:${colors[i][0]}">${poster(i)}</div></div>
 <div class="workbench"><div class="panel stage"><div id="controls"></div>
 <div class="sandbox"><div class="shell"><div class="shelltop"><b></b><b></b><b></b><small>${t('模拟环境', 'SANDBOX')}</small><button data-act="reset">${icon('reset', 14)}${t('重试', 'Reset')}</button></div><div id="sim"></div></div></div></div>
 <aside class="panel notes"><div class="label">${t('业务条件', 'Business context')}</div><div class="scenarios">${tabs(l.situations, conditions, 'condition')}</div>
 <div id="reason"></div><div class="label">${t('相关知识卡', 'Related concepts')}</div><div class="row">${knowledge(i, 0)}${knowledge(i, 1)}</div></aside></div>
 <div class="review panel"><div><h3>${t('如何验证', 'How to validate')}</h3><p>${t(l.metric)}</p></div><div class="row"><button class="btn" data-act="ai">${icon('copy', 16)}${t('复制 AI 评审指令', 'Copy AI prompt')}</button><a class="btn blue" href="#checklist/${l.id}">${t('查看评审清单', 'Review checklist')}${icon('arrow')}</a></div></div>
 <a class="next" href="#lab/${next.id}">${t('下一个实验', 'Next lab')} · ${t(next.title)} ${icon('arrow')}</a></section>`
  simulate()
}
function simulate() {
  stop?.()
  const l = labs[active]
  $('#controls').innerHTML =
    `<div class="label">${t('对比方案', 'Compare')}</div><div class="seg">${tabs(l.options, option, 'option')}</div>`
  $('#reason').innerHTML =
    `<div class="rec">${icon('bolt', 16)} ${t('建议采用', 'Recommended')} · ${t(l.options[conditions])}</div><p>${t(l.reasons[conditions])}</p>${conditions !== option ? `<button class="textbtn" data-act="option" data-i="${conditions}">${t('试试推荐方案', 'Try recommendation')} ${icon('arrow', 16)}</button>` : ''}`
  sim = simulator($('#sim'), active, conditions, option, t, draft)
  stop = sim.stop
}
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
  openDialog(
    t(c[0]),
    `<p>${t(c[1])}</p><div class="note"><div class="label">${t('评审时问一问', 'Ask during review')}</div>${t(c[2])}</div><p>${t('延伸阅读', 'Further reading')} · <a class="textbtn" target="_blank" rel="noopener" href="${l.ref[1]}">${l.ref[0]} ↗</a></p><a class="btn blue" href="#lab/${l.id}">${t(l.title)}${icon('arrow')}</a>`,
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
  openDialog(
    t('搜索实验与知识卡', 'Search labs and concepts'),
    `<input autofocus type="search" id="query" placeholder="${t('输入关键词，如表单、撤销、导入', 'Forms, undo, import…')}" aria-label="${t('搜索', 'Search')}"><div id="results"></div>`,
  )
  const q = $('#query')
  q.focus()
  q.oninput = () => {
    const term = q.value.trim().toLowerCase()
    $('#results').innerHTML =
      labs
        .map(
          (l, i) =>
            ([l.title, l.desc, l.task, ...l.options].flat().join(' ').toLowerCase().includes(term)
              ? `<a href="#lab/${l.id}"><small>EXP. ${num(i)}</small>${t(l.title)}</a>`
              : '') +
            l.cards
              .map((c, j) =>
                c.flat().join(' ').toLowerCase().includes(term) ? knowledge(i, j) : '',
              )
              .join(''),
        )
        .join('') || `<p>${t('没有匹配项，试试其他关键词。', 'No results. Try another term.')}</p>`
  }
  q.oninput()
  q.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) $('#results :is(button,a)')?.click()
  }
}
function render(keep = false) {
  stop?.()
  modal.close()
  sim = null
  stop = null
  const [page, id, scenario, variant] = location.hash.slice(1).split('/')
  active = page === 'lab' ? labs.findIndex((l) => l.id === id) : -1
  document.documentElement.lang = en ? 'en' : 'zh-CN'
  document.title =
    (active >= 0
      ? t(labs[active].title)
      : page === 'map'
        ? t('知识地图', 'Knowledge map')
        : page === 'checklist'
          ? t('评审清单', 'Checklist')
          : t('设计决策实验室', 'UX Decision Lab')) + ' · Ink UX Lab'
  header(['map', 'checklist'].includes(page) ? page : 'home')
  if (active >= 0) {
    if (!keep) {
      const labData = labs[active]
      const index = (key, items) => items.findIndex((_, i) => String(i) === key)
      conditions = Math.max(0, index(scenario, labData.situations))
      const selected = index(variant, labData.options)
      option = selected < 0 ? conditions : selected
      draft = {}
    }
    lab(active)
  } else if (page === 'map') {
    zoom = 1
    map()
  } else if (page === 'checklist') {
    if (!keep) scope = labs.findIndex((l) => l.id === id)
    checklist()
  } else {
    if (page === 'library' && !keep) filter = 0
    home()
  }
  if (!keep) {
    if (page === 'library') $('#library').scrollIntoView()
    else scrollTo(0, 0)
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
  if (link?.hash && link.origin === location.origin) {
    modal.close()
    if (link.hash === location.hash) {
      e.preventDefault()
      if (link.hash === '#library') $('#library')?.scrollIntoView()
      else scrollTo(0, 0)
    }
  }
  if (!el) return
  const i = +el.dataset.i
  switch (el.dataset.act) {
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
    case 'stack': {
      const collapsed = el.classList.toggle('collapsed')
      el.setAttribute('aria-pressed', collapsed)
      $('.layer-btn span').textContent = collapsed
        ? t('展开图层', 'Expand')
        : t('收合图层', 'Collapse')
      break
    }
    case 'filter':
      filter = i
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
    case 'condition':
      if (i === conditions && i === option) break
      conditions = option = i
      $('.scenarios').innerHTML = tabs(labs[active].situations, i, 'condition')
      simulate()
      $('.scenarios [aria-pressed=true]').focus({ preventScroll: true })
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
      simulate()
      break
    case 'clear':
      for (const n of range()) for (let j = 0; j < 3; j++) delete checks[n + '-' + j]
      save('checks', checks)
      checklist()
      break
    case 'share': {
      const url = new URL(location.href)
      url.search = en ? '?lang=en' : '?lang=zh'
      url.hash = `lab/${labs[active].id}/${conditions}/${option}`
      copy(url.href)
      break
    }
    case 'download': {
      const file = new Blob([markdown(range()) + '\n'], { type: 'text/markdown;charset=utf-8' })
      const a = document.createElement('a')
      a.href = URL.createObjectURL(file)
      a.download = `ink-review-${labs[scope]?.id || 'all'}-${en ? 'en' : 'zh'}.md`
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
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    search()
  }
  if (e.key === 'Escape' && !modal.open) {
    $('nav').classList.remove('open')
    $('[data-act=menu]').setAttribute('aria-expanded', 'false')
    sim?.escape?.()
  }
})
addEventListener('resize', scale)
addEventListener('hashchange', () => render())
render()
