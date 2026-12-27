"""Check the first-visit guide, its examples, and every card in both languages."""
import os
import sys

from playwright.sync_api import expect, sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173/"


def test(page, lang, width):
    page.set_default_timeout(6500)
    page.set_default_navigation_timeout(20000)
    page.set_viewport_size({"width": width, "height": 920})
    base = URL + "?lang=" + lang
    find = page.locator
    page.goto(base)
    expect(find(".welcome h1")).to_contain_text("设计评审" if lang == "zh" else "Design debate")
    expect(find(".welcome .guide-intro .eyebrow")).to_contain_text("免费" if lang == "zh" else "FREE")
    for count in ("1,000", "17", "983"):
        expect(find(".welcome .guide-intro p")).to_contain_text(count)
    expect(find("nav [aria-current]")).to_have_attribute("href", "#home")
    expect(find(".import-preview output")).to_have_text("983")
    find('[data-act="preview"][data-i="1"]').click()
    expect(find(".import-preview output")).to_have_text("0")
    expect(find("[data-open-import]")).to_have_attribute("href", "#lab/import/1/1")
    find('[data-act="preview"][data-i="0"]').click()
    expect(find("[data-open-import]")).to_have_attribute("href", "#lab/import")
    assert page.url == base
    for region in ("header", "footer"):
        link = find(region + " .brand")
        expect(link).to_have_accessible_name("Ink UX Lab · " + ("返回首页" if lang == "zh" else "Home"))
        # External SVG fragments load independently of the page's first paint.
        page.wait_for_function("""selector => {
            const parts = document.querySelectorAll(selector + " use:not(.ink-smile)")
            return parts.length === 4 && [...parts].every(part => part.getBBox().width > 0)
        }""", arg=region + " .brand")
        assert link.evaluate("""el => {
            const logo = el.querySelector('svg')
            const box = logo.viewBox.baseVal
            const {width, height} = logo.getBoundingClientRect()
            const rect = el.getBoundingClientRect()
            const next = [...el.parentElement.children].find(x => x !== el && x.offsetWidth)
            return Math.abs(width / height - box.width / box.height) < 0.01 &&
                   rect.height >= 44 && rect.right <= next.getBoundingClientRect().left
        }""")
    find(".root img").evaluate("img => img.decode()")
    assert find("nav a").evaluate_all("links => links.map(a => a.hash)") == [
        "#home", "#labs", "#work", "#checklist"
    ]

    def navigate(route):
        menu = find('[data-act="menu"]')
        if menu.is_visible():
            menu.click()
        find(f'nav a[href="#{route}"]').click()
        expect(find('nav a[aria-current="page"]')).to_have_attribute("href", "#" + route)
        expect(find('nav.open')).to_have_count(0)

    navigate("labs")
    expect(find(".import-preview")).to_be_in_viewport()
    expect(find(".labcard")).to_have_count(30)
    find('.intro [href="#library/all"]').click()
    expect(find("#library h2")).to_be_in_viewport()
    expect(find("nav [aria-current]")).to_have_attribute("href", "#labs")
    navigate("home")
    expect(find(".welcome h1")).to_be_in_viewport()
    find(".start-path").first.click()
    expect(find(".import-preview")).to_be_in_viewport()
    find('.intro [href="#lab/import"]').click()
    find('#sim [data-do="step"]').click()
    expect(find(".figures b").last).to_have_text("983")
    find('[data-act="contrast-import"]').click()
    expect(find(".figures b").nth(1)).to_have_text("983")
    expect(find(".figures b").last).to_have_text("0")
    expect(find("#sim")).to_be_visible()
    expect(find("nav [aria-current]")).to_have_attribute("href", "#labs")
    find("header .brand").click()
    expect(find(".welcome h1")).to_be_in_viewport()
    expect(find("nav [aria-current]")).to_have_attribute("href", "#home")
    expect(find(".start-path")).to_have_count(4)
    assert find(".start-path").evaluate_all(
        "links => links.map(a => a.hash)"
    ) == ["#labs", "#map/0", "#map/tools", "#checklist"]
    expect(find(".route-line b")).to_be_hidden()
    find("[data-jump-ticket]").click()
    expect(find('[data-ticket="0"]')).to_be_focused()
    for setting in (1, 0, 1):
        toggle = find(f'[data-ticket="{setting}"]')
        toggle.click()
        expect(toggle).to_have_attribute("aria-pressed", "true")
        if setting:
            expect(find(".route-line b")).to_be_visible()
            expect(find(".ticket-hint")).to_contain_text("06")
            assert find(".route-line").evaluate("e => e.scrollWidth <= e.clientWidth")
        else:
            expect(find(".route-line b")).to_be_hidden()
    find(".ticket-link").click()
    expect(find(".typecard")).to_be_visible()
    find('[data-do="06"]').click()
    expect(find("#sim")).to_contain_text("正确" if lang == "zh" else "Correct")
    page.goto(base + "#map")
    find(".start-path").nth(1).click()
    expect(find("#guide-cards")).to_be_focused()
    expect(find("nav [aria-current]")).to_have_attribute("href", "#home")
    seen = set()
    links = set()
    for idx in range(5):
        find(f'.tracks [data-i="{idx}"]').click()
        expect(find(".tree .concept")).to_have_count(12)
        find(".topic-question").click()
        expect(find("dialog .simple-story")).to_be_visible()
        page.keyboard.press("Escape")
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        assert find(".branch").evaluate_all("""nodes => nodes.every((el, i) => {
            const r = el.getBoundingClientRect()
            return nodes.slice(i+1).every(other => {
                const s = other.getBoundingClientRect()
                return r.bottom <= s.top || r.right <= s.left || s.bottom <= r.top || s.right <= r.left
            })
        })""")
        for branch in find(".branch").all():
            href = branch.locator("a").get_attribute("href")
            links.add(href)
            for button in branch.locator("button").all():
                question = button.inner_text().strip()
                button.click()
                expect(find("dialog h2")).to_contain_text(question)
                expect(find("dialog a.blue")).to_have_attribute("href", href)
                expect(find("dialog .deeper .note")).to_be_hidden()
                story = find("dialog .simple-story").inner_text()
                assert len(story) > 20 and "undefined" not in story
                seen.add(story)
                find("dialog .deeper summary").click()
                expect(find("dialog .deeper .note")).to_be_visible()
                page.keyboard.press("Escape")
    assert len(seen) == 60 and len(links) == 30
    page.goto(base + "#map")
    find(".start-path").nth(2).click()
    expect(find("#guide-tools")).to_be_focused()
    expect(find(".job-list details")).to_have_count(5)
    urls = find(".job-list a").evaluate_all("a => a.map(x => x.hash)")
    assert len(set(urls)) == 20
    find(".job-list summary").last.click()
    find('.job-list [href="#work/annual"]').click()
    expect(find('[data-cmd="ppt"]')).to_be_visible()
    page.goto(base + "#map/tools")
    find('.guide-help [data-act="search"]').click()
    find("#query").fill("做年度总结" if lang == "zh" else "year-end review")
    expect(find('#results [href="#work/annual"]')).to_have_count(1)
    page.keyboard.press("Escape")
    page.goto(base + "#map")
    find(".start-path").last.click()
    expect(find(".checkgroup input")).to_have_count(90)
    find("footer .brand").click()
    expect(find(".welcome h1")).to_be_in_viewport()
    print("OK", lang, width, "ticket, four routes, 60 examples, 20 tools and checklist", flush=True)


