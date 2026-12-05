import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  selectQuestions,
  grade,
  remainingSeconds,
  shuffle,
} from "../src/quiz.js";
const banks = JSON.parse(
  fs.readFileSync(new URL("../src/questions.json", import.meta.url)),
);
const questions = banks.flatMap((b) =>
  b.questions.map((q) => ({ ...q, chapterId: b.id })),
);
test("every imported question has four choices, one valid answer and a detailed explanation", () => {
  assert.ok(questions.length > 450);
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const q of questions) {
    assert.equal(q.options.length, 4);
    assert.ok(q.options.every(Boolean));
    assert.ok(q.answer >= 0 && q.answer < 4);
    assert.ok(q.prompt && q.explanation);
    assert.ok([1, 2].includes(q.section));
  }
});
test("shared exercise data is preserved on all questions in each range", () => {
  for (const number of [21, 22, 23, 24])
    assert.match(
      questions.find((q) => q.id === `01-${number}`).context,
      /deep learning models train fast/,
    );
  assert.match(
    questions.find((q) => q.id === "01-25").context,
    /web search engine/,
  );
  assert.doesNotMatch(
    questions.find((q) => q.id === "01-25").context,
    /deep learning models train fast/,
  );
  assert.match(questions.find((q) => q.id === "07-35").context, /RSV_d/);
});
test("chapter, section, saved or wrong filters and count combine correctly", () => {
  const filtered = selectQuestions(questions, {
    chapters: ["01"],
    section: "2",
    count: 10,
    random: false,
  });
  assert.equal(filtered.length, 10);
  assert.ok(filtered.every((q) => q.chapterId === "01" && q.section === 2));
  const ids = ["01-1", "02-3"];
  assert.equal(selectQuestions(questions, { ids, count: "all" }).length, 2);
  assert.equal(selectQuestions(questions, { ids: [], count: 20 }).length, 0);
});
test("grading separates wrong choices and unanswered questions, including option A", () => {
  const items = [
    { id: "a", answer: 0 },
    { id: "b", answer: 2 },
    { id: "c", answer: 3 },
  ];
  assert.deepEqual(grade(items, { a: 0, b: 1 }), {
    correct: 1,
    answered: 2,
    wrong: 1,
    skipped: 1,
    total: 3,
    percent: 33,
  });
});
test("shuffle does not mutate source or lose questions", () => {
  const source = [1, 2, 3, 4];
  const shuffled = shuffle(source, () => 0);
  assert.deepEqual(source, [1, 2, 3, 4]);
  assert.deepEqual([...shuffled].sort(), source);
  assert.notDeepEqual(shuffled, source);
});
test("exam deadline survives time passing and never becomes negative", () => {
  assert.equal(remainingSeconds(60000, 1000), 59);
  assert.equal(remainingSeconds(60000, 59999), 1);
  assert.equal(remainingSeconds(60000, 61000), 0);
});

test("references to earlier questions keep their original premises when shuffled", () => {
  const q = questions.find((q) => q.id === "07-15");
  assert.ok(q.related.some((ref) => ref.number === 14));
  assert.equal(
    q.related.find((ref) => ref.number === 14).prompt,
    questions.find((q) => q.id === "07-14").prompt,
  );
  assert.ok(q.related.every((ref) => ref.number !== q.number));
});
