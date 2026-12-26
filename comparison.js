function sample(t, actual) {
  const cv = document.createElement('canvas')
  cv.width = 900
  cv.height = 508
  const c = cv.getContext('2d')
  const box = (x, y, w, h, color, r = 10) => {
    c.fillStyle = color
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    c.fill()
  }
  const label = (s, x, y, n, color) => {
    c.fillStyle = color
    c.font = '600 ' + n + 'px system-ui'
    c.fillText(s, x, y)
  }
  box(0, 0, 900, 508, '#eaf0ff', 0)
  box(59, 53, 782, 402, 'white', 25)
  label(t('配送信息', 'Delivery'), 108, 134, 36, '#182448')
  label('INK 0247', 647, 128, 27, '#667495')
  box(108, 177, 681, 2, '#dee4f6')
  label(t('预计送达', 'Estimated arrival'), actual ? 147 : 108, 246, 27, '#5d6b86')
  label('12:30 – 13:00', 108, 310, 37, '#11172b')
  box(108, 356, 257, 54, '#f1f5ff')
  label(t('查看进度', 'Track order'), 161, 392, 25, '#3457f7')
  box(
    actual ? 536 : 562,
    actual ? 328 : 344,
    226,
    76,
    actual ? '#7359ed' : '#264ff5',
    actual ? 36 : 12,
  )
  label(t('确认订单', 'Confirm'), actual ? 593 : 619, actual ? 376 : 392, 28, 'white')
  return cv
}
export const compare = {
  init: (t, s) => ({
    left: s ? sample(t, false) : null,
    right: s ? sample(t, true) : null,
    mode: 0,
    split: 50,
    rows: s
      ? [
          [
            t('确认按钮上移，核对间距和圆角。', 'Confirm button moved. Check spacing and radius.'),
            1,
            84,
            67,
          ],
        ]
      : [],
  }),
  add: () => ['', 1, 50, 50],
  view: ({
    d,
    t,
    field: f,
    grid,
    button,
    list,
    hint,
    block,
    callout,
    $,
    toast,
    download,
    rerender,
    alive,
  }) => {
    const names = t(['设计稿', '实现截图'], ['Design', 'Implementation'])
    const levels = t(['阻断', '影响使用', '视觉细节'], ['Blocking', 'Usability', 'Visual detail'])
    const modes = t(['左右分割', '透明叠加', '差值'], ['Wipe', 'Overlay', 'Difference'])
    const upload = (key, i) =>
      `<label class="kit-upload">${d[key] ? '<canvas class="thumb" aria-hidden="true"></canvas>' : '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 16V4m-5 5 5-5 5 5M3 14v5h18v-5"/></svg>'}${names[i]}<input type="file" accept="image/png,image/jpeg,image/webp" data-pic="${key}"><span>${d[key] ? d[key].width + ' × ' + d[key].height : t('选择本地图片', 'Open local file')}</span></label>`
    const edit =
      grid(upload('left', 0), upload('right', 1)) +
      hint(
        t(
          '每张限 12 MB 和 1600 万像素，支持 PNG、JPG、WebP。图片只在本机打开。',
          'PNG, JPG or WebP up to 12 MB and 16 MP each. Local processing only.',
        ),
      ) +
      f('mode', t('对比方式', 'Mode'), modes) +
      (+d.mode === 2
        ? ''
        : f(
            'split',
            +d.mode
              ? t('实现图不透明度', 'Implementation opacity')
              : t('分割位置', 'Wipe position'),
            'range',
            'min="0" max="100"',
          )) +
      hint(
        t(
          '左右拖动结果图调整分割线，点按添加标记。也可手动输入坐标。',
          'Drag the wipe, click to pin a difference or enter coordinates manually.',
        ),
      ) +
      list(
        t('标记', 'Pin'),
        (g, i) =>
          g(0, t('期望与实际表现', 'Expected vs observed'), 'area', 2) +
          g(1, t('影响', 'Impact'), levels) +
          grid(g(2, 'X %', 'number'), g(3, 'Y %', 'number')),
        30,
      )
    const a = d.left,
      b = d.right
    const pinsValid = d.rows.every((r) =>
      r.slice(2).every((v) => /^\d+(\.\d+)?$/.test(v) && +v <= 100),
    )
    const ready = a && b && a.width === b.width && a.height === b.height
    const rows = [
      ['#', 'X %', 'Y %', t('影响', 'Impact'), t('期望与实际', 'Expected and observed')],
      ...d.rows.map((r, i) => [i + 1, r[2], r[3], levels[r[1]], r[0]]),
    ]
    const summary =
      modes[d.mode] +
      ' · ' +
      (a ? a.width + ' × ' + a.height : '') +
      (+d.mode !== 2 ? ' · ' + d.split + '%' : '')
    const html = !ready
      ? callout(
          !a || !b
            ? t('请选择同尺寸的设计稿与实现截图。', 'Choose a pair with matching dimensions.')
            : t(
                '两图尺寸不一致。请用同一视口重新截图，避免拉伸误差。',
                'Dimensions differ. Use the same viewport to avoid stretching.',
              ),
          true,
        )
      : `<div class="srow"><b>${+d.mode === 2 ? modes[2] : names.join(' / ')}</b><small>${+d.mode === 2 ? '' : d.split + '%'}</small></div>
 <div class="diff-frame"><canvas aria-label="${t('截图对比预览', 'Comparison preview')}"></canvas></div>` +
        (!pinsValid
          ? callout(t('标记坐标请填写 0 到 100 的数字。', 'Use coordinates from 0 to 100.'), true)
          : '') +
        hint(
          +d.mode === 2
            ? t(
                '黑色表示像素相同。亮色仅表示差异，需人工判断原因。',
                'Black means identical pixels. Inspect brighter regions manually.',
              )
            : t(
                'PNG 导出当前对比视图及编号。文字说明另存为 Markdown。',
                'PNG includes this view and pin numbers. Save descriptions as Markdown.',
              ),
        ) +
        d.rows.map((r, i) => block(i + 1 + ' · ' + levels[r[1]], r[0])).join('')
    function after() {
      for (const k of ['left', 'right']) {
        const input = $(`[data-pic="${k}"]`)
        const zone = input.closest('label')
        const thumb = zone.querySelector('canvas')
        if (thumb && d[k] && !thumb.dataset.ready) {
          thumb.width = 260
          thumb.height = Math.max(1, Math.min(340, Math.round((260 * d[k].height) / d[k].width)))
          const scale = Math.min(thumb.width / d[k].width, thumb.height / d[k].height)
          const w = d[k].width * scale,
            h = d[k].height * scale
          thumb
            .getContext('2d')
            .drawImage(d[k], (thumb.width - w) / 2, (thumb.height - h) / 2, w, h)
          thumb.dataset.ready = 1
        }
        zone.ondragover = (e) => {
          e.preventDefault()
          zone.classList.add('over')
        }
        zone.ondragleave = () => zone.classList.remove('over')
        zone.ondrop = (e) => {
          e.preventDefault()
          zone.classList.remove('over')
          load(e.dataTransfer.files[0])
        }
        input.onchange = () => load(input.files[0])
        async function load(file) {
          input.value = ''
          if (!file) return
          if (
            !['image/png', 'image/jpeg', 'image/webp'].includes(file.type) ||
            file.size > 12 * 1024 * 1024
          ) {
            toast(t('请检查图片格式或大小。', 'Check image format or size.'))
            return
          }
          const src = URL.createObjectURL(file)
          try {
            const img = new Image()
            img.src = src
            await img.decode()
            if (!input.isConnected || !alive(d)) return
            if (
              img.naturalWidth * img.naturalHeight > 16e6 ||
              Math.max(img.naturalWidth, img.naturalHeight) > 8192
            ) {
              toast(
                t('图片过大，最长边不超过 8192 像素。', 'Image too large. Maximum edge 8192 px.'),
              )
              return
            }
            img.width = img.naturalWidth
            img.height = img.naturalHeight
            if (d.left instanceof HTMLCanvasElement || d.right instanceof HTMLCanvasElement) {
              d.left = d.right = null
              d.rows = []
            }
            d[k] = img
            rerender()
          } catch {
            toast(t('图片无法读取', 'Could not load image'))
          } finally {
            URL.revokeObjectURL(src)
          }
        }
      }
      if (!ready) return
      const cv = $('.diff-frame canvas'),
        ctx = cv.getContext('2d')
      const w = (cv.width = a.width),
        h = (cv.height = a.height)
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, w, h)
      ctx.drawImage(a, 0, 0, w, h)
      const x = Math.round((d.split * w) / 100)
      ctx.save()
      if (+d.mode === 0) {
        ctx.beginPath()
        ctx.rect(x, 0, w - x, h)
        ctx.clip()
      }
      if (+d.mode === 1) ctx.globalAlpha = d.split / 100
      if (+d.mode === 2) ctx.globalCompositeOperation = 'difference'
      ctx.drawImage(b, 0, 0, w, h)
      ctx.restore()
      if (+d.mode === 0) {
        ctx.fillStyle = '#2654f2'
        ctx.fillRect(x, 0, Math.max(w / 280, 1), h)
      }
      const radius = Math.min(Math.max(w * 0.025, 8), w * 0.08, h * 0.08)
      d.rows.forEach((r, i) => {
        const px = Math.max(radius, Math.min(w - radius, (r[2] * w) / 100)),
          py = Math.max(radius, Math.min(h - radius, (r[3] * h) / 100))
        if (!Number.isFinite(px + py)) return
        ctx.beginPath()
        ctx.arc(px, py, radius, 0, Math.PI * 2)
        ctx.fillStyle = '#d42b54'
        ctx.fill()
        ctx.strokeStyle = 'white'
        ctx.lineWidth = radius * 0.12
        ctx.stroke()
        ctx.font = 'bold ' + radius + 'px Arial'
        ctx.fillStyle = 'white'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(i + 1, px, py)
      })
      if (+d.mode === 0) {
        cv.style.touchAction = 'pan-y'
        cv.onpointerdown = (ev) => {
          if (!ev.isPrimary || ev.button !== 0) return
          const slider = $('[data-k="split"]'),
            rect = cv.getBoundingClientRect()
          const controller = new AbortController()
          const opts = { signal: controller.signal }
          window.addEventListener(
            'pointermove',
            (e) => {
              if (!slider.isConnected) {
                controller.abort()
                return
              }
              if (e.pointerId !== ev.pointerId || Math.abs(e.clientX - ev.clientX) < 4) return
              slider.value = Math.round(((e.clientX - rect.left) / rect.width) * 100)
              slider.dispatchEvent(new Event('input', { bubbles: true }))
            },
            opts,
          )
          for (const evt of ['pointerup', 'pointercancel', 'blur'])
            window.addEventListener(evt, () => controller.abort(), opts)
        }
      }
      cv.onclick = (e) => {
        if (d.rows.length >= 30) {
          toast(t('最多标记 30 项', 'Maximum 30 pins'))
          return
        }
        const rect = cv.getBoundingClientRect()
        d.rows.push([
          '',
          1,
          +(((e.clientX - rect.left) * 100) / rect.width).toFixed(1),
          +(((e.clientY - rect.top) * 100) / rect.height).toFixed(1),
        ])
        // Resolve the point before changing the canvas size to show the editor.
        $('.focus-output .view-mode')?.click()
        rerender()
        $(`[data-k="${d.rows.length - 1}.0"]`)?.focus()
      }
    }
    return {
      edit,
      html,
      rows,
      summary,
      invalid: !ready || !pinsValid,
      after,
      extra: () =>
        $('.diff-frame canvas').toBlob((blob) => {
          if (blob) download('ink-comparison.png', blob, 'image/png')
        }),
    }
  },
}
