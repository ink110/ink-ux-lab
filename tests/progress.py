"""Prove that saved progress can be reopened and undone in every workshop."""
import json
import os
import sys
from playwright.sync_api import sync_playwright, expect

url = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('BROWSER_PATH'))
    p = browser.new_page(reduced_motion='reduce')
    errors = []
    p.on('pageerror',lambda e:errors.append(e))
    p.set_default_timeout(5500)
    p.goto(url+'?lang=zh#work')
    f = p.locator
    expect(f('.labcard')).to_have_count(20)
    links = f('.labcard a').evaluate_all('(a)=>a.map(x=>x.href)')
    for url in links:
        p.goto(url)
        f('.file-actions summary').click()
        with p.expect_download() as waiting:
            f('[data-save]').click()
        raw = waiting.value.path().read_bytes()
        data = json.loads(raw)
        assert data['id']==url.split('/')[-1]
        assert not {'image','images','running','left','right'}.intersection(data['content'])
        f('[data-kit=switch], [data-cmd=example]').click()
        entry = f('.file-actions input')
        entry.set_input_files({'name':'saved.json','mimeType':'application/json','buffer':raw})
        expect(f('[data-back]')).to_be_visible()
        expect(f('#mode,#kind')).to_contain_text('示例')
        f('[data-back]').click()
        expect(f('#mode,#kind')).to_contain_text('草稿')
        if data['id']=='brief':
            f('[data-k=who]').fill('Ink <Test> 123')
            with p.expect_download() as waiting:
                f('[data-save]').click()
            saved = waiting.value.path().read_bytes()
            p.reload()
            entry.set_input_files({'name':'test.json','mimeType':'application/json','buffer':saved})
            expect(f('[data-k=who]')).to_have_value('Ink <Test> 123')
            entry.set_input_files({'name':'bad.json','mimeType':'application/json','buffer':b'{}'})
            expect(f('#toast')).to_contain_text('无法打开')
            expect(f('[data-k=who]')).to_have_value('Ink <Test> 123')
        assert not errors, errors
        print('OK',data['id'],flush=True)
    browser.close()
