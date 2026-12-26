"""Interaction checks for the lab bench, palette and mobile editing shortcuts."""
import os
import sys

from playwright.sync_api import expect, sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173/"


def studio(page, width, lang):
    f = page.locator
    base = URL + "?lang=" + lang
    page.goto(base + "#labs")
    expect(f(".labcard>a")).to_have_count(30)
    links = f(".labcard>a").evaluate_all("links=>links.map(a=>a.hash)")
    # All scenarios can be opened twice under identical conditions.
    for route in links:
        page.goto(base + route)
        expect(f(".detail")).to_have_attribute("data-lab", route[5:])
        f('[data-act="compare"]').click()
        expect(f("#peer")).to_be_visible()
        assert f("#peer").inner_text().strip(), route
        assert page.evaluate("""() => {
            const ids = [...document.querySelectorAll('[id]')].map(e=>e.id)
            return new Set(ids).size===ids.length && document.documentElement.scrollWidth<=innerWidth
        }"""), route
        if route == "#lab/selection":
            f('#sim [data-do="page"]').click()
            expect(f("#sim strong")).to_contain_text("4 / 12")
            expect(f("#peer strong")).to_contain_text("0 / 12")
            f('#peer [data-do="all"]').click()
            expect(f("#peer strong")).to_contain_text("12 / 12")
            expect(f("#sim strong")).to_contain_text("4 / 12")
        if route == "#lab/forms":
            f('#sim [data-field="0"]').fill("Local sample")
            expect(f('#peer [data-field="0"]')).to_have_value("")
        if route == "#lab/surfaces":
            f('[data-side="other"]').click()
            page.locator('#ink-options [data-value="' + str("2") + '"]').click()
            f('#peer [data-do="view0"]').click()
            expect(f('#peer [data-field="note"]')).to_be_visible()
        f('[data-act="compare"]').click()
        expect(f("#peer")).to_be_hidden()
        if route == "#lab/forms":
            expect(f('#sim [data-field="0"]')).to_have_value("Local sample")
    print("OK", width, "30 comparison pairs, independent input and selection", flush=True)
    page.goto(base + "#lab/type/1/0")
    f('#sim input[type=range]').fill("160")
    expect(f("#sim .route-line b")).to_be_hidden()
    f(".seg [aria-pressed=true]").press("ArrowRight")
    expect(f("#sim .route-line b")).to_be_visible()
    expect(f("#sim output")).to_have_text("160%")
    f('[data-act="compare"]').click()
    f('.scenarios [data-i="0"]').click()
    expect(f('.primary-sample .sample-name b')).to_have_text('B')
    expect(f('.secondary-sample .sample-name b')).to_have_text('A')
    expect(f('#sim output')).to_have_text("100%")
    f('#peer input[type=range]').fill("175")
    expect(f("#sim output")).to_have_text("175%")
    expect(f("#peer .route-line b")).to_be_hidden()
    f('#peer [data-do="expand"]').click()
    expect(f("#peer .route-line b")).to_be_visible()
    f('#peer [data-do="03"]').click()
    expect(f("#peer .rail-result.no")).to_be_visible()
    f('#peer [data-do="06"]').click()
    expect(f("#peer .rail-result.yes")).to_contain_text("1")
    f('[data-act=share]').click()
    share = page.evaluate("navigator.clipboard.readText()")
    assert share.endswith("#lab/type/1/1/split/175")
    page.goto(share)
    expect(f("#peer output")).to_have_text("175%")
    expect(f("#sim .route-line b")).to_be_visible()
    expect(f("#peer .route-line b")).to_be_hidden()
    print("OK", width, "shared font scale, real clipping, feedback and deep link", flush=True)
    page.keyboard.press("Control+k")
    f('[data-kind="2"]').click()
    expect(f("#results [role=option]")).to_have_count(20)
    f("#query").press("ArrowDown")
    target = f('#results [aria-selected=true]').get_attribute("href")
    f("#query").press("Enter")
    expect(page).to_have_url(base + target)
    page.goto(base + "#checklist/type")
    f(".checkgroup input").first.check()
    f('[data-act="clear"]').click()
    expect(f(".checkgroup input:checked")).to_have_count(0)
    f("#toast button").click()
    expect(f(".checkgroup input:checked")).to_have_count(1)
    print("OK", width, "keyboard search, undo clear", flush=True)
    if width < 800:
        for tool in ["competition","annual","states","contrast"]:
            page.goto(base + "#work/" + tool)
            f('.work-jumps button').nth(1).click()
            expect(f('.result')).to_be_in_viewport()
            f('.work-jumps button').nth(2).click()
            expect(f('.result>.row')).to_be_in_viewport()
            f('.work-jumps button').first.click()
            expect(f('.writer')).to_be_in_viewport()
        print("OK", width, "mobile edit, preview and export", flush=True)


def motion(page, url):
    def click_and_sample(selector):
        return page.evaluate("""async selector => {
            document.querySelector(selector).click()
            await new Promise(resolve=>requestAnimationFrame(resolve))
            return document.getAnimations().map(a=>a.animationName||a.id)
        }""", selector)
    for preference, enabled in [("no-preference", True), ("reduce", False)]:
        page.emulate_media(reduced_motion=preference)
        page.goto(url + "?lang=zh#home")
        page.locator(".start-here").wait_for()
        names = click_and_sample(".choice [data-ticket='1']")
        assert ("travel" in names) == enabled, names
        page.goto(url + "?lang=zh#lab/type/1/0")
        page.locator("#sim .rail-main").wait_for()
        names = click_and_sample(".seg [data-i='1']")
        assert ("travel" in names) == enabled, names
        names = click_and_sample("[data-act=compare]")
        assert ("ink-move" in names) == enabled, names
    print("OK motion and reduced motion")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("BROWSER_PATH"))
    for lang, width in [("zh", 1440), ("en", 390)]:
        errors = []
        context = browser.new_context(
            viewport={"width": width, "height": 900},
            reduced_motion="reduce",
            permissions=["clipboard-read", "clipboard-write"],
        )
        tab = context.new_page()
        tab.on("pageerror", lambda e: errors.append(str(e)))
        studio(tab, width, lang)
        assert not errors, errors
        context.close()
    motion(browser.new_page(), URL)
    browser.close()
