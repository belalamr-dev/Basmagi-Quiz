// Spaced review of missed questions (Leitner boxes), stored only on this device.
// A wrong answer (re)schedules the question for tomorrow; a correct answer on a due
// question moves it to the next box; after the last box it is retired.
export const REVIEW_KEY = "quiz_review_v1";
export const INTERVAL_DAYS = [1, 3, 7, 14, 30];
export const SESSION_SIZE = 5;
const MAX_CARDS = 100;
const MAX_CARD_CHARS = 20000; // skip questions with huge inline media

/** Local calendar day as YYYY-MM-DD, `add` days after `now`. */
function day(now, add = 0) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add);
  const two = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

const keyOf = (q) => JSON.stringify([q.q || q.question || "", q.options || null]);

function load(storage) {
  try {
    const list = JSON.parse(storage?.getItem(REVIEW_KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** @param answered [{ question, correct }] from one submitted attempt. Never throws. */
export function updateReview(answered, { storage = globalThis.localStorage, now = new Date() } = {}) {
  try {
    const cards = new Map(load(storage).map((c) => [c.key, c]));
    for (const { question, correct } of answered || []) {
      const key = keyOf(question);
      const card = cards.get(key);
      if (!correct) {
        if (JSON.stringify(question).length > MAX_CARD_CHARS) continue;
        cards.delete(key); // newest last, so the cap drops the oldest
        cards.set(key, { key, question, box: 0, due: day(now, INTERVAL_DAYS[0]) });
      } else if (card && card.due <= day(now)) {
        card.box += 1;
        if (card.box >= INTERVAL_DAYS.length) cards.delete(key);
        else card.due = day(now, INTERVAL_DAYS[card.box]);
      }
    }
    storage.setItem(REVIEW_KEY, JSON.stringify([...cards.values()].slice(-MAX_CARDS)));
  } catch {
    // storage full or blocked
  }
}

/** The questions to review today, most overdue first. */
export function dueQuestions({ storage = globalThis.localStorage, now = new Date(), limit = SESSION_SIZE } = {}) {
  const today = day(now);
  return load(storage)
    .filter((c) => c.due <= today)
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, limit)
    .map((c) => c.question);
}
