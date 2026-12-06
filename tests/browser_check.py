"""Run against the dev server: python3 tests/browser_check.py."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

URL = 'http://localhost:5173'
KEY = 'thtt-study-v1'
output = Path('test-results')
output.mkdir(exist_ok=True)
banks = json.loads(Path('src/questions.json').read_text())
questions = {q['id']: q for b in banks for q in b['questions']}

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, channel='chrome', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1440, 'height': 1000})
    page.emulate_media(reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(URL)
    page.wait_for_load_state('networkidle')
    expect(page.locator('.chapter-card')).to_have_count(len(banks))
    page.locator('#search').fill('xac suat')
    expect(page.locator('.chapter-card')).to_have_count(1)
    page.locator('#search').fill('')
    page.screenshot(path=str(output / 'desktop.png'), full_page=True)

    def configure(mode, chapter='01', section='all', count='10'):
        page.locator(f'.hero [data-action="configure"][data-mode="{mode}"]').click()
        form = page.locator('#config-form')
        form.locator('[name="chapter"]').select_option(chapter)
        form.locator('[name="section"]').select_option(section)
        form.locator('[name="count"]').select_option(count)
        form.locator('[name="shuffle"]').uncheck()
        form.locator('[type="submit"]').click()

    def stored():
        return page.evaluate('(key) => JSON.parse(localStorage.getItem(key))', KEY)

    # Chapter cards start every question immediately, with both sections shuffled.
    page.evaluate('Math.random = () => 0')
    for bank in banks[:2]:
        page.locator(f'.chapter-card[data-chapter="{bank["id"]}"]').click()
        expect(page.locator('dialog[open]')).to_have_count(0)
        session = stored()['session']
        original_ids = [q['id'] for q in bank['questions']]
        assert session['mode'] == 'practice'
        assert sorted(session['ids']) == sorted(original_ids)
        assert session['ids'] != original_ids
        assert {questions[qid]['section'] for qid in session['ids']} == {1, 2}
        expect(page.locator('.badge').first).to_have_text(f'Câu 1 / {len(original_ids)}')
        page.locator('.nav-item[data-view="home"]').click()

    configure('practice')
    expect(page.locator('.explanation')).to_have_count(0)
    page.locator('[data-action="answer"][data-answer="0"]').click()
    expect(page.locator('.explanation')).to_have_count(1)
    expect(page.locator('[data-action="check"]')).to_have_count(0)
    expect(page.locator('.option.correct')).to_have_count(1)
    expect(page.locator('.option.incorrect')).to_have_count(1)
    expect(page.locator('.option:not([disabled])')).to_have_count(0)
    assert stored()['session']['checked']['01-1'] is True
    page.reload(); page.wait_for_load_state('networkidle')
    page.get_by_role('button', name='Tiếp tục làm bài', exact=True).click()
    expect(page.locator('.explanation')).to_have_count(1)
    assert stored()['progress']['01-1']['correct'] is False
    page.locator('[data-action="bookmark"]').click()
    assert '01-1' in stored()['bookmarks']
    page.locator('[data-action="flag"]').click()
    expect(page.locator('.map-cell.flagged')).to_have_count(1)
    page.locator('[data-action="next"]').click()
    page.reload(); page.wait_for_load_state('networkidle')
    page.get_by_role('button', name='Tiếp tục làm bài', exact=True).click()
    expect(page.locator('.badge').first).to_have_text('Câu 2 / 10')
    page.locator('[data-action="submit"]').click()
    page.locator('[data-action="finish"]').click()
    expect(page.locator('.score-ring')).to_have_count(1)
    history = stored()['history'][-1]
    assert history['wrong'] == 1 and history['skipped'] == 9 and history['correct'] == 0
    page.locator('[data-action="review"]').first.click()
    expect(page.locator('.explanation')).to_have_count(1)
    page.locator('[data-action="results"]').click()
    page.locator('[data-action="retry"]').click()
    assert stored()['session']['mode'] == 'practice'
    page.locator('.nav-item[data-view="home"]').click()

    configure('exam')
    deadline = stored()['session']['deadline']
    correct = questions['01-1']['answer']
    page.locator(f'[data-action="answer"][data-answer="{correct}"]').click()
    expect(page.locator('.explanation')).to_have_count(0)
    # Exam answers remain editable.
    page.locator('[data-action="answer"][data-answer="0"]').click()
    page.locator(f'[data-action="answer"][data-answer="{correct}"]').click()
    page.reload(); page.wait_for_load_state('networkidle')
    page.get_by_role('button', name='Tiếp tục làm bài', exact=True).click()
    assert stored()['session']['deadline'] == deadline
    expect(page.locator('.option.selected')).to_have_count(1)
    expect(page.locator('.explanation')).to_have_count(0)
    page.locator('[data-action="submit"]').click()
    page.locator('[data-action="finish"]').click()
    assert stored()['history'][-1]['correct'] == 1
    assert stored()['progress']['01-1']['correct'] is True
    page.locator('.nav-item[data-view="home"]').click()
    configure('exam')
    page.evaluate('(key) => { const s=JSON.parse(localStorage.getItem(key)); s.session.deadline=Date.now()-1000; localStorage.setItem(key,JSON.stringify(s)); }', KEY)
    page.reload(); page.wait_for_load_state('networkidle')
    expect(page.locator('.score-ring')).to_have_count(1)
    assert stored()['session']['finished']

    # Shared tables and mathematical expressions on desktop and small screens.
    page.locator('.nav-item[data-view="home"]').click()
    configure('practice', chapter='04', section='2')
    page.locator('[data-action="jump"][data-index="1"]').click()
    expect(page.locator('.shared-data table')).to_have_count(1)
    assert page.locator('.katex').count() > 0
    page.screenshot(path=str(output / 'quiz.png'), full_page=True)
    page.set_viewport_size({'width': 390, 'height': 844})
    page.screenshot(path=str(output / 'mobile-quiz.png'), full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Mobile quiz overflow'
    page.locator('.nav-item[data-view="home"]').click()
    page.screenshot(path=str(output / 'mobile.png'), full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Mobile home overflow'
    for width in [320, 768, 1024]:
        page.set_viewport_size({'width':width,'height':900})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'Overflow at {width}'
    assert not errors, errors
    browser.close()
    print('PASS: search, practice, exam, grading, resume, bookmarks, flags, retry, auto-submit, math, shared tables and responsive layouts.')
