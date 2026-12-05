export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function selectQuestions(
  questions,
  { chapters = [], section = "all", count = 20, random = true, ids = null },
) {
  const pool = questions.filter(
    (q) =>
      (!chapters.length || chapters.includes(q.chapterId)) &&
      (section === "all" || q.section === Number(section)) &&
      (!ids || ids.includes(q.id)),
  );
  return (random ? shuffle(pool) : pool).slice(
    0,
    count === "all" ? pool.length : Number(count),
  );
}
export function grade(items, answers) {
  const correct = items.filter((q) => answers[q.id] === q.answer).length;
  const answered = items.filter((q) => Number.isInteger(answers[q.id])).length;
  return {
    correct,
    answered,
    wrong: answered - correct,
    skipped: items.length - answered,
    total: items.length,
    percent: items.length ? Math.round((correct / items.length) * 100) : 0,
  };
}
export function remainingSeconds(deadline, now = Date.now()) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}
