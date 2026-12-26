// «مراجعة اليوم» — home-screen entry to the spaced review of missed questions.
import { dueQuestions } from "../../shared/review-schedule.js";
import { buildPracticeQuiz } from "../result/practice-quiz.js";

/** @returns {HTMLElement|null} null when nothing is due. */
export function createReviewCard() {
  const quiz = buildPracticeQuiz({ examId: "daily-review", title: "مراجعة اليوم", questions: dueQuestions() });
  if (!quiz) return null;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "review-card";
  button.textContent = `🔁 مراجعة اليوم · عدد الأسئلة المستحقة: ${quiz.questions.length}`;
  button.addEventListener("click", () => {
    sessionStorage.setItem("active_user_quiz", JSON.stringify(quiz));
    localStorage.removeItem(`quiz_state_${quiz.id}`);
    window.location.href = `/quiz/${encodeURIComponent(quiz.id)}?type=user`;
  });
  return button;
}
