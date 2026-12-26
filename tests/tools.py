"""Exercise the 13 working tools in both languages with local, non-customer fixtures."""
import csv
import io
import sys
import os
from playwright.sync_api import sync_playwright, expect

url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:4173/'
kits = 'brief priority schedule decisions voices usability contrast fit system states compare roles events'.split()


def check(page, width, lang):
    base = f'{url}?lang={lang}#work'
    page.goto(base)
    find = page.locator
    live = find('#live')

    def field(key):
        return find(f'[data-k="{key}"]')

    def cmd(key):
        return find(f'[data-kit="{key}"]')

    def get_file(key):
        with page.expect_download() as pending:
            cmd(key).click()
        return pending.value.path().read_bytes()

    expect(find('#shelves .labcard')).to_have_count(20)
    for i in (1, 2, 3, 4, 5, 0):
        find(f'[data-group="{i}"]').click()
        expect(find('.labcard')).to_have_count(4 if i else 20)
    for name in kits:
        page.goto(base + '/' + name)
        expect(find(f'[data-tool="{name}"] .inputs')).to_be_visible()
        expect(find('.method li')).to_have_count(3)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), name
        md = get_file('md').decode()
        assert md.startswith('# ') and len(md)>35 and 'undefined' not in md
        if name not in ('brief', 'compare', 'contrast'):
            data = get_file('extra').decode('utf-8-sig')
            records = list(csv.reader(io.StringIO(data)))
            assert len(records) > 1 and all(len(r)==len(records[0]) for r in records)
        if name == 'brief':
            expect(find('.metrics b').last).to_have_text('3')
            field('goal').fill('TEST <svg> & no markup')
            expect(live).to_contain_text('TEST <svg> & no markup')
            expect(find('.metrics b').last).to_have_text('2')
        elif name == 'priority':
            expect(find('.metrics b').first).to_have_text('9')
            field('cap').fill('4')
            expect(find('.metrics b').first).to_have_text('4')
            field('0.4').fill('0')
            expect(cmd('md')).to_be_disabled()
            field('0.4').fill('5')
            expect(find('.metrics b').first).to_have_text('0')
        elif name == 'schedule':
            expect(live).to_contain_text('2026-06-08')
            field('off').fill('2026-06-08')
            expect(live).to_contain_text('2026-06-09')
            field('0.2').click()
            page.locator('#ink-options [data-value="' + str('2') + '"]').click()
            expect(find('.metrics b').last).to_have_text('2026-06-04')
            field('off').fill('2026-02-29')
            expect(cmd('md')).to_be_disabled()
            field('off').fill('')
        elif name == 'decisions':
            field('0.3').fill('')
            expect(find('.metrics b').last).to_have_text('1')
            field('0.1').click()
            page.locator('#ink-options [data-value="' + str('1') + '"]').click()
            expect(find('.metrics b').last).to_have_text('0')
            field('0.0').fill('=1+1')
            assert "'=1+1" in get_file('extra').decode()
        elif name == 'voices':
            field('text').fill('Export\nExport\nExport error\nOther')
            field('0.1').fill('export')
            field('1.1').fill('error')
            expect(find('.metrics b')).to_have_text(['3','1','1'])
            field('dedup').uncheck()
            expect(find('.metrics b').first).to_have_text('4')
        elif name == 'usability':
            expect(live).to_contain_text('27 s')
            expect(live).to_contain_text('50%')
            cmd('clock').click()
            cmd('clock').click()
            assert float(field('4.2').input_value()) >= 1
            field('4.1').click()
            page.locator('#ink-options [data-value="' + str('1') + '"]').click()
            expect(live).to_contain_text('60%')
            field('4.0').fill('P01')
            expect(cmd('md')).to_be_disabled()
            field('4.0').fill('P05')
        elif name == 'contrast':
            cmd('apply').click()
            expect(cmd('apply')).to_have_count(0)
            field('fg').fill('#000')
            expect(live).to_contain_text('21.00:1')
            cmd('swap').click()
            assert b'color: #FFFFFF;' in get_file('extra')
            field('fg').fill('#XYZ')
            expect(cmd('md')).to_be_disabled()
            field('fg').fill('#fff')
        elif name == 'fit':
            field('w').fill('45')
            cmd('widen').click()
            expect(find('.metrics b').first).to_have_text('0/5')
        elif name == 'system':
            expect(find('.metrics b').nth(1)).to_have_text('47')
            field('0.3').fill('99')
            expect(cmd('md')).to_be_disabled()
            field('0.3').fill('0')
        elif name == 'states':
            expect(find('.metrics b')).to_have_text(['13','11'])
            field('delete').check()
            field('ok2').check()
            expect(find('.metrics b')).to_have_text(['14','11'])
            field('case2').fill('New expected result')
            expect(field('ok2')).not_to_be_checked()
        elif name == 'roles':
            expect(find('.perm')).to_have_count(12)
            cmd('cycle:2-3').click()
            expect(find('.metrics b').last).to_have_text('0')
            cmd('more').first.click()
            expect(find('.perm')).to_have_count(16)
            field('r3').fill(field('r0').input_value())
            expect(cmd('md')).to_be_disabled()
            field('r3').fill('Custom role')
        elif name == 'compare':
            canvas = find('.diff-frame canvas')
            canvas.scroll_into_view_if_needed()
            rect = canvas.bounding_box()
            y = rect['y'] + 40
            page.mouse.move(rect['x'] + 25, y)
            page.mouse.down()
            page.mouse.move(rect['x'] + rect['width']*.75, y, steps=4)
            page.mouse.up()
            expect(field('split')).to_have_value('75')
            canvas.click(position={'x':52,'y':55})
            field('1.0').fill('Compare issue')
            for n in ('1','2','0'):
                field('mode').click()
                page.locator('#ink-options [data-value="' + str(n) + '"]').click()
                assert get_file('extra').startswith(b'\x89PNG')
            expect(live).to_contain_text('Compare issue')
        elif name == 'events':
            field('1.0').fill('coupon_view')
            expect(find('.metrics b').last).to_have_text('2')
            field('1.0').fill('click_again')
            expect(find('.metrics b').last).to_have_text('0')
        if cmd('add').count():
            count = find('.kit-card').count()
            cmd('add').click()
            expect(find('.kit-card')).to_have_count(count+1)
            cmd('drop:'+str(count)).click()
            cmd('undo').click()
            expect(find('.kit-card')).to_have_count(count+1)
            cmd('drop:'+str(count)).click()
        cmd('switch').click()
        if name == 'compare':
            expect(cmd('extra')).to_be_disabled()
            for key in ['left','right']:
                find(f'[data-pic="{key}"]').set_input_files('assets/preview.png')
                expect(find('.kit-upload span').nth(int(key=='right'))).to_contain_text('1440')
            expect(find('.diff-frame canvas')).to_be_visible()
            field('mode').click()
            page.locator('#ink-options [data-value="' + str('2') + '"]').click()
            assert find('canvas').evaluate("c=>c.getContext('2d').getImageData(100,100,1,1).data[0]") == 0
            find('[data-pic=right]').set_input_files('assets/workshops.png')
            expect(cmd('extra')).to_be_disabled()
        cmd('switch').click()
        expect(cmd('md')).to_be_enabled()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
        print('OK',width,name,flush=True)


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('BROWSER_PATH'))
    for width,lang in [(1280,'zh'),(390,'en')]:
        tab=browser.new_page(viewport={'width':width,'height':900},reduced_motion="reduce")
        errors=[]
        tab.on('pageerror', lambda e:errors.append(str(e)))
        tab.set_default_timeout(5000)
        check(tab,width,lang)
        assert not errors,errors
        tab.close()
    browser.close()
