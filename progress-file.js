import { icon } from './art.js?v=4'
// Progress is explicitly downloaded. No drafts are stored on the shared Pages origin.
export function progressFile(main, id, t, toast, read, apply) {
  const language = t('zh', 'en')
  const el = document.createElement('details')
  el.className = 'file-actions'
  el.innerHTML = `<summary>${icon('download', 16)}${t('保存 / 打开进度', 'Save / open progress')}${icon('down', 15)}</summary>
 <p class="hint">${t('下载一份本地进度文件，下次回到本工具打开即可继续。包含填写的文字和数据，不含图片或正在运行的计时器。', 'Download a progress file and reopen it in this tool. Includes text and data, excluding images and active timers.')}</p>
 <div class="row"><button class="sbtn" data-save>${icon('download', 16)}${t('保存进度文件', 'Save progress')}</button><label class="sbtn">${icon('out', 16)}${t('打开进度文件', 'Open progress')}<input type="file" accept=".json,application/json"></label><button class="textbtn" data-back hidden>${t('撤销打开', 'Undo import')}</button></div>`
  main.querySelector('.writer').insertBefore(el, main.querySelector('.writer').children[2])
  const input = el.querySelector('input')
  const undo = el.querySelector('[data-back]')
  let previous
  el.querySelector('[data-save]').onclick = () => {
    const { example, data } = read()
    const { left, right, running, image, images, ...content } = data
    const file = JSON.stringify({ inkWork: 1, id, language, example, content }, null, 2)
    const a = document.createElement('a')
    a.download = 'ink-' + id + '-' + language + '-draft.json'
    a.href = URL.createObjectURL(new Blob([file], { type: 'application/json' }))
    a.click()
    toast(t('已生成本地进度文件', 'Progress file ready'))
    setTimeout(() => URL.revokeObjectURL(a.href), 15000)
  }
  input.onchange = async () => {
    const file = input.files[0]
    input.value = ''
    if (!file) return
    try {
      if (file.size > 2 * 1024 * 1024) throw Error()
      const data = JSON.parse(await file.text())
      if (!el.isConnected) return
      if (
        data?.inkWork !== 1 ||
        data.id !== id ||
        typeof data.example !== 'boolean' ||
        !data.content ||
        Array.isArray(data.content) ||
        typeof data.content !== 'object'
      )
        throw Error()
      if (data.language !== language) {
        toast(t('请切换到进度文件对应的语言再打开。', 'Switch to the language used in this file.'))
        return
      }
      const rollback = apply(data.content, data.example)
      previous = rollback
      undo.hidden = false
      el.open = true
      toast(t('已载入进度，配图需重新选择。', 'Progress loaded. Reselect any images.'))
    } catch {
      toast(
        t('无法打开，请使用本工具保存的进度文件。', 'Use a valid progress file from this tool.'),
      )
    }
  }
  undo.onclick = () => {
    previous?.()
    toast(t('已恢复之前的内容', 'Previous work restored'))
    previous = null
    undo.hidden = true
  }
  return el
}

export function restoreKit(id, content, kit, t) {
  const d = kit.init(t, false)
  function valid(ok) {
    if (!ok) throw Error('Invalid draft')
  }
  const text = (v) => typeof v === 'string' && v.length <= 60000
  const option = (v, max) => /^\d{1,3}$/.test(String(v)) && +v <= max
  const enumFields =
    {
      compare: { mode: 2, split: 100 },
      contrast: { goal: 3 },
      fit: { weight: 1 },
      roles: { roles: 10, actions: 10 },
    }[id] || {}
  const enumColumn = {
    schedule: [2, 2],
    decisions: [1, 3],
    usability: [1, 3],
    events: [1, 2],
    compare: [1, 2],
  }
  valid(Object.keys(d).every((k) => ['left', 'right'].includes(k) || Object.hasOwn(content, k)))
  for (const k of Object.keys(content)) {
    const v = content[k]
    if (k === 'rows' && Array.isArray(d.rows)) {
      valid(Array.isArray(v) && v.length <= 150)
      const n = kit.add(d, t).length
      d.rows = v.map((row) => {
        valid(
          Array.isArray(row) && row.length === n && row.every((x) => text(x) || Number.isFinite(x)),
        )
        if (enumColumn[id]) {
          const [idx, max] = enumColumn[id]
          valid(option(row[idx], max))
        }
        return row.map(String)
      })
    } else if (k === 'cells' && id === 'roles') {
      valid(Array.isArray(v) && v.length <= 10)
      d.cells = v.map((row) => {
        if (!row) return []
        valid(
          Array.isArray(row) &&
            row.length <= 10 &&
            row.every((x) => x === null || (Number.isInteger(x) && x >= 0 && x <= 3)),
        )
        return row.map((x) => x || 0)
      })
    } else if (
      (Object.hasOwn(d, k) && !['left', 'right'].includes(k)) ||
      (id === 'roles' && /^[ar]\d$/.test(k))
    ) {
      if (Object.hasOwn(enumFields, k)) {
        valid(option(v, enumFields[k]) && (!['roles', 'actions'].includes(k) || +v > 0))
        d[k] = +v
      } else if (typeof d[k] === 'boolean') {
        valid(typeof v === 'boolean')
        d[k] = v
      } else {
        valid(text(v) || Number.isFinite(v))
        d[k] = String(v)
      }
    }
  }
  return d
}
