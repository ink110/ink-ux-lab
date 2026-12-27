import { pass } from './rail.js?v=4'
import { icon } from './art.js?v=4'
import { groupsAtWork } from './tool-content.js'
import { workCopy } from './work-content.js?v=3'

const tracks = [
  [
    '填表和改资料',
    'Forms & lists',
    '填错了名字，回去修改时要从头再填一遍吗？',
    'How can you fix an earlier answer without losing the rest of a form?',
  ],
  [
    '和同事一起办公',
    'At work',
    '报销单被退回了，哪些人需要再签一次？',
    'If an expense claim changes, who needs to approve it again?',
  ],
  [
    '找信息和读消息',
    'Finding things',
    '手机收到六条提醒，怎样才能一眼看到改签通知？',
    'How can a schedule change stand out among six alerts?',
  ],
  [
    '买东西和订服务',
    'Shopping & booking',
    '订酒店时，怎样才知道两个价格到底差在哪儿？',
    'When booking a hotel, how do you know what two rates include?',
  ],
]
tracks.push([
  '设计心理学',
  'Design psychology',
  '看到提交成功就等于找到行李了吗？',
  'Does a successful report mean your bag is back?',
])
export const trackNames = tracks.map((row) => row.slice(0, 2))
export function trackIntro(n, t) {
  const [i, j] = [
    [1, 1],
    [7, 0],
    [15, 0],
    [18, 0],
    [29, 0],
  ][n]
  return `<button class="topic-question" data-act="card" data-i="${i}" data-j="${j}">${icon('book', 17)}<span>${t('试读一张卡', 'Sample lesson')} · ${t(...tracks[n].slice(2))}</span>${icon('arrow', 15)}</button>`
}

