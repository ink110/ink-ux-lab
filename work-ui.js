import { icon } from './art.js?v=4'
import { groupsAtWork } from './tool-content.js'
import { esc } from './sim-ui.js'
import { panel } from './work-controls.js?v=7'

const labels = {
  brief: ['read', '需求背景', '确认消息', 'Brief', 'Confirmation message'],
  priority: ['layers', '候选需求', '本期排期建议', 'Backlog', 'Priorities'],
  schedule: ['time', '工时与变更', '交付日对比', 'Capacity & tasks', 'Delivery timeline'],
  decisions: ['list', '评审反馈', '决策与跟进', 'Feedback', 'Decision log'],
  competition: ['compare', '任务与对照组', '竞品对照表', 'Task & products', 'Comparison'],
  research: ['search', '调研计划', '研究简报', 'Research plan', 'Interview brief'],
  voices: ['tune', '原始反馈与关键词', '主题分布', 'Feedback & keywords', 'Theme breakdown'],
  usability: ['time', '任务与尝试', '测试结果', 'Task & sessions', 'Test results'],
  critique: ['compare', '评审观察', '视觉评审记录', 'Observations', 'Visual review'],
  contrast: ['target', '配色与标准', '对比度检测', 'Colors & target', 'Contrast report'],
  fit: ['code', '文案与尺寸', '多语言预览', 'Text & dimensions', 'Label preview'],
  system: ['grid', '组件清单', '组件复用分析', 'Components', 'Reuse report'],
  states: ['list', '界面状态', '待验证清单', 'Interface states', 'Review queue'],
  compare: ['compare', '截图与标记', '差异对比', 'Screens & pins', 'Image comparison'],
  roles: ['grid', '角色与操作', '权限矩阵', 'Roles & actions', 'Permission matrix'],
  events: ['bolt', '事件定义', '埋点方案', 'Event definitions', 'Tracking plan'],
  funnel: ['tune', '步骤与人数', '转化漏斗', 'Steps & cohorts', 'Conversion funnel'],
  upgrade: ['layers', '逐页编写', '改版汇报', 'Slide editor', 'Product update'],
  annual: ['time', '逐页编写', '年度回顾', 'Slide editor', 'Annual review'],
  promotion: ['target', '逐页编写', '晋升答辩', 'Slide editor', 'Promotion case'],
}
export function toolHeader(id, t, w, guide, lab, open = false) {
  const g = groupsAtWork.findIndex((g) => g[2].split(' ').includes(id))
  const topic = t(groupsAtWork[g][0], groupsAtWork[g][1])
  const name = t(w[1], w[2])
  return `<div class="trail"><a href="#work">${icon('back', 16)}${t('工作实战', 'Workshops')}</a>${icon('next', 14)}<span>${topic}</span></div>
 <div class="tool-intro"><div class="tool-heading"><div class="tool-glyph group-${g}">${icon(labels[id][0], 28)}</div><div><h1>${name}</h1><p>${t(w[5], w[6])}</p></div></div>
 <details class="method" ${open ? 'open' : ''}><summary>${icon('read', 16)}${t('使用指南', 'How to use')}${icon('down', 15)}</summary><div class="method-body"><h3>${t(w[3], w[4])}</h3><ol>${guide.steps.map((s, i) => `<li><b>0${i + 1}</b>${t(s)}</li>`).join('')}</ol><a class="textbtn" href="#lab/${lab.id}">${t('配套实验', 'Related lab')} · ${t(lab.title)} ${icon('arrow', 15)}</a></div></details>
 </div>`
}

