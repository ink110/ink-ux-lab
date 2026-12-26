"""Exercise authoring and inspect native slide and notes parts for every deck."""
import os
import sys
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as xml
from playwright.sync_api import sync_playwright, expect

url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:4173/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('BROWSER_PATH'))
    for width,lang in [(1280,'zh'),(390,'en')]:
        page = browser.new_page(viewport={'width':width,'height':920},reduced_motion="reduce")
        errors = []
        page.on('pageerror',lambda e: errors.append(e))
        page.set_default_timeout(8000)
        page.goto(url+'?lang='+lang+'#work')
        find=page.locator
        expect(find('.labcard')).to_have_count(20)
        for tool in ('competition','research','funnel','critique','promotion','annual','upgrade'):
            page.goto(url+'?lang='+lang+'#work/'+tool)
            expect(find('.writer')).to_be_visible()
            find('.method summary').click()
            expect(find('.method li')).to_have_count(3)
            find('.method summary').click()
            if tool=='funnel':
                expect(find('#live')).to_contain_text('432')
                expect(find('#live')).to_contain_text('24.0%')
                expect(find('#live')).to_contain_text('-10.0')
                end=find('[data-field-id="9"]')
                end.fill('9000')
                expect(find('[data-cmd=md]')).to_be_disabled()
                end.fill('360')
                expect(find('#live')).to_contain_text('30.0%')
            if tool=='critique':
                find('[data-cmd=variant]').first.click()
                expect(find('.v0')).to_be_visible()
                find('[data-field-id="0"]').fill('Keep this observation')
                find('#visual input[type=file]').set_input_files('assets/preview.png')
                expect(find('#visual img')).to_be_visible()
                expect(find('[data-field-id="0"]')).to_have_value('Keep this observation')
            if tool in ('promotion','annual','upgrade'):
                find('.slide-tabs button').last.click()
                expect(find('.slide5')).to_be_visible()
                with page.expect_download(timeout=18000) as pending:
                    find('[data-cmd=ppt]').click()
                deck=pending.value
                if os.getenv('DECK_OUTPUT'):
                    deck.save_as(Path(os.environ['DECK_OUTPUT'])/(lang+'-'+deck.suggested_filename))
                with ZipFile(deck.path()) as z:
                    for j in range(1,7):
                        slide=xml.fromstring(z.read(f'ppt/slides/slide{j}.xml'))
                        assert len(slide.findall('.//{*}t'))>=5
                        notes=xml.fromstring(z.read(f'ppt/notesSlides/notesSlide{j}.xml'))
                        assert len(''.join(notes.itertext()))>6
            if tool=='promotion':
                find('.attach input').set_input_files('assets/preview.png')
                expect(find('.slide5 img')).to_be_visible()
                find('.slide-tabs button').first.click()
                expect(find('.slide0 img')).to_have_count(0)
                with page.expect_download(timeout=18000) as pending:
                    find('[data-cmd=ppt]').click()
                picdeck=pending.value
                with ZipFile(picdeck.path()) as z:
                    media=[k for k in z.namelist() if k.startswith('ppt/media/') and k.endswith('.png')]
                    assert any(z.read(k)==Path('assets/preview.png').read_bytes() for k in media)
                    assert b'<p:pic>' in z.read('ppt/slides/slide6.xml')
                find('.slide-tabs button').last.click()
                find('[data-cmd=remove]').click()
                expect(find('.slide5 img')).to_have_count(0)
            if tool!='critique':
                find('[data-cmd=example]').click()
            field=find('[data-field-id="0"]')
            field.fill('TEST <b>Editable & safe</b>')
            expect(find('#live')).to_contain_text('TEST <b>Editable & safe</b>')
            if tool=='funnel':
                for n,v in enumerate([100,70,35,120,80,50],4):
                    find(f'[data-field-id="{n}"]').fill(str(v))
            with page.expect_download() as md:
                find('[data-cmd=md]').click()
            assert 'TEST' in md.value.path().read_text()
            find('[data-cmd=example]').click()
            find('[data-cmd=example]').click()
            expect(find('[data-field-id="0"]')).to_have_value('TEST <b>Editable & safe</b>')
            assert not errors,errors
            print('OK',width,tool,flush=True)
        page.close()
    browser.close()
