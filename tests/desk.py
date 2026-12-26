"""Click the workshop controls on desktop and touch. All inputs are synthetic."""
import os
import sys

from playwright.sync_api import sync_playwright, expect

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:4173/'


def exercise(page, touch):
    f = page.locator
    page.goto(URL + ('?lang=en' if touch else '?lang=zh') + '#work')
    expect(f('.labcard')).to_have_count(20)
    routes = f('.labcard>a').evaluate_all('links=>links.map(a=>a.hash)')

    def hit(target):
        el = f(target) if isinstance(target, str) else target
        el.tap() if touch else el.click()

    def bounds(target):
        assert f(target).evaluate("""el=>{
            const r = el.getBoundingClientRect()
            return r.left>=-1 && r.right <= innerWidth+1 && r.top>=-1 &&
                r.bottom<=innerHeight+1 && el.scrollWidth<=el.clientWidth+1
        }"""), (page.url, target)

    def closed():
        expect(f('#work-dialog[open],#ink-options')).to_have_count(0)

    def file_picker(target, files):
        with page.expect_file_chooser() as pending:
            hit(target)
        pending.value.set_files(files)

    query = f('#find-tool')
    for term, count in [('PPTX', 3), ('#no-match', 0), ('WCAG', 1)]:
        query.fill(term)
        expect(f('.labcard')).to_have_count(count)
        if not count:
            hit('.desk-empty button')
    hit('.desk-search button')
    expect(f('.labcard')).to_have_count(20)
    query.fill('取色')
    query.press('Enter')
    expect(f('.workshop[data-tool=contrast]')).to_be_visible()
    hit('.trail a')

    expect(f('.labcard')).to_have_count(20)
    page.keyboard.press('Control+k')
    for kind, count in [(1, 30), (3, 60), (0, 110), (2, 20)]:
        hit(f'[data-kind="{kind}"]')
        expect(f('#results [role=option]')).to_have_count(count)
    f('#query').fill('取色')
    expect(f('#results [href="#work/contrast"]')).to_have_count(1)
    hit('.clear-query')
    expect(f('#results [role=option]')).to_have_count(20)
    hit('#modal [data-act=close]')
    for route in routes:
        page.goto(URL + ('?lang=en' if touch else '?lang=zh') + '#map/tools')
        entry = f(f'.job-list a[href="{route}"]')
        group = entry.locator('xpath=ancestor::details')
        if not group.evaluate("el=>el.open"):
            hit(group.locator('summary'))
        hit(entry)
        expect(f('.workshop')).to_have_attribute('data-tool', route.split('/')[-1])
    hit('.trail a')
    print('OK', touch, 'all 20 home shortcuts and search filters', flush=True)

    def menu_check():
        keys = f('.writer .ink-pick').evaluate_all('a=>a.map(x=>x.dataset.k)')
        count = 0
        for key in keys:
            trigger = f(f'.writer .ink-pick[data-k="{key}"]')
            original = trigger.get_attribute('value')
            hit(trigger)
            bounds('#ink-options')
            choices = f('#ink-options [role=option]').evaluate_all(
                "a=>a.filter(el=>el.ariaDisabled!=='true').map(el=>el.dataset.value)")
            for index, value in enumerate([x for x in choices if x != original] + [original]):
                if index:
                    hit(trigger)
                hit(f'#ink-options [data-value="{value}"]')
                expect(trigger).to_have_attribute('value', value)
                closed()
                count += 1
        return count

    def dates():
        for button in f('.date-field button').all():
            hit(button)
            bounds('#work-dialog')
            hit('[data-shift="1"]')
            hit('[data-shift="-1"]')
            hit('#work-dialog [data-dismiss]')
            closed()
        if name == 'schedule':
            hit('[data-k=start]')
            page.keyboard.press('ArrowRight')
            page.keyboard.press('Enter')
            expect(f('[data-k=start]')).to_have_value('2026-06-02')
            hit('[data-date=start]')
            hit('[data-day="2026-06-01"]')
            hit('[data-date=off]')
            hit('[data-day="2026-06-08"]')
            hit('[data-day="2026-06-10"]')
            hit('[data-apply]')
            expect(f('[data-k=off]')).to_have_value('2026-06-08, 2026-06-10')
            expect(f('.metrics b').last).to_have_text('2026-06-09')
            hit('[data-date=off]')
            hit('[data-clear]')
            hit('[data-apply]')
            expect(f('[data-k=off]')).to_have_value('')
        if name == 'decisions':
            hit('[data-date="0.4"]')
            hit('[data-clear]')
            expect(f('[data-k="0.4"]')).to_have_value('')
            hit('[data-date="0.4"]')
            hit('[data-now]')
            assert f('[data-k="0.4"]').input_value()

    def colors():
        for key in ['fg', 'bg']:
            trigger = f(f'[data-hex={key}]')
            value = f(f'[data-k={key}]')
            original = value.input_value()
            rect = trigger.bounding_box()
            assert min(rect['width'], rect['height']) >= 40, rect
            hit(trigger)
            bounds('#work-dialog')
            hit('.tone-plane')
            hit('.hue')
            for chip in f('[data-color]').all():
                hit(chip)
                expect(f('.tone-hex input')).to_have_value(chip.get_attribute('data-color'))
            f('.tone-hex input').fill('XYZ')
            expect(f('[data-apply]')).to_be_disabled()
            hit('.cal-actions [data-dismiss]')
            closed()
            expect(value).to_have_value(original)
            hit(trigger)
            f('.tone-hex input').fill('#256')
            hit('[data-apply]')
            expect(value).to_have_value('#225566')
            value.fill(original)
            hit(trigger)
            page.mouse.click(1, 1)
            closed()

    def slides():
        for i in range(6):
            hit(f('.slide-tabs button').nth(i))
            expect(f(f'#live .slide{i}')).to_be_visible()
        hit(f('.writer [data-cmd=page]').nth(6))
        expect(f('.slide4')).to_be_visible()
        hit(f('.writer [data-cmd=page]').nth(7))
        hit('.view-mode')
        bounds('#work-dialog')
        page.keyboard.press('ArrowLeft')
        expect(f('#work-dialog .slide4')).to_be_visible()
        for i in range(6):
            hit(f'[data-go="{i}"]')
            expect(f(f'#work-dialog .slide{i}')).to_be_visible()
        hit('[data-slide-prev]')
        hit('[data-slide-next]')
        page.keyboard.press('Escape')
        closed()
        file_picker('.attach', 'assets/preview.png')
        expect(f('.slide5 img')).to_be_visible()
        hit('[data-cmd=remove]')
        expect(f('.slide5 img')).to_have_count(0)

    for route in routes:
        name = route.split('/')[-1]
        hit(f'.labcard>a[href="{route}"]')
        expect(f(f'.workshop[data-tool="{name}"]')).to_be_visible()
        expect(f('select,input[type=date],input[type=color]')).to_have_count(0)
        hit('.method summary')
        expect(f('.method li').first).to_be_visible()
        hit('.method a')
        expect(f('.detail')).to_be_visible()
        page.go_back()
        expect(f('.writer')).to_be_visible()
        hit('.file-actions summary')
        with page.expect_download() as saved:
            hit('[data-save]')
        file_picker('.file-actions label', saved.value.path())
        expect(f('[data-back]')).to_be_visible()
        hit('[data-back]')
        hit('.file-actions summary')
        menus = menu_check()
        dates()
        if name == 'contrast':
            colors()
        if f('.slide-tabs').count():
            slides()
        else:
            hit('.view-mode')
            expect(f('.writer')).to_be_hidden()
            hit('.view-mode')
            expect(f('.writer')).to_be_in_viewport()
        if name == 'roles':
            for cell in f('.perm').all():
                hit(cell)
            for family in ['r', 'a']:
                for action in ['more', 'less']:
                    hit(f'[data-kit={action}][data-family={family}]')
        if name == 'states':
            for link in f('[data-kit^="locate:"]').all():
                number = link.get_attribute('data-kit').split(':')[1]
                hit(link)
                expect(f(f'[data-k=case{number}]')).to_be_focused()
            for box in f('.inputs input[type=checkbox]').all()[5:]:
                hit(box)
            for toggle in f('.inputs>.kit-grid input').all():
                hit(toggle)
                hit(toggle)
        if name == 'critique':
            for variant in f('#visual .seg button').all():
                hit(variant)
            file_picker('#visual label', 'assets/preview.png')
            expect(f('#visual img')).to_be_visible()
            hit(f('#visual .seg button').first)
            hit(f('#visual .seg button').last)
            expect(f('#visual img')).to_be_visible()
        if name == 'compare':
            hit('.view-mode')
            hit('.diff-frame canvas')
            expect(f('.writer')).to_be_visible()
            for axis in (2, 3):
                number = float(f(f'[data-k="1.{axis}"]').input_value())
                assert abs(number - 50) <= 1, number
            for upload in f('.kit-upload').all():
                file_picker(upload, [])
        if f('[data-kit=add]').count():
            first = f('.kit-card').first
            hit(first.locator('.icon'))
            hit('#toast button')
            expect(first).to_be_visible()
        if touch:
            for i in [1, 2, 0]:
                hit(f'[data-act=jump-work][data-i="{i}"]')
                expect(f(['.writer', '.result', '.result>.row'][i])).to_be_in_viewport()
        hit('[data-kit=copy],[data-cmd=copy]')
        expect(f('#toast.up')).to_be_visible()
        hit('[data-kit=switch],[data-cmd=example]')
        hit('[data-kit=switch],[data-cmd=example]')
        assert page.evaluate("document.body.scrollWidth<=innerWidth"), name
        hit('.trail a')
        print('OK', touch, name, menus, 'options', flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('BROWSER_PATH'))
    for mobile in (False, True):
        errors = []
        tab = browser.new_page(
            viewport={'width': 375 if mobile else 1366, 'height': 740 if mobile else 840},
            has_touch=mobile, is_mobile=mobile, reduced_motion='reduce',
            permissions=['clipboard-read', 'clipboard-write'])
        tab.on('pageerror', lambda e: errors.append(str(e)))
        tab.set_default_timeout(5000)
        tab.set_default_navigation_timeout(25000)
        exercise(tab, mobile)
        assert not errors, errors
        tab.close()
    browser.close()
