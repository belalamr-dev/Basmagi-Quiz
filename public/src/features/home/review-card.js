// «مراجعة اليوم» — home-screen entry to the spaced review of missed questions.
import { dueQuestions } from "../../shared/review-schedule.js";
import { buildPracticeQuiz } from "../result/practice-quiz.js";

let closePopover = null;

function openPopover(anchor, count, start) {
  closePopover?.();
  const pop = document.createElement("div");
  pop.className = "review-pop";
  pop.id = "reviewPopover";
  pop.dir = "rtl";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "مراجعة اليوم");
  pop.innerHTML = `
    <strong>🔁 مراجعة اليوم</strong>
    <p>أسئلة أخطأت فيها من قبل وحان وقت مراجعتها.</p>
    <ul>
      <li>عدد أسئلة هذه الجلسة: <b>${count}</b></li>
      <li>الإجابة الصحيحة تؤجل السؤال 3 ثم 7 ثم 14 ثم 30 يومًا، ثم يخرج من المراجعة.</li>
      <li>الإجابة الخاطئة تعيده غدًا.</li>
      <li>السجل محفوظ على هذا الجهاز فقط.</li>
    </ul>
    <button type="button" class="review-pop__start">ابدأ المراجعة</button>`;
  pop.querySelector("button").addEventListener("click", start);
  document.body.appendChild(pop);

  const box = anchor.getBoundingClientRect();
  const left = Math.min(Math.max(8, box.left), window.innerWidth - pop.offsetWidth - 8);
  const below = box.bottom + 8;
  pop.style.left = `${left}px`;
  pop.style.top = `${below + pop.offsetHeight > window.innerHeight - 8 ? Math.max(8, box.top - pop.offsetHeight - 8) : below}px`;
  anchor.setAttribute("aria-expanded", "true");

  const onOutside = (e) => !pop.contains(e.target) && !anchor.contains(e.target) && close();
  const onKey = (e) => e.key === "Escape" && close();
  function close() {
    pop.remove();
    anchor.setAttribute("aria-expanded", "false");
    document.removeEventListener("click", onOutside, true);
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("scroll", close);
    window.removeEventListener("resize", close);
    closePopover = null;
  }
  document.addEventListener("click", onOutside, true);
  document.addEventListener("keydown", onKey);
  window.addEventListener("scroll", close, { passive: true });
  window.addEventListener("resize", close);
  closePopover = close;
}

/** @returns {HTMLElement|null} null when nothing is due. */
export function createReviewCard() {
  closePopover?.(); // the home view is re-rendering
  const quiz = buildPracticeQuiz({ examId: "daily-review", title: "مراجعة اليوم", questions: dueQuestions() });
  if (!quiz) return null;
  const count = quiz.questions.length;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "review-chip";
  button.dir = "rtl";
  button.textContent = `🔁 مراجعة (${count}) ⓘ`;
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-expanded", "false");
  const start = () => {
    sessionStorage.setItem("active_user_quiz", JSON.stringify(quiz));
    localStorage.removeItem(`quiz_state_${quiz.id}`);
    window.location.href = `/quiz/${encodeURIComponent(quiz.id)}?type=user`;
  };
  button.addEventListener("click", () => openPopover(button, count, start));
  button.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && openPopover(button, count, start));
  return button;
}
