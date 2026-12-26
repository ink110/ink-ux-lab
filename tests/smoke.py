"""Run with Playwright for Python against a local server or an explicit Pages URL."""
import os
import sys
from playwright.sync_api import sync_playwright, expect

URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173/"


def test(page, width):
    page.set_viewport_size({"width": width, "height": 920})
    page.set_default_timeout(4500)
    page.set_default_navigation_timeout(20000)
    page.goto(URL)
    find = page.locator

    def action(key, index=None):
        query = f'[data-act="{key}"]'
        if index is not None:
            query += f'[data-i="{index}"]'
        find(query).first.click()

    def do(key):
        find(f'[data-do="{key}"]').first.click()

    def go(path):
        page.goto(URL + "#" + path)
        page.wait_for_function("() => document.activeElement === document.querySelector('main') || document.activeElement === document.body")
        assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), path

    expect(find(".welcome")).to_be_visible()
    expect(find("nav [aria-current]")).to_have_attribute("href", "#home")
    find('.start-path[href="#labs"]').click()
    expect(find(".labcard")).to_have_count(24)
    expect(find(".import-preview output")).to_have_text("983")
    action("preview", 1)
    expect(find(".import-preview output")).to_have_text("0")
    expect(find(".import-preview a")).to_have_attribute("href", "#lab/import/1/1")
    action("preview", 0)
    expect(find(".import-preview output")).to_have_text("983")
    action("audience", 1)
    expect(find(".labcard")).to_have_count(12)
    action("star", 0)
    action("saved")
    expect(find(".labcard")).to_have_count(1)
    find(".labcard a").click()
    do("page")
    expect(find("#sim strong")).to_contain_text("4 / 12")
    do("next")
    expect(find("#sim strong")).to_contain_text("0 / 12")
    action("condition", 1)
    do("all")
    do("next")
    do("5")
    expect(find("#sim strong")).to_contain_text("11 / 12")
    assert find("thead input").evaluate("e=>e.indeterminate")
    do("apply")
    expect(find("tbody")).to_contain_text("已标记")
    action("card", 0)
    expect(find("dialog")).to_be_visible()
    page.keyboard.press("Escape")
    action("ai")
    expect(find("#toast")).to_contain_text("已复制")
    go("lab/forms")
    action("condition", 1)
    do("submit")
    expect(find("[data-field='0']")).to_be_focused()
    do("fill")
    do("submit")
    do("fill")
    do("back")
    find("[data-field='0']").fill("仓库 A & B")
    action("option", 0)
    expect(find("[data-field='0']")).to_have_value("仓库 A & B")
    do("submit")
    expect(find(".receipt")).to_contain_text("规则已保存")
    go("lab/surfaces")
    do("view1")
    expect(find(".surface")).to_contain_text("896")
    page.keyboard.press("Escape")
    expect(find("[data-do=view1]")).to_be_focused()
    action("condition", 1)
    do("view0")
    do("adjacent")
    expect(find(".surface")).to_contain_text("896")
    do("confirm")
    action("condition", 2)
    do("view0")
    find("[data-field=note]").fill("OK")
    do("dismiss")
    do("view0")
    expect(find("[data-field=note]")).to_have_value("OK")
    go("lab/filters")
    action("condition", 1)
    do("f0")
    do("f1")
    expect(find("tbody tr")).to_have_count(4)
    do("run")
    expect(find("tbody tr")).to_have_count(1)
    action("option", 0)
    do("f0")
    do("f1")
    expect(find("tbody tr")).to_have_count(1)
    expect(find("#sim .srow").first).to_contain_text("请求 2")
    go("lab/import")
    do("step")
    expect(find(".figures b").last).to_have_text("983")
    do("step")
    do("step")
    expect(find(".figures b").last).to_have_text("1,000")
    action("condition", 1)
    do("step")
    expect(find(".figures b").last).to_have_text("0")
    action("option", 0)
    do("step")
    expect(find("#sim")).to_contain_text("两套价格")
    go("lab/undo")
    do("remove")
    do("undo")
    expect(find("#sim")).to_contain_text("已恢复")
    action("condition", 1)
    do("remove")
    do("cancel")
    do("remove")
    do("confirm")
    expect(find("#sim")).to_contain_text("无法撤销")
    find(".review a").click()
    expect(find(".checkgroup input")).to_have_count(3)
    find(".checkgroup input").first.check()
    page.reload()
    expect(find(".checkgroup input").first).to_be_checked()
    with page.expect_download() as pending:
        action("download")
    download = pending.value
    document = download.path().read_text()
    assert download.suggested_filename == "ink-review-undo-zh.md"
    assert document.count("- [x]") == 1 and document.count("- [ ]") == 2
    for scope, segment in (("-2", "b2b"), ("-3", "consumer")):
        find("#scope").select_option(scope)
        expect(find(".checkgroup input")).to_have_count(36)
        with page.expect_download() as pending:
            action("download")
        doc = pending.value
        assert doc.suggested_filename == f"ink-review-{segment}-zh.md"
        assert doc.path().read_text().count("- [x]") == int(segment == "b2b")
        assert doc.path().read_text().count("- [") == 36
    find("#scope").select_option("-1")
    expect(find(".checkgroup input")).to_have_count(72)
    action("copy")
    expect(find("#toast")).to_contain_text("已复制")
    action("clear")
    expect(find("input:checked")).to_have_count(0)
    go("map")
    expect(find(".tree .concept")).to_have_count(12)
    if width > 865:
        action("zoom", 1)
        expect(find(".zoom")).to_contain_text("115%")
    action("search")
    find("#query").fill("原子性")
    find("#results button").first.click()
    expect(find("dialog h2")).to_contain_text("原子性")
    find("dialog a.blue").click()
    expect(find(".figures")).to_be_visible()
    go("lab/import/1/0")
    expect(find(".scenarios [aria-pressed=true]")).to_have_attribute("data-i", "1")
    expect(find(".seg [aria-pressed=true]")).to_have_attribute("data-i", "0")
    action("share")
    assert page.evaluate("navigator.clipboard.readText()").endswith("?lang=zh#lab/import/1/0")
    go("lab/offline/1/0")
    find("[data-field=message]").fill("Private draft")
    action("share")
    link = page.evaluate("navigator.clipboard.readText()")
    assert link.endswith("?lang=zh#lab/offline/1/0") and "Private" not in link
    go("lab/import/99/bad")
    expect(find(".seg [aria-pressed=true]")).to_have_attribute("data-i", "0")
    action("lang")
    expect(find("html")).to_have_attribute("lang", "en")
    if width <= 865:
        action("menu")
    action("skill")
    with page.expect_download() as pending:
        find("a[download]").click()
    download = pending.value
    assert "ink-ux-review" in download.path().read_text()
    action("close")
    go("home")
    expect(find(".welcome")).to_be_visible()
    go("labs")
    action("saved")
    expect(find(".labcard")).to_have_count(1)
    print("OK", width, "six labs, map, saved state, exports, search, language and skill")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("BROWSER_PATH"))
    for viewport in (1440, 390):
        errors = []
        ctx = browser.new_context(permissions=["clipboard-write", "clipboard-read"], reduced_motion="reduce")
        tab = ctx.new_page()
        tab.on("pageerror", lambda err: errors.append(str(err)))
        test(tab, viewport)
        assert not errors, errors
        ctx.close()
    browser.close()
