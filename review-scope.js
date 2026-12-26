import { icon } from './art.js?v=4'
import { labs } from './content.js?v=5'
import { labQuestions } from './plain-cards.js?v=5'
import { esc } from './sim-ui.js'

const symbols = ['grid', 'bag', 'cursor', 'target']
const number = (i) => String(i + 1).padStart(2, '0')
const norm = (s) => s.normalize('NFKC').toLowerCase().trim()
const titles = labs.map((l) => norm(l.title.join(' ')))
const searchable = labs.map((l) =>
  norm(
    [l.title, l.id, l.desc, l.task, labQuestions[l.id], l.cards.map((c) => c[0])]
      .flat(Infinity)
      .join(' '),
  ),
)
const iconTile = (n) => `<i class="scope-icon tone-${n}">${icon(symbols[n], 18)}</i>`

export function scopeTrigger({ t, scope, groups }) {
  const single = scope >= 0
  const label = single ? number(scope) + ' · ' + t(labs[scope].title) : groups[-1 - scope].title
  return `<button id="scope" value="${scope}" type="button" aria-haspopup="dialog" aria-controls="modal" aria-label="${esc(t('选择评审范围，当前为', 'Choose review scope, currently ') + label)}">
 ${single ? `<i class="scope-icon tone-0">${icon('list', 18)}</i>` : iconTile(-1 - scope)}
 <span>${esc(label)}</span>${single ? '' : `<small>${groups[-1 - scope].ids.length}</small>`}${icon('down', 17)}</button>`
}

