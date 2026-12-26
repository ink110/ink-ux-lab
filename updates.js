import { icon } from './art.js?v=4'

// Compare with the published entry script. Leave the current tab and any drafts intact.
export function watchVersion(entry, t) {
  const current = Number(new URL(entry).searchParams.get('v'))
  const interval = 5 * 60 * 1000
  let last = 0
  let latest = current
  let dismissed = false
  let notice
  function destination() {
    const url = new URL(location.href)
    url.searchParams.set('v', latest)
    return url.href
  }
  function show() {
    if (!notice) {
      notice = document.createElement('aside')
      notice.id = 'version-notice'
      notice.setAttribute('role', 'status')
      document.body.append(notice)
      notice.addEventListener('click', (e) => {
        const link = e.target.closest('a')
        if (link) link.href = destination()
        if (e.target.closest('button')) {
          dismissed = true
          notice.remove()
        }
      })
    }
    notice.innerHTML = `${icon('layers', 18)}<span>${t('有新版本', 'Update available')}</span><a target="_blank" rel="noopener">${t('打开新版', 'Open in new tab')}${icon('out', 14)}</a><button type="button" aria-label="${t('关闭提示', 'Dismiss')}">${icon('close', 16)}</button>`
    notice.querySelector('a').href = destination()
  }
  async function check() {
    if (dismissed || document.hidden || !current) return
    if (latest > current) return show()
    if (Date.now() - last < interval) return
    last = Date.now()
    try {
      const response = await fetch('./index.html?check=' + Math.floor(last / interval), {
        cache: 'no-store',
      })
      if (!response.ok) return
      const version = (await response.text()).match(
        /<script\b[^>]*\bsrc=["']\.\/app\.js\?v=(\d+)["']/,
      )?.[1]
      if (Number(version) > current) {
        latest = Number(version)
        show()
      }
    } catch {
      // Offline tabs can keep using the loaded version.
    }
  }
  document.addEventListener('visibilitychange', check)
  setInterval(() => {
    if (latest === current) check()
  }, interval)
  return check
}