const paths = [
  [
    'cursor',
    '30 个交互实验',
    '30 experiments',
    '动手试两种设计',
    'Try two designs',
    '试着删除一个模拟项目。先问「确定删除吗？」和删完能撤销，哪种更方便？',
    'Delete a sample project. Compare a warning before deletion with an undo button afterward.',
    '浏览全部实验',
    'Explore all labs',
    '#labs',
    '#325cf6',
    '#e8efff',
  ],
  [
    'read',
    '60 张知识卡',
    '60 short lessons',
    '弄懂背后的原因',
    'Understand why',
    '为什么有的表单很长，有的分几步填写？用生活里的例子读懂设计。',
    'Why do some forms ask one question at a time? Read everyday examples behind each decision.',
    '按问题找答案',
    'Browse questions',
    '#map/0',
    '#7347ce',
    '#f0eaff',
  ],
  [
    'bag',
    '20 个工作工具',
    '20 work tools',
    '完成手头的工作',
    'Get work done',
    '整理客户反馈、对比同类产品、做汇报 PPT。先看示例，再换成自己的材料导出。',
    'Sort feedback or make slides. Start from an example, add your own material and export it.',
    '按任务找工具',
    'Find a tool',
    '#map/tools',
    '#007966',
    '#daf6ef',
  ],
  [
    'list',
    '90 个检查问题',
    '90 review questions',
    '检查有没有遗漏',
    'Check your work',
    '做完一个页面，逐项检查。比如反复断网再连上，会不会把同一条消息发两次？',
    'Review a page one step at a time. Could reconnecting twice send the same message twice?',
    '打开检查清单',
    'Open checklist',
    '#checklist',
    '#b85012',
    '#ffeddf',
  ],
]
function pathCard(row, t) {
  const [symbol, n, ne, title, en, ex, ee, link, le, url, color, bg] = row
  return `<a class="start-path" href="${url}" style="--tone:${color};--tint:${bg}"><div><i>${icon(symbol, 20)}</i>${t(n, ne)}</div><h3>${t(title, en)}</h3><p>${t(ex, ee)}</p><span>${t(link, le)} ${icon('arrow', 16)}</span></a>`
}
export function introduction(t) {
  return `<section class="welcome"><div class="wrap">
 <div class="guide-intro">
 <div class="eyebrow"><i></i>${t('30 个免费交互实验', '30 FREE INTERACTIVE LABS')}</div>
 <h1>${t('设计评审有分歧？<span>动手试一遍。</span>', 'Design debate? <span>Try both ways.</span>')}</h1>
 <p>${t('导入 1,000 条商品资料，有 17 条缺编号。剩下 983 条能先上线吗？切换「独立商品」和「整批调价」，看看答案怎么变。', 'You import 1,000 products. With 17 IDs missing, can the other 983 go live? Switch between individual items and batch pricing to see what changes.')}</p>
 <div class="row"><a data-open-import href="#lab/import" class="btn blue">${t('试试批量导入', 'Try bulk import')} ${icon('arrow', 17)}</a><button type="button" class="btn" data-jump-ticket>${t('试试车票排版', 'Try the ticket')}</button></div>
 </div>
 <section class="import-preview" aria-label="${t('批量导入预览', 'Import preview')}"></section>
 </div></section>
 <section class="wrap start-here"><h2>${t('你想先做什么？', 'What would you like to do?')}</h2><div class="path-row">${paths.map((row) => pathCard(row, t)).join('')}</div></section>
 <section class="ticket-lesson"><div class="wrap">
 <div class="guide-intro">
 <div class="eyebrow"><i></i>${t('车票排版实验', 'TICKET DESIGN LAB')}</div>
 <h2>${t('赶火车时，<br>最怕哪行字被截断？', 'Running late? <br>Find your gate.')}</h2>
 <p>${t('把车票切到「允许换行」，再找找检票口。进入实验后，可以把字号拉到 160%，对照两种排版，看哪一种还能读全。', 'Try wrapping the text and look for your gate again. In the lab, enlarge the type to 160% and compare both layouts.')}</p>
 <div class="row"><a class="btn blue ticket-link" href="#lab/type/1/0">${t('进入车票实验', 'Open ticket lab')} ${icon('arrow', 17)}</a></div>
 </div>
 <div class="quick-demo">
 <h2>${t('字放大后，你能找到检票口吗？', 'Can you find the gate with larger text?')}</h2>
 <div class="paper-stack">${pass(t, 'landing')}</div>
 <div class="choice" role="group" aria-label="${t('选择车票排版', 'Ticket layout')}"><button type="button" aria-pressed="true" data-ticket="0">${t('只放一行', 'One line')}</button><button type="button" aria-pressed="false" data-ticket="1">${t('允许换行', 'Allow wrapping')}</button></div>
 <p role="status" class="ticket-hint">${ticketMessage(false, t)}</p>
 </div></div></section>`
}
function ticketMessage(wrap, t) {
  return wrap
    ? t(
        '找到了！让文字换行，就能看见 06 号检票口。',
        'There it is! Wrapping makes Gate 06 visible.',
      )
    : t('一行放不下，试试点「允许换行」。', 'The last words are hidden. Try “Allow wrapping”.')
}
export function initTicket(main, t) {
  const demo = main.querySelector('.quick-demo')
  main.querySelector('[data-jump-ticket]').onclick = () => {
    demo.scrollIntoView({ block: 'center' })
    demo.querySelector('[aria-pressed=true]').focus({ preventScroll: true })
  }
  for (const btn of demo.querySelectorAll('button'))
    btn.onclick = () => {
      const wrap = btn.dataset.ticket === '1'
      demo.classList.toggle('wrapped', wrap)
      main.querySelector('.ticket-link').href = '#lab/type/1/' + Number(wrap)
      demo.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', btn === b))
      demo.querySelector('.ticket-hint').textContent = ticketMessage(wrap, t)
    }
}

