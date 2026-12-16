# Browser regression checks

Install Python Playwright and its Chromium browser, then run the tests from the
repository root:

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/test_todo.py
```

The tests open the page locally. They check that tasks, completion, and deletion
survive reloads; Enter adds a task; task text remains plain text; and malformed
saved data does not break the app.
