"""Exercise the checklist picker, scoped links, phone keyboard and release notice."""
import os
import sys

from playwright.sync_api import expect, sync_playwright


URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173/"


def exercise(page, mobile):
    f = page.locator
    button = f('#scope')
    query = f('#scope-input')
    rows = f('#scope-list [role=option]')

    def tap(locator):
        locator.tap() if mobile else locator.click()

    def open_panel():
        tap(button)
        expect(f('#review-selector')).to_be_visible()
        expect(f('select')).to_have_count(0)
        expect(rows).to_have_count(30)
        expect(query).to_have_value('')
        expect(f('#dialogtitle') if mobile else query).to_be_focused()

    page.goto(URL + ('?lang=en' if mobile else '?lang=zh') + '#checklist')
    paths = f('.checkgroup a').evaluate_all("els=>els.map(el=>el.hash.slice(5))")
    assert len(set(paths)) == 30
    tap(f('.checkgroup label').first)
    open_panel()
    expect(rows.first).to_contain_text('1 / 3')
    page.keyboard.press("Escape")
    expect(button).to_be_focused()
    open_panel()
    page.mouse.click(6, 6)
    expect(f('dialog')).to_be_hidden()
    expect(button).to_be_focused()
    print('OK', mobile, 'dismissal and focus', flush=True)

    for value, suffix, labs in [(-2, '/b2b', 15), (-3, '/consumer', 15),
                                (-4, '/psychology', 6), (-1, '', 30)]:
        open_panel()
        tap(f(f'.scope-groups [data-value="{value}"]'))
        expect(button).to_have_attribute('value', str(value))
        assert page.url.endswith('#checklist' + suffix)
        page.reload()
        expect(f('.checkgroup')).to_have_count(labs)
        expect(f('.checkgroup input')).to_have_count(labs * 3)
    expect(f('.checkgroup input').first).to_be_checked()
    print('OK', mobile, 'all four groups survive reload', flush=True)

    open_panel()
    query.fill('no matches 9999')
    expect(rows).to_have_count(0)
    tap(f('.scope-empty button'))
    expect(rows).to_have_count(30)
    for text, index in [('跨页', 0), ('车票', 14), ('咖啡', 28), ('COFFEE', 28), ('２９', 28)]:
        query.fill(text)
        expect(rows.first).to_have_attribute('data-value', str(index))
    query.dispatch_event('keydown', {'key': 'Enter', 'isComposing': True})
    expect(f('dialog')).to_be_visible()
    tap(f('.scope-find button'))
    expect(query).to_be_focused()
    page.keyboard.press('ArrowUp')
    expect(rows.last).to_be_in_viewport(ratio=0.98)
    page.keyboard.press('ArrowDown')
    expect(rows.first).to_be_in_viewport(ratio=0.98)
    page.keyboard.press('Enter')
    expect(button).to_have_attribute('value', '0')
    print('OK', mobile, 'empty state, titles, keywords, IME and keyboard selection', flush=True)

    for index, path in enumerate(paths):
        open_panel()
        expect(f('#scope-list [aria-current=true]')).to_be_in_viewport(ratio=0.98)
        query.fill(f'{index+1:02d}')
        expect(rows).to_have_count(1)
        tap(rows.first)
        expect(button).to_have_attribute('value', str(index))
        expect(f('.checkgroup a')).to_have_attribute('href', '#lab/' + path)
        expect(f('.checkgroup input')).to_have_count(3)
        assert page.url.endswith('#checklist/' + path)
    page.reload()
    expect(button).to_have_attribute('value', '29')
    print('OK', mobile, 'selected all 30 labs and restored last scope', flush=True)


def keyboard_fit(page):
    page.goto(URL + '?lang=zh#checklist')
    page.locator('#scope').tap()
    page.locator('#scope-input').tap()
    # Simulate browsers that resize only the visual viewport for the keyboard.
    page.evaluate("""() => {
        Object.defineProperty(visualViewport,'height',{value:326})
        visualViewport.dispatchEvent(new Event('resize'))
    }""")
    page.locator('#scope-input').fill('29')
    for element in ['dialog', '#scope-input', '#review-choice-28']:
        rect = page.locator(element).bounding_box()
        assert rect['y'] >= -1 and rect['y'] + rect['height'] <= 327, (element, rect)
    page.locator('#review-choice-28').tap()
    expect(page.locator('#scope')).to_have_attribute('value', '28')
    print('OK visual viewport keyboard', flush=True)


def update_notice(page):
    page.route('**/index.html?check=*', lambda route: route.fulfill(
        content_type='text/html', body='<script type="module" src="./app.js?v=9999"></script>'))
    page.goto(URL + '?lang=zh&v=6#work/brief')
    field = page.locator('[data-k=who]')
    field.fill('保留正在编辑的内容')
    notice = page.locator('#version-notice')
    with page.expect_popup() as new_tab:
        notice.locator('a').click()
    new_tab.value.wait_for_url('**/?lang=zh&v=9999#work/brief')
    new_tab.value.close()
    expect(field).to_have_value('保留正在编辑的内容')
    notice.locator('button').click()
    expect(notice).to_have_count(0)
    print('OK update opens the same route and preserves original tab', flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('BROWSER_PATH'))
    errors = []
    for mobile in [False, True]:
        page = browser.new_page(
            viewport={'width': 375 if mobile else 1366, 'height': 740 if mobile else 860},
            is_mobile=mobile, has_touch=mobile, reduced_motion='reduce')
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        page.set_default_timeout(5500)
        page.set_default_navigation_timeout(25000)
        exercise(page, mobile)
        if mobile:
            keyboard_fit(page)
        else:
            update_notice(page)
        page.close()
    assert not errors, errors
    browser.close()