const jobNames = [
  ['接到新需求，怎么问清楚、排时间？', 'How do I clarify and plan a request?'],
  ['想知道用户遇到了什么困难', 'I want to understand where people struggle'],
  ['想知道颜色、文字和排版是否合适', 'I need to check colors, text and layout'],
  ['准备上线，怎么对照设计稿检查？', 'How do I check the finished product?'],
  ['要分析结果或准备一份汇报', 'I need to explain results or prepare slides'],
]
export const jobs = {
  brief: ['整理要问客户的问题', 'Draft questions for a client'],
  priority: ['决定先做哪个需求', 'Decide what to do first'],
  schedule: ['算算加需求会晚几天', 'Estimate a delay'],
  decisions: ['整理会议意见和待办', 'Turn a review into tasks'],
  competition: ['比较两款同类产品', 'Compare two products'],
  research: ['准备用户访谈提纲', 'Plan interviews'],
  voices: ['给客户反馈分组', 'Group feedback'],
  usability: ['记录别人试用时的困难', 'Record usability tests'],
  critique: ['给设计稿写具体评语', 'Review a layout'],
  contrast: ['检查文字和底色是否好分辨', 'Check text contrast'],
  fit: ['测试翻译后文字能否放下', 'Test translated labels'],
  system: ['看看哪些按钮可以统一', 'Find repeated components'],
  states: ['补齐断网、出错等页面', 'Plan for errors and outages'],
  compare: ['对比设计稿和上线截图', 'Compare two screenshots'],
  roles: ['列出哪些人能看、能改', 'Map who can view or edit'],
  events: ['列出上线后要统计的操作', 'Plan what to measure'],
  funnel: ['找出用户在哪一步离开', 'Find where people drop off'],
  upgrade: ['做产品改版汇报 PPT', 'Present a redesign'],
  annual: ['做年度总结 PPT', 'Build a year-end review'],
  promotion: ['做晋升答辩 PPT', 'Present your promotion case'],
}
export function toolGuide(t) {
  return `<section class="wrap tool-guide" id="guide-tools" tabindex="-1"><div class="section-head"><h2>${t('按工作任务找工具', 'Find a tool for your task')}</h2>
 <a class="textbtn" href="#work">${t('全部工具', 'All tools')} ${icon('arrow', 16)}</a></div>
 <p>${t('先选一件要做的事。每个工具都有示例和操作说明，你可以把自己的结果下载到电脑或手机。', 'Pick a task. Each tool has a worked example and instructions. Download the result to your device.')}</p>
 <div class="job-list">${groupsAtWork
   .map(
     (g, i) =>
       `<details ${i === 0 ? 'open' : ''}><summary><span>0${i + 1}</span>${t(jobNames[i])}${icon('plus', 20)}</summary><div>${g[2]
         .split(' ')
         .map((id) => {
           const entry = workCopy.find((row) => row[0] === id)
           return `<a href="#work/${id}"><span>${t(jobs[id])} ${icon('out', 14)}</span><small>${t(entry[1], entry[2])}</small></a>`
         })
         .join('')}</div></details>`,
   )
   .join('')}</div></section>
 <section class="guide-help"><div class="wrap"><h2>${t('还有这些用法', 'More ways to use the site')}</h2>
 <div class="guide-tips">
 <article><h3>${icon('search', 18)} ${t('直接搜一个问题', 'Find a topic')}</h3><p>${t('搜「断网」「订酒店」或「年度」，找到相关实验、知识卡和工具。', 'Search for “offline”, “hotel” or “annual” to find examples, cards and tools.')}</p><button class="textbtn" data-act="search">${t('打开搜索', 'Open search')} ${icon('arrow', 15)}</button></article>
 <article><h3>${icon('book', 18)} ${t('下次接着做', 'Pick up later')}</h3><p>${t('点实验右上角的书签就能收藏。工具里的内容请先用「保存进度文件」下载，回来后再打开。', 'Bookmark a lab using its top-right icon. In a tool, save a progress file and reopen it when you return.')}</p><a class="textbtn" href="#labs">${t('去挑一个实验', 'Choose a lab')} ${icon('arrow', 15)}</a></article>
 <article><h3>${icon('bolt', 18)} ${t('请 AI 一起检查', 'Review with AI')}</h3><p>${t('在实验下方复制检查要求，发给你常用的 AI 助手。使用 Codex 的人还可以下载评审工具。', 'Copy the review instructions below any lab into your AI assistant. Codex users can also install the review skill.')}</p><button class="textbtn" data-act="skill">${t('了解 AI 评审工具', 'About the AI skill')} ${icon('arrow', 15)}</button></article>
 </div></div></section>`
}