export function chooseReview({ t, scope, groups, completed, openDialog, choose }) {
  const touch = matchMedia('(pointer: coarse)').matches
  const prompt = t('搜索实验名称、编号或关键词', 'Name, number or keyword')
  const shortcuts = groups
    .map(({ title, ids }, n) => {
      const active = scope === -1 - n
      return `<button type="button" data-value="${-1 - n}" aria-pressed="${active}">${iconTile(n)}<span>${title}</span><small>${ids.length}${t(' 个实验', ' labs')}</small>${active ? icon('check', 16) : ''}</button>`
    })
    .join('')
  openDialog(
    t('选择评审范围', 'Choose review scope'),
    `<div id="review-selector">
  <div class="scope-groups" role="group" aria-label="${t('按分类选择', 'Choose a group')}">${shortcuts}</div>
  <div class="scope-find">${icon('search', 18)}<input id="scope-input" type="text" role="combobox" autocomplete="off" autocapitalize="none" aria-label="${t(prompt, 'Search by name, number or keyword')}" placeholder="${prompt}" enterkeyhint="go" aria-expanded="true" aria-autocomplete="list" aria-controls="scope-list" ${touch ? '' : 'autofocus'}>
  <button type="button" hidden aria-label="${t('清空搜索', 'Clear search')}">${icon('close', 16)}</button></div>
  <div class="scope-caption"><span role="status"></span><span>${t('已检查', 'Reviewed')}</span></div>
  <div id="scope-list" role="listbox" aria-label="${t('按实验选择', 'Choose one lab')}"></div>
  <div class="scope-empty" hidden>${icon('search', 25)}<b>${t('没有找到相关实验', 'No matching labs')}</b><button type="button">${t('清空搜索，查看全部', 'Clear search and show all')}</button></div>
 </div>`,
  )
  const panel = document.getElementById('review-selector')
  // A mobile keyboard may shrink only the visual viewport, leaving dvh unchanged.
  const dialog = panel.closest('dialog')
  const viewport = window.visualViewport
  function fit() {
    if (viewport.scale !== 1) return
    const inset = Math.max(0, innerHeight - viewport.height - viewport.offsetTop)
    dialog.style.setProperty('--scope-height', viewport.height + 'px')
    dialog.style.setProperty('--scope-inset', inset + 'px')
    panel.classList.toggle('compact', viewport.height < 540 && innerHeight - viewport.height > 100)
  }
  if (viewport) {
    fit()
    viewport.addEventListener('resize', fit)
    viewport.addEventListener('scroll', fit)
    dialog.addEventListener(
      'close',
      () => {
        viewport.removeEventListener('resize', fit)
        viewport.removeEventListener('scroll', fit)
      },
      { once: true },
    )
  }
  const input = panel.querySelector('input')
  const list = panel.querySelector('#scope-list')
  const clear = panel.querySelector('.scope-find button')
  const status = panel.querySelector('[role=status]')
  const empty = panel.querySelector('.scope-empty')
  let cursor = -1
  function focusItem(index, scroll) {
    const target = list.children[index]
    if (!target) return
    list.children[cursor]?.setAttribute('aria-selected', 'false')
    target.setAttribute('aria-selected', 'true')
    input.setAttribute('aria-activedescendant', target.id)
    cursor = index
    if (scroll) {
      if (target.offsetTop < list.scrollTop) list.scrollTop = target.offsetTop
      if (target.offsetTop + target.offsetHeight > list.scrollTop + list.clientHeight)
        list.scrollTop = target.offsetTop + target.offsetHeight - list.clientHeight
    }
  }
  function draw() {
    const query = norm(input.value)
    const words = query.split(/\s+/)
    const hits = []
    labs.forEach((l, i) => {
      const matches = words.every((w) =>
        /^(?:#|exp\.?)?\d{1,2}$/.test(w)
          ? Number(w.replace(/\D/g, '')) === i + 1
          : searchable[i].includes(w),
      )
      if (matches) hits.push(i)
    })
    // Keep exact title hits ahead of incidental mentions in the scenario.
    if (query)
      hits.sort((a, b) => Number(titles[b].includes(query)) - Number(titles[a].includes(query)))
    clear.hidden = !input.value
    list.hidden = !hits.length
    empty.hidden = !!hits.length
    status.textContent = query
      ? t(hits.length + ' 个匹配实验', hits.length === 1 ? '1 match' : hits.length + ' matches')
      : t('单个实验 · ' + hits.length, 'Individual labs · ' + hits.length)
    list.innerHTML = hits
      .map((i) => {
        const done = completed(i)
        const current = scope === i
        return `<div id="review-choice-${i}" role="option" data-value="${i}" aria-selected="false" aria-current="${current}">
    <span class="lab-id">${number(i)}</span><span class="scope-title">${esc(t(labs[i].title))}</span>
    ${current ? icon('check', 16) : ''}
    <span class="scope-done ${done === 3 ? 'finished' : ''}"><i style="--done:${done * 120}deg"></i>${done} / 3</span>
   </div>`
      })
      .join('')
    cursor = -1
    list.scrollTop = 0
    input.removeAttribute('aria-activedescendant')
    if (!query && scope >= 0) focusItem(hits.indexOf(scope), true)
    else if (query) focusItem(0, true)
  }
  input.oninput = draw
  clear.onclick = empty.querySelector('button').onclick = () => {
    input.value = ''
    draw()
    input.focus({ preventScroll: true })
  }
  panel.onclick = (e) => {
    const row = e.target.closest('[data-value]')
    if (row) choose(Number(row.dataset.value))
  }
  list.onpointermove = (e) => {
    const row = e.target.closest('[role=option]')
    if (row && e.pointerType === 'mouse' && (e.movementX || e.movementY))
      focusItem([...list.children].indexOf(row), false)
  }
  input.onkeydown = (e) => {
    if (e.isComposing || e.keyCode === 229) return
    const n = list.childElementCount
    if (!n) return
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const up = e.key === 'ArrowUp'
      focusItem(cursor < 0 ? (up ? n - 1 : 0) : (cursor + (up ? -1 : 1) + n) % n, true)
    } else if (e.key === 'Enter' && cursor >= 0) {
      e.preventDefault()
      choose(Number(list.children[cursor].dataset.value))
    }
  }
  draw()
  if (touch) {
    // Start at the heading without opening the software keyboard.
    const heading = dialog.querySelector('h2')
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
  } else input.focus({ preventScroll: true })
}
