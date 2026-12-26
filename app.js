import { poster } from './previews.js?v=33'
import { showWork } from './work.js?v=33'
import { workCopy, guides } from './work-content.js?v=3'
import { plain, labQuestions } from './plain-cards.js'
import {
  jobs,
  introduction,
  initTicket,
  toolGuide,
  trackNames as tracks,
  trackIntro,
} from './guide.js?v=34'
const audiences = [
  ['全部', 'All'],
  ['办公软件', 'Work apps'],
  ['日常应用', 'Everyday apps'],
]
const side = (i) => (i < 12 ? 1 : 2)
let audience = 0,
  mapIndex = 0
import { labs, groups } from './content.js?v=2'
import { icon, colors } from './art.js?v=3'
import { simulator } from './experiments.js?v=31'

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
    ['home', '首页', 'Home'],
    ['labs', '交互实验', 'Labs'],
    ['work', '工作实战', 'Workshops'],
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
function experiments() {
  main.innerHTML = `<section class="hero"><div class="wrap">
 <div class="intro"><div class="eyebrow"><i></i> INTERACTIVE UX LAB</div>
 <h1>${t('设计决策<span>实验室</span>', 'UX Decision <span>Lab</span>')}</h1>
 <p>${t('选一个场景，亲手试试两种设计。<br>从填写表格到预订酒店，看哪种做法更方便。', 'Pick a task and try two designs. From filling out a form to booking a hotel, see which one is easier.')}</p>
 <div class="row"><a class="btn blue" href="#lab/undo">${t('试试删除与撤销', 'Try undo')} ${icon('arrow', 19)}</a><a class="btn" href="#library/all">${icon('layers')}${t('全部 24 个实验', 'All 24 labs')}</a></div></div>
 <section class="import-preview" aria-label="${t('批量导入预览', 'Import preview')}"></section>
 </div></section><section class="wrap library" id="library"></section>`
  preview(0)
  library()
}
function library() {
  let items = labs
    .map((l, i) =>
      (audience === 0 || audience === side(i)) &&
      (filter === 0 || filter === l.group || (filter === 4 && stars.includes(i)))
        ? `
 <article class="labcard" style="--bg:${colors[i][0]};--color:${colors[i][1]}"><a href="#lab/${l.id}"><div class="poster"><small>EXP. ${num(i)}</small>${poster(i,en)}</div>
 <div class="summary"><h3>${t(l.title)}${icon('out', 19)}</h3><p>${t(l.desc)}</p><div class="metadata">${t(audiences[side(i)])} <span>${t(groups[l.group])}</span><span>${icon('time', 14)}${i === 2 ? '3' : '2'} min</span></div></div></a>${fave(i)}</article>`
        : '',
    )
    .join('')
  $('#library').innerHTML =
    `<div class="section-head"><h2>${t('交互实验', 'Experiments')} <sup>${labs.filter((l, i) => (!audience || audience === side(i)) && (!filter || filter === l.group || (filter === 4 && stars.includes(i)))).length}</sup></h2><div class="filters">${tabs(audiences, audience, 'audience')}<select class="category" id="category" aria-label="${t('主题筛选', 'Topic filter')}">${groups.map((g, n) => '<option value="' + n + '" ' + (filter === n ? 'selected' : '') + '>' + (n ? t(g) : t('全部主题', 'All topics')) + '</option>').join('')}</select><button data-act="saved" aria-pressed="${filter === 4}">${icon('book', 15)}${t('收藏', 'Saved')}${stars.length ? ' ' + stars.length : ''}</button></div></div>
 <div class="cards">${items || `<div class="empty">${icon('book', 32)}<h3>${t('这里还没有收藏的实验', 'No saved experiments here')}</h3><p>${t('点击实验封面右上角的书签，在这台设备上保存。', 'Use the bookmark on a lab cover to save it on this device.')}</p><button class="btn" data-act="audience" data-i="0">${t('浏览全部', 'View all')}</button></div>`}</div>`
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
 <div class="root"><img alt="" src="./assets/mark.svg" width="36">${t(tracks[mapIndex])}</div>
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
const range = () =>
  labs
    .map((_, i) => i)
    .filter(
      (i) =>
        scope === -1 ||
        i === scope ||
        (scope === -2 && side(i) === 1) ||
        (scope === -3 && side(i) === 2),
    )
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
 <div class="actions"><select aria-label="${t('选择实验', 'Select lab')}" id="scope"><option value="-1">${t('全部实验', 'All labs')}</option><option value="-2" ${scope === -2 ? 'selected' : ''}>${t(audiences[1])}</option><option value="-3" ${scope === -3 ? 'selected' : ''}>${t(audiences[2])}</option>${labs.map((l, i) => `<option value="${i}" ${scope === i ? 'selected' : ''}>${num(i)} · ${t(l.title)}</option>`).join('')}</select>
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
    next = labs[(i + 1) % labs.length],
    practical = workCopy.find((w) => guides[w[0]].lab === l.id)
  main.innerHTML = `<section class="wrap page detail">
 <div class="section-head trail"><a href="#library">${icon('back')}${t('全部实验', 'All labs')}</a><div>${fave(i)}${iname('link', 'share', t('复制当前条件与方案链接', 'Copy link to this scenario and option'))}</div></div>
 <div class="lab-title">${pageTitle('EXP. ' + num(i) + '  /  ' + t(audiences[side(i)]) + '  /  ' + t(groups[l.group]), t(l.title), t(l.task))}<div class="lab-stamp" style="--bg:${colors[i][0]}">${poster(i,en)}</div></div>
 <div class="workbench"><div class="panel stage"><div id="controls"></div>
 <div class="sandbox"><div class="shell"><div class="shelltop"><b></b><b></b><b></b><small>${t('模拟环境', 'SANDBOX')}</small><button data-act="reset">${icon('reset', 14)}${t('重试', 'Reset')}</button></div><div id="sim"></div></div></div></div>
 <aside class="panel notes"><div class="label">${t('业务条件', 'Business context')}</div><div class="scenarios">${tabs(l.situations, conditions, 'condition')}</div>
 <div id="reason"></div><div class="label">${t('相关知识卡', 'Related concepts')}</div><div class="row">${knowledge(i, 0)}${knowledge(i, 1)}</div></aside></div>
 <div class="review panel"><div><h3>${t('如何验证', 'How to validate')}</h3><p>${t(l.metric)}</p></div><div class="row"><button class="btn" data-act="ai">${icon('copy', 16)}${t('复制 AI 评审指令', 'Copy AI prompt')}</button><a class="btn blue" href="#checklist/${l.id}">${t('查看评审清单', 'Review checklist')}${icon('arrow')}</a></div></div>
 ${l.source ? `<div class="reading"><div class="label">${t('案例线索', 'Case notes')} · ${t(l.source)}</div><p>${t(l.story)}</p><a class="textbtn" href="#lab/${l.related}">${t('关联实验', 'Related')} · ${t(labs.find((x) => x.id === l.related).title)} ${icon('arrow', 15)}</a></div>` : ''}
 ${practical ? `<a class="textbtn" href="#work/${practical[0]}">${t('工作实战', 'Workshop')} · ${t(practical[3], practical[4])} ${icon('arrow', 15)}</a>` : ''}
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
  const [question, enQuestion, story, enStory] = plain[l.id][j]
  openDialog(
    `${t(question, enQuestion)}<small class="proper-term">${t('设计里叫「', 'Design term · ')}${t(c[0])}${t('」', '')}</small>`,
    `<p class="simple-story">${t(story, enStory)}</p>
    <a class="btn blue" href="#lab/${l.id}">${t('动手试试', 'Try it')} ${icon('arrow', 16)}</a>
    <details class="deeper"><summary>${t('深入了解这个设计方法', 'Read the design principle')}</summary>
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
  openDialog(
    t('搜索实验、知识卡与工作实战', 'Search labs, concepts and workshops'),
    `<input autofocus type="search" id="query" placeholder="${t('搜索实验、概念和工作实战', 'Search labs, concepts and workshops')}" aria-label="${t('搜索', 'Search')}"><div id="results"></div>`,
  )
  const q = $('#query')
  q.focus()
  q.oninput = () => {
    const term = q.value.trim().toLowerCase()
    $('#results').innerHTML =
      workCopy
        .map((w, i) =>
          (
            [...w.slice(1, 7), ...jobs[w[0]]].join(' ') +
            (i >= 4 && i < 7 ? ' pptx 幻灯片 汇报 presentation' : '')
          )
            .toLowerCase()
            .includes(term)
            ? `<a href="#work/${w[0]}"><small>WORK ${num(i)}</small>${t(w[1], w[2])}</a>`
            : '',
        )
        .join('') +
        labs
          .map(
            (l, i) =>
              ([
                l.title,
                labQuestions[l.id],
                i < 12 ? 'B 端 B端 B2B' : 'C 端 C端 consumer',
                l.desc,
                l.source,
                l.story,
                l.task,
                audiences[side(i)],
                ...l.options,
                ...l.situations,
              ]
                .flat()
                .join(' ')
                .toLowerCase()
                .includes(term)
                ? `<a href="#lab/${l.id}"><small>EXP. ${num(i)}</small>${t(l.title)}</a>`
                : '') +
              l.cards
                .map((c, j) =>
                  [...c.flat(), ...plain[l.id][j]].join(' ').toLowerCase().includes(term)
                    ? knowledge(i, j, true)
                    : '',
                )
                .join(''),
          )
          .join('') ||
      `<p>${t('没有匹配项，试试其他关键词。', 'No results. Try another term.')}</p>`
  }
  q.oninput()
  q.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) $('#results :is(button,a)')?.click()
  }
}
function render(keep = false) {
  stop?.()
  modal.close()
  main.onclick = main.oninput = null
  sim = null
  stop = null
  const [page, id, scenario, variant] = location.hash.slice(1).split('/')
  active = page === 'lab' ? labs.findIndex((l) => l.id === id) : -1
  document.documentElement.lang = en ? 'en' : 'zh-CN'
  // Keep #map links on the homepage and #library links in the experiment catalog.
  const section = ['lab', 'labs', 'library'].includes(page)
    ? 'labs'
    : ['work', 'checklist'].includes(page)
      ? page
      : 'home'
  const titles = {
    home: t('学会让 App 和网站更好用', 'Make apps and websites easier to use'),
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
    }
    lab(active)
  } else if (page === 'work') {
    const w = workCopy.find((x) => x[0] === id)
    if (w) document.title = t(w[1], w[2]) + ' · Ink UX Lab'
    stop = showWork(main, id, t, copy, toast)
  } else if (section === 'home') {
    const idx = page === 'map' ? Number(id) : 0
    if (!keep) mapIndex = Number.isInteger(idx) && idx >= 0 && idx < 4 ? idx : 0
    zoom = 1
    home()
  } else if (page === 'checklist') {
    if (!keep) scope = labs.findIndex((l) => l.id === id)
    checklist()
  } else {
    if (page !== 'library' && !keep) {
      filter = 0
      audience = 0
    }
    if (page === 'library' && ['b2b', 'consumer', 'all'].includes(id) && !keep) {
      audience = ['all', 'b2b', 'consumer'].indexOf(id)
      filter = 0
    }
    experiments()
  }
  if (!keep) {
    if (page === 'library') $('#library').scrollIntoView()
    else if (page === 'map' && id && /^(tools|[0-3])$/.test(id)) {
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
  if (link?.hash && link.origin === location.origin) {
    modal.close()
    if (link.hash === location.hash) {
      e.preventDefault()
      if (link.hash.startsWith('#library')) $('#library')?.scrollIntoView()
      else if (link.hash === '#map/tools') $('#guide-tools')?.scrollIntoView()
      else if (/^#map\/[0-3]$/.test(link.hash)) $('#guide-cards')?.scrollIntoView()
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
      filter = filter === 4 ? 0 : 4
      library()
      $('[data-act=saved]').focus({ preventScroll: true })
      break
    case 'audience':
      audience = i
      filter = 0
      history.replaceState(null, '', '#library/' + ['all', 'b2b', 'consumer'][i])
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
      a.download = `ink-review-${labs[scope]?.id || (scope === -2 ? 'b2b' : scope === -3 ? 'consumer' : 'all')}-${en ? 'en' : 'zh'}.md`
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

// The preview uses the same initial receipt and business rules as lab/import.
function preview(index) {
  const batch = index === 1
  const options = [['独立商品','Individual items'],['整批调价','Batch pricing']]
  $('.import-preview').innerHTML =
    '<div class="receipt-head"><strong>'+t('批量导入','Bulk import')+'</strong><span>'+icon('layers',16)+ (batch?'prices.csv':'products.csv')+'</span></div>'+
    '<div class="preview-switch">'+tabs(options,index,'preview')+'</div>'+
    '<div class="preview-data" aria-live="polite">'+
    '<div>'+t('已生效','Active')+'<div><output>'+(batch?0:983)+'</output> / 1,000</div></div>'+
    '<div class="preview-counts"><div>'+t('校验通过','Valid')+'<b>983</b></div><div>'+t('缺商品编号','Missing ID')+'<b>17</b></div></div></div>'+
    '<div class="preview-track"><i style="width:'+(batch?0:98.3)+'%"></i></div>'+
    '<p>'+ (batch?t('同一批价格需要同时生效，修好 17 条后整批提交。','Prices must change together. Fix 17 IDs, then submit all rows.'):t('每条资料独立生效，只需修正并重试剩下的 17 条。','Each item is independent. Fix and retry just the 17 missing IDs.'))+'</p>'+
    '<a href="#lab/import/'+index+'/'+index+'">'+t('试试修复这批数据','Try fixing the rows')+icon('arrow',17)+'</a>'
}