export function setupDesk(main, id, t, play) {
  const section = main.querySelector('.workshop')
  const writer = section.querySelector('.writer'),
    result = section.querySelector('.result')
  const [key, form, report, enForm, enReport] = labels[id]
  writer.querySelector('h3').innerHTML = icon(key, 18) + t(form, enForm)
  result.querySelector('h3').textContent = t(report, enReport)
  const action = document.createElement('button')
  action.type = 'button'
  action.className = 'view-mode'
  result.querySelector(':scope>.srow>small').replaceWith(action)
  if (play) {
    action.innerHTML =
      '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24"><path d="M7 4l12 8-12 8z" fill="currentColor"/></svg>' +
      t('放映', 'Present')
    action.setAttribute('aria-haspopup', 'dialog')
    action.onclick = play
  } else {
    const switchSize = (wide) => {
      section.classList.toggle('focus-output', wide)
      const visual = section.querySelector('#visual')
      if (visual) {
        if (wide) result.insertBefore(visual, result.querySelector('#live'))
        else if (matchMedia('(max-width:865px)').matches)
          writer.insertBefore(visual, writer.querySelector(':scope > label'))
      }
      action.innerHTML =
        icon(wide ? 'back' : 'out', 16) +
        t(wide ? '返回编辑' : '展开预览', wide ? 'Back to edit' : 'Expand')
      action.setAttribute('aria-expanded', String(wide))
    }
    switchSize(false)
    action.onclick = () => {
      const wide = !section.classList.contains('focus-output')
      switchSize(wide)
      result.scrollTop = 0
      const destination = wide ? result : writer
      destination.scrollIntoView({ block: 'start' })
      const focus = wide ? action : writer
      focus.focus({ preventScroll: true })
    }
    result.addEventListener(
      'click',
      (e) => {
        if (e.target.closest('[data-kit^="locate:"]') && section.classList.contains('focus-output'))
          switchSize(false)
      },
      true,
    )
    section.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        section.classList.contains('focus-output') &&
        !document.querySelector('dialog[open]')
      ) {
        action.click()
      }
    })
  }
  const bar = section.querySelector('.work-jumps')
  bar.addEventListener('click', (e) => {
    if (e.target.closest('[data-i="0"]') && section.classList.contains('focus-output'))
      action.click()
  })
  const picker = section.querySelector('.file-actions')
  if (picker)
    picker
      .querySelector('summary')
      .setAttribute('title', t('保存或打开本地进度文件', 'Save or open a local progress file'))
}

export function outputFeedback(root, html) {
  const selectors = '.kit-bar i,.funnel-stage i,.slide-track'
  const before = [...root.querySelectorAll(selectors)].map((el) => el.style.width)
  const oldStats = [...root.querySelectorAll('.metrics b')].map((x) => x.textContent)
  root.innerHTML = html
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
  ;[...root.querySelectorAll(selectors)].forEach((el, i) => {
    if (before[i] && before[i] !== el.style.width)
      el.animate([{ width: before[i] }, { width: el.style.width }], {
        duration: 320,
        easing: 'cubic-bezier(.2,.8,.2,1)',
      })
  })
  ;[...root.querySelectorAll('.metrics b')].forEach((el, i) => {
    if (oldStats[i] && oldStats[i] !== el.textContent)
      el.animate(
        [
          { opacity: 0.48, transform: 'translateY(3px)' },
          { opacity: 1, transform: 'none' },
        ],
        240,
      )
  })
}
export function present(t, title, id, step, deck, slide) {
  const el = panel(
    t,
    title,
    `<div class="deck-stage" data-tool="${id}"></div>
 <div class="play-controls"><button class="sbtn" data-slide-prev aria-label="${t('上一页', 'Previous')}">${icon('prev')}</button><div>${deck.map((s, i) => `<button data-go="${i}" aria-label="${i + 1} · ${t(s[0], s[1])}">${i + 1}</button>`).join('')}</div><button class="sbtn" data-slide-next aria-label="${t('下一页', 'Next')}">${icon('next')}</button></div>`,
    'present',
  )
  const prev = el.querySelector('[data-slide-prev]'),
    next = el.querySelector('[data-slide-next]')
  function display(i) {
    step = Math.min(Math.max(0, i), deck.length - 1)
    el.querySelector('.deck-stage').innerHTML = slide(step)
    for (const b of el.querySelectorAll('[data-go]'))
      b.setAttribute('aria-pressed', +b.dataset.go === step)
    prev.disabled = step === 0
    next.disabled = step === deck.length - 1
  }
  display(step)
  prev.onclick = () => display(step - 1)
  next.onclick = () => display(step + 1)
  for (const b of el.querySelectorAll('[data-go]')) b.onclick = () => display(+b.dataset.go)
  el.onkeydown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      display(step + (e.key === 'ArrowLeft' ? -1 : 1))
    }
  }
}

// Each line links the delivery date to the task responsible for the change.
export function finishList(t, rows) {
  return `<section class="finish-list"><h4>${t('逐项完成日', 'Finish by task')}</h4>${rows
    .slice(1)
    .map(
      ([name, h, mode, a, b]) =>
        `<div><span>${esc(name)}<small>${mode} · ${esc(h)} h</small></span><time>${esc(a)}</time>${icon('arrow', 15)}<time class="${a === b ? '' : 'changed'}">${esc(b)}</time></div>`,
    )
    .join('')}</section>`
}
export function decisionCard(row, i) {
  return `<section class="decision-card"><h4><span class="tone-${i}">${row[1]}</span>${esc(row[0])}</h4><p>${esc(row[2])}</p>${row[3] || row[4] ? `<div>${row[3] ? `<b>${esc(row[3])}</b>` : ''}${row[4] ? icon('time', 14) + esc(row[4]) : ''}</div>` : ''}</section>`
}
