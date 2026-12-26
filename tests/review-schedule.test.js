import test from "node:test";
import assert from "node:assert/strict";
import { updateReview, dueQuestions, INTERVAL_DAYS } from "../public/src/shared/review-schedule.js";

const memory = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const q = { q: "2+2?", options: ["3", "4"], correct: 1 };
const at = (n) => new Date(2026, 0, 1 + n, 12);

test("a missed question is due the next day, not the same day", () => {
  const storage = memory();
  updateReview([{ question: q, correct: false }], { storage, now: at(0) });
  assert.equal(dueQuestions({ storage, now: at(0) }).length, 0);
  assert.deepEqual(dueQuestions({ storage, now: at(1) }), [q]);
});

test("correct answers move through the intervals and then retire the card", () => {
  const storage = memory();
  updateReview([{ question: q, correct: false }], { storage, now: at(0) });
  let now = 0;
  for (const days of INTERVAL_DAYS) {
    now += days;
    assert.equal(dueQuestions({ storage, now: at(now - 1) }).length, 0);
    assert.equal(dueQuestions({ storage, now: at(now) }).length, 1);
    updateReview([{ question: q, correct: true }], { storage, now: at(now) });
  }
  assert.equal(dueQuestions({ storage, now: at(now + 400) }).length, 0);
});