def test_mascot(page):
    page.goto(URL + "?lang=zh#work")
    link = page.locator("header .brand")
    link.click()
    expect(page.locator(".welcome")).to_be_visible()
    # Pause at the apex so slow machines check the same expression.
    page.wait_for_function("""() => {
        const hop = document.getAnimations().find(a => a.id === "ink-hop")
        if (!hop) return false
        hop.pause()
        hop.currentTime = hop.effect.getTiming().duration * 0.38
        return true
    }""")
    eyes = link.locator(".ink-look")
    smile = link.locator(".ink-smile")
    expect(eyes).to_be_hidden()
    expect(smile).to_be_visible()
    page.evaluate("document.getAnimations().find(a => a.id === 'ink-hop').finish()")
    expect(eyes).to_be_visible()
    expect(smile).to_be_hidden()
    page.emulate_media(reduced_motion="reduce")
    link.click()
    expect(link.locator(".responding")).to_have_count(0)
    expect(eyes).to_be_visible()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("BROWSER_PATH"))
    for language, size in (("zh", 1440), ("en", 390), ("zh", 320), ("en", 866)):
        errors = []
        tab = browser.new_page(reduced_motion="reduce")
        tab.on("pageerror", lambda err: errors.append(str(err)))
        test(tab, language, size)
        assert not errors, errors
        tab.close()
    test_mascot(browser.new_page(reduced_motion="no-preference"))
    browser.close()
