"""Click through catalog entries and filters, including short screens and touch input."""
import os
import sys

from playwright.sync_api import expect, sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173/"


def run(page, touch):
    page.set_default_timeout(6000)
    page.set_default_navigation_timeout(25000)
    base = URL + ("?lang=en" if touch else "?lang=zh")
    page.goto(base + "#library/consumer")
    f = page.locator

    def hit(selector):
        button = f(selector) if isinstance(selector, str) else selector
        button.tap() if touch else button.click()

    def layout():
        assert page.evaluate("""() => document.documentElement.scrollWidth <= innerWidth &&
            !document.querySelector('select') &&
            !document.querySelector('main').innerText.includes('undefined')"""), page.url

    def menu(trigger, value):
        hit(trigger)
        panel = '#review-selector' if trigger == '#scope' else '#ink-options'
        popup = f(panel)
        expect(popup).to_be_visible()
        assert popup.evaluate("""el => {
            const r = el.getBoundingClientRect()
            return r.left >= 0 && r.top >= -1 && r.right <= innerWidth + 1 &&
              r.bottom <= innerHeight + 1
        }""")
        hit(f'{panel} [data-value="{value}"]')
        expect(popup).to_be_hidden()

    layout()
    hit('#category')
    page.keyboard.press("End")
    page.keyboard.press("Escape")
    expect(f('#category')).to_have_attribute('value', '0')
    expect(f('#category')).to_be_focused()
    page.keyboard.press("ArrowDown")
    page.keyboard.press("ArrowDown")
    page.keyboard.press("Enter")
    expect(f('#category')).to_have_attribute('value', '1')
    expect(f('.labcard')).to_have_count(3)
    hit('#category')
    hit('#library h2')
    expect(f('#ink-options')).to_have_count(0)
    hit('[data-act="saved"]')
    expect(f('.filters [aria-pressed=true]')).to_have_count(1)
    expect(f('.empty')).to_be_visible()
    hit('.empty button')
    for index, count in [(2, 15), (3, 6), (1, 15), (0, 30)]:
        hit(f'[data-act="audience"][data-i="{index}"]')
        expect(f('.labcard')).to_have_count(count)
        for topic in [1, 2, 3, 0]:
            menu("#category", topic)
            expect(f(".labcard")).to_have_count(int(f("#library sup").inner_text()))
            layout()
    hit('.labcard .fave >> nth=1')
    hit('[data-act="saved"]')
    expect(f('.labcard')).to_have_count(1)
    hit('.labcard .fave')
    expect(f('.empty')).to_be_visible()
    hit('.empty button')
    print("OK", touch, "topics, counts, saved, keyboard, outside click", flush=True)

    cards = f('.labcard>a')
    labs = cards.evaluate_all("a=>a.map(el=>el.hash)")
    assert len(set(labs)) == 30
    for link in labs:
        hit(f'.labcard>a[href="{link}"]')
        expect(f('.detail')).to_have_attribute('data-lab', link[5:])
        expect(f('#sim')).to_be_visible()
        layout()
        hit('[data-act=reset]')
        hit('.review a')
        expect(f('#scope')).to_have_attribute('value', str(labs.index(link)))
        expect(f('.checkgroup input')).to_have_count(3)
        hit('.checkgroup a')
        hit('.trail a[href="#library"]')
        expect(cards).to_have_count(30)
    hit(f'.labcard>a[href="{labs[0]}"]')
    hit('.trail div a >> nth=0')
    expect(f('.detail')).to_have_attribute('data-lab', labs[-1][5:])
    hit('.trail div a >> nth=1')
    expect(f('.detail')).to_have_attribute('data-lab', labs[0][5:])
    print("OK", touch, "30 lab cards, reset, review links, return and wraparound", flush=True)

    page.goto(base + '#work')
    expect(cards).to_have_count(20)
    tools = cards.evaluate_all("a=>a.map(el=>el.hash)")
    assert len(set(tools)) == 20
    for link in tools:
        hit(f'.labcard>a[href="{link}"]')
        expect(f('.writer')).to_be_visible()
        expect(f('.result')).to_be_visible()
        layout()
        for trigger in f('.writer button.ink-pick').all():
            hit(trigger)
            expect(f('#ink-options [aria-selected=true]')).to_have_count(1)
            page.keyboard.press('Escape')
        hit(f('main a[href="#work"]').first)
        expect(cards).to_have_count(20)
    print("OK", touch, "20 work entries, dropdowns and return", flush=True)
    page.goto(base + '#checklist')
    menu('#scope', -4)
    expect(f('.checkgroup input')).to_have_count(18)
    menu('#scope', 29)
    expect(f('.checkgroup a')).to_have_attribute('href', labs[-1])
    menu('#scope', -1)
    expect(f('.checkgroup input')).to_have_count(90)
    for label in f('.checkgroup label').all():
        hit(label)
    expect(f('#progress progress')).to_have_attribute('value', '90')
    hit('[data-act=clear]')
    hit('#toast button')
    expect(f('.checkgroup.complete')).to_have_count(30)
    hit('footer [data-act=skill]')
    hit('[data-act=prompt]')
    expect(f('[data-act=prompt]')).to_have_class('btn copied')
    with page.expect_download() as skill:
        hit('dialog a[download]')
    assert skill.value.suggested_filename == 'SKILL.md'
    hit('dialog [data-act=close]')
    hit('header [data-act=lang]')
    expect(f('#scope')).to_be_visible()
    expect(f('.checkgroup.complete')).to_have_count(30)
    print("OK", touch, "90 items, reset, restore, skill and language", flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("BROWSER_PATH"))
    for mobile in [False, True]:
        errors = []
        page = browser.new_page(
            viewport={"width": 375 if mobile else 1366, "height": 740 if mobile else 860},
            is_mobile=mobile,
            has_touch=mobile,
            reduced_motion="reduce",
            permissions=["clipboard-read", "clipboard-write"],
        )
        page.on('pageerror', lambda error: errors.append(str(error)))
        run(page, mobile)
        assert not errors, errors
        page.close()
    browser.close()
