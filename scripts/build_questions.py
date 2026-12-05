"""Convert the repository question banks; fail on inconsistent source data."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
QUESTION = re.compile(r'^\*\*Câu (\d+)\.\*\*\s*', re.M)
EXPLANATION = re.compile(r'^- \*\*Câu (\d+) \(([ABCD])\):\*\*\s*', re.M)
SHARED = re.compile(r'^\*\*(?:Dữ liệu cho )?Câu (\d+)\s*[–—-]\s*Câu (\d+)[^\n]*', re.M)


def parse_bank(path):
    text = path.read_text(encoding='utf-8')
    question_text, answer_text = re.split(r'^## Đáp án[^\n]*', text, maxsplit=1, flags=re.M)
    explanations = list(EXPLANATION.finditer(answer_text))
    answers = {}
    for i, match in enumerate(explanations):
        number = int(match[1])
        assert number not in answers, f'{path.name}: duplicate explanation {number}'
        end = explanations[i + 1].start() if i + 1 < len(explanations) else len(answer_text)
        answers[number] = (match[2], answer_text[match.end():end].strip())
    table_answers = {}
    for row in answer_text.splitlines():
        if not row.startswith('|'):
            continue
        cells = [x.strip().strip('*') for x in row.strip('|').split('|')]
        for a, b in zip(cells[::2], cells[1::2]):
            if a.isdigit() and b in 'ABCD' and len(b) == 1:
                table_answers[int(a)] = b
    shared = []
    for match in SHARED.finditer(question_text):
        rest = question_text[match.end():]
        stop = re.search(r'^\*\*(?:Dữ liệu cho )?Câu |^#{2,3} ', rest, re.M)
        end = match.end() + stop.start() if stop else len(question_text)
        shared.append((int(match[1]), int(match[2]), question_text[match.start():end].strip()))
    matches = list(QUESTION.finditer(question_text))
    questions = []
    for i, match in enumerate(matches):
        number = int(match[1])
        end = matches[i + 1].start() if i + 1 < len(matches) else len(question_text)
        block = question_text[match.end():end]
        choices = list(re.finditer(r'^\s*([ABCD])\. (.*)$', block, re.M))
        assert [m[1] for m in choices] == list('ABCD'), f'{path.name}: choices {number}'
        # Options in the existing banks occupy one line; content after D is the next shared block.
        options = [m[2].strip() for m in choices]
        section_headers = re.findall(r'^## (Phần [^\n]+)', question_text[:match.start()], re.M)
        section = 2 if section_headers and section_headers[-1].startswith('Phần II.') else 1
        answer, explanation = answers[number]
        assert explanation, f'{path.name}: empty explanation {number}'
        assert table_answers.get(number) == answer, f'{path.name}: answer mismatch {number}'
        questions.append(dict(id=f'{path.name[:2]}-{number}', number=number, section=section,
                              prompt=block[:choices[0].start()].strip(), options=options,
                              answer='ABCD'.index(answer), explanation=explanation,
                              context='\n\n'.join(s for lo, hi, s in shared if lo <= number <= hi)))
    assert [q['number'] for q in questions] == list(range(1, len(questions) + 1))
    assert len(questions) == len(answers) == len(table_answers)
    declared = re.search(r'\*\*Tổng số câu:\*\* (\d+)', text)
    assert declared and int(declared[1]) == len(questions)
    by_number = {q['number']: q for q in questions}
    def related_questions(question, seen):
        result = []
        for ref in re.findall(r'Câu (\d+)', question['prompt']):
            ref = int(ref)
            if ref not in by_number or ref in seen:
                continue
            seen.add(ref)
            other = by_number[ref]
            result.extend(related_questions(other, seen))
            result.append(dict(number=ref, prompt=other['prompt'], context=other['context']))
        return result
    for question in questions:
        question['related'] = related_questions(question, {question['number']})
    title = text.splitlines()[0].split(': ', 1)[1]
    return dict(id=path.name[:2], title=title, source=f'Cauhoi/{path.name}', questions=questions)


if __name__ == '__main__':
    banks = [parse_bank(p) for p in sorted((ROOT / 'Cauhoi').glob('*.md'))]
    assert banks, 'No question banks found'
    output = ROOT / 'src' / 'questions.json'
    output.write_text(json.dumps(banks, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Validated {len(banks)} chapters, {sum(len(b["questions"]) for b in banks)} questions; answer tables match explanations.')
