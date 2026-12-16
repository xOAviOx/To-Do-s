"""Browser regression checks. Run with: python3 tests/test_todo.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


PAGE = (Path(__file__).resolve().parents[1] / "To-Do's" / "index.html").as_uri()


def test_tasks_survive_reload(page):
    page.goto(PAGE)
    page.locator("#todo-input").fill("Buy cinnamon")
    page.get_by_role("button", name="Add").click()
    page.locator("#todo-input").fill("Wrap gifts")
    page.locator("#todo-input").press("Enter")
    expect(page.locator(".task")).to_have_count(2)
    page.get_by_role("checkbox", name="Complete Buy cinnamon").check()
    page.reload()
    expect(page.locator(".task")).to_have_count(2)
    expect(page.get_by_role("checkbox", name="Complete Buy cinnamon")).to_be_checked()
    expect(page.get_by_text("Wrap gifts")).to_be_visible()
    page.get_by_role("button", name="Delete Wrap gifts").click()
    page.reload()
    expect(page.locator(".task")).to_have_count(1)
    expect(page.get_by_text("Buy cinnamon")).to_be_visible()


def test_task_text_is_rendered_as_text(page):
    page.goto(PAGE)
    payload = '<img src=x onerror="window.__taskInjected = true">'
    page.locator("#todo-input").fill(payload)
    page.get_by_role("button", name="Add").click()
    expect(page.locator(".task img")).to_have_count(0)
    expect(page.locator(".task-text")).to_have_text(payload)
    assert page.evaluate("window.__taskInjected !== true")
    page.reload()
    expect(page.locator(".task-text")).to_have_text(payload)
    expect(page.locator(".task img")).to_have_count(0)


def test_empty_and_invalid_storage(page):
    page.goto(PAGE)
    expect(page.locator(".empty-state")).to_be_visible()
    page.evaluate("localStorage.setItem('todo-list-v1', '{bad json')")
    page.reload()
    expect(page.locator(".empty-state")).to_be_visible()
    page.locator("#todo-input").fill("Fresh start")
    page.get_by_role("button", name="Add").click()
    expect(page.get_by_text("Fresh start")).to_be_visible()


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()
        page.set_default_timeout(3000)
        for test in (test_tasks_survive_reload, test_task_text_is_rendered_as_text, test_empty_and_invalid_storage):
            context.clear_cookies()
            page.goto(PAGE)
            page.evaluate("localStorage.clear()")
            test(page)
            print(f"PASS {test.__name__}")
        browser.close()
