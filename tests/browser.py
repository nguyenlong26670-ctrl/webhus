"""Run against a fresh Vite server. Requires Playwright and local Chromium."""
from shutil import which
import os
from playwright.sync_api import sync_playwright, expect

BASE = os.getenv("STUDY_URL", "http://127.0.0.1:3000/")
STATE = "studyhub-v1"


def check(page, width):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(8000)

    def visit(route):
        page.goto(BASE + "#/" + route)
        expect(page.locator("main")).to_be_visible()
        page.wait_for_timeout(120)
        assert page.evaluate("document.body.scrollWidth <= innerWidth"), route

    def state():
        return page.evaluate("key=>JSON.parse(localStorage.getItem(key))", STATE)

    def btn(text):
        return page.get_by_role("button", name=text, exact=True)

    visit("home")
    expect(page.locator(".subject")).to_have_count(5)
    btn("Sửa mục tiêu").click()
    page.locator("dialog select").select_option("4")
    btn("Lưu mục tiêu").click()
    page.locator(".subject").first.click()
    page.locator(".topic a.btn").first.click()
    expect(page.locator("h1")).to_have_text("Kết nối bảng với SQL JOIN")
    if width < 600:
        page.locator(".toc button").click()
        expect(page.locator(".toc nav")).to_be_visible()
    page.locator(".lesson .actions a").click()
    page.locator(".choice").first.click()
    btn("Nộp bài").click()
    expect(page.locator(".quiz .warning")).to_be_visible()
    assert not state()["history"][0]["ok"]
    page.locator(".entity button").last.click()
    expect(page.locator(".matched")).to_contain_text("Chi → NULL")
    btn("Chạy thử").click()
    expect(page.locator(".lesson .warning").last).to_contain_text("Kiểm tra lại cách thực hiện")
    page.locator("textarea").fill("SELECT c.name, o.id FROM customers c LEFT JOIN orders o ON c.id = o.customer_id")
    page.locator(".language select").select_option("en")
    expect(page.locator("textarea")).to_have_value("SELECT c.name, o.id FROM customers c LEFT JOIN orders o ON c.id = o.customer_id")
    btn("Run code").click()
    expect(page.get_by_text("All cases passed")).to_be_visible()
    page.reload()
    expect(page.locator("html")).to_have_attribute("lang", "en")
    assert state()["labs"] == ["join"] and state()["goal"] == 4
    visit("progress")
    page.locator('.skill a[href="#/bank/join/wrong"]').click()
    page.locator(".question-title").first.click()
    page.locator(".choice").nth(1).click()
    btn("Submit").click()
    expect(page.locator(".callout")).to_be_visible()
    assert state()["history"][0]["ok"]
    visit("bank")
    page.locator(".filters select").first.select_option("oop")
    page.locator(".filters select").nth(1).select_option("ship")
    page.locator(".filters select").nth(2).select_option("apply")
    expect(page.locator(".exercise")).to_have_count(2)
    btn("Save exercise").first.click()
    btn("Saved").click()
    expect(page.locator(".exercise")).to_have_count(1)
    visit("lesson/binary/lab")
    page.locator(".sim input").first.fill("9,1")
    expect(page.locator(".sim .red")).to_be_visible()
    page.locator(".sim input").first.fill("2,4,7,9,13,16,21")
    btn("left = mid + 1").click()
    btn("return mid").click()
    expect(page.get_by_text("Result · 5")).to_be_visible()
    for lesson in ["group", "list", "map", "ship", "encap", "binary", "stack"]:
        visit("lesson/" + lesson + "/lab")
        if lesson == "ship":
            page.locator(".policies button").last.click()
            expect(page.locator(".matched")).to_contain_text("Express.fee(4) = 32")
        if lesson == "list":
            btn("Run code").click()
            expect(page.locator(".case").first).to_contain_text("IndexOutOfBoundsException")
        page.locator("details.solution").last.locator("summary").click()
        btn("Load into editor").click()
        btn("Run code").click()
        expect(page.get_by_text("All cases passed")).to_be_visible(timeout=15000)
    for lesson, answer, interp in [("ci", "3.92", "coverage"), ("cond", "60", "base")]:
        visit("lesson/" + lesson + "/lab")
        if lesson == "ci":
            page.get_by_text("Inspect the first 20 confidence intervals").click()
            expect(page.locator(".intervals button")).to_have_count(20)
            page.locator(".intervals button").nth(1).click()
            expect(page.locator(".matched")).to_contain_text("Sample 2")
        page.locator('input[inputmode="decimal"]').fill(answer)
        page.locator(".lesson select").select_option(interp)
        btn("Check answer").click()
        expect(page.locator("p[role=status]")).to_contain_text("Correct!")
    assert len(state()["labs"]) == 10
    visit("exam")
    btn("A+ calculator").click()
    page.get_by_label("A+ cutoff").fill("9")
    page.get_by_label("Score 1").fill("10")
    page.get_by_label("Score 2").fill("9")
    expect(page.get_by_role("status")).to_contain_text("8.60")
    btn("Mock exam").click()
    page.locator("main select").first.select_option("join")
    btn("Start · 4 questions").click()
    page.locator(".choice").first.click()
    page.reload()
    expect(page.locator("input:checked")).to_have_count(1)
    btn("Submit exam").click()
    expect(page.get_by_text("Mock exam results", exact=False)).to_be_visible()
    assert len(state()["exams"][0]["attempts"]) == 4
    page.clock.install()
    page.locator("main select").first.select_option("join")
    page.locator("main select").last.select_option("1")
    btn("Start · 4 questions").click()
    page.clock.fast_forward(61000)
    expect(page.get_by_text("Mock exam results", exact=False).first).to_contain_text("0/4")
    assert len(state()["exams"]) == 2
    visit("glossary")
    page.locator("input[type=search]").fill("nhi phan")
    page.locator(".term").first.click()
    expect(page.locator("dialog")).to_be_visible()
    page.keyboard.press("Escape")
    page.locator('input[type=search]').fill("")
    expect(page.locator(".term")).to_have_count(42)
    btn("Quick review · 10 cards").click()
    btn("Reveal answer").click()
    btn("Again in 10 min").click()
    page.clock.fast_forward(601000)
    visit("home")
    page.locator('a[href="#/glossary/due"]').click()
    btn("Reveal answer").click()
    btn("Got it · +1 day(s)").click()
    expect(page.get_by_role("status")).to_be_visible()
    assert state()["review"]["db1"]["stage"] == 0
    assert not errors, errors
    print("PASS", width, "px: overview, roadmap, wrong retry, 10 labs, grades, exam and glossary")


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=which("chromium"), headless=True)
        for width in (1366, 390):
            page = browser.new_page(viewport={"width": width, "height": 850})
            try:
                check(page, width)
            except Exception:
                print(page.url, page.locator("main").inner_text()[-900:])
                raise
            finally:
                page.close()
        browser.close()
