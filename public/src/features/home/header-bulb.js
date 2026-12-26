// public/src/features/home/header-bulb.js
// Exam-season bulb in the home header: countdown, tap bursts and study tips.
import { mountBulb } from "./bulb3d.js";

const FINALS = new Date(2026, 11, 30); // 30/12/2026
const TIP_MS = 8000;
const TIPS = [
  "ذاكر ٢٥ دقيقة وخد ٥ راحة.",
  "اختبر نفسك قبل ما تراجع الملخص.",
  "ابدأ بأصعب جزء وأنت فايق.",
  "النوم قبل الامتحان جزء من المذاكرة.",
  "اشرح الفكرة بصوت عالي كأنك بتدرّسها.",
  "راجع غلطاتك، دي أسرع حاجة بتعلّي الدرجة.",
  "ابعد الموبايل عنك وأنت بتذاكر.",
  "اشرب مية وخد نفس، أنت قدّها.",
];

const host = document.getElementById("headerBulb");
const subtitle = document.querySelector(".header-subtitle");
const countdown = document.getElementById("finalsCountdown");

const daysLeft = Math.round((FINALS - new Date().setHours(0, 0, 0, 0)) / 864e5);
const inSeason = daysLeft > -21; // hide the line three weeks after finals start
if (countdown && inSeason) {
  const count = daysLeft === 1 ? "يوم واحد" : daysLeft === 2 ? "يومين" : `${daysLeft} ${daysLeft <= 10 ? "أيام" : "يوم"}`;
  countdown.textContent = daysLeft > 0 ? `فاضل ${count} على الفاينال` : daysLeft === 0 ? "الفاينال النهارده، بالتوفيق!" : "الفاينال بدأ، بالتوفيق!";
  countdown.hidden = false;
}

const original = subtitle?.textContent;
let timer, last = -1;
function showTip() {
  if (!subtitle) return;
  let i = Math.floor(Math.random() * (TIPS.length - 1));
  if (i >= last && last >= 0) i += 1; // never the same tip twice in a row
  last = i;
  subtitle.textContent = TIPS[i];
  clearTimeout(timer);
  timer = setTimeout(() => { subtitle.textContent = original; }, TIP_MS);
}

async function start() {
  const root = document.documentElement;
  let bulb;
  const tap = () => { bulb.burst(); showTip(); };
  try {
    bulb = await mountBulb(host, { onTap: tap });
  } catch (error) {
    console.warn("Header bulb unavailable, keeping the icon:", error);
    return;
  }
  host.querySelector("img")?.remove();
  host.setAttribute("role", "button");
  host.tabIndex = 0;
  host.setAttribute("aria-label", "نصيحة للمذاكرة");
  host.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    tap();
  });
  const sync = () => bulb.set({
    light: root.dataset.theme === "light",
    speed: root.dataset.motion === "reduced" ? 0 : 1,
    boost: inSeason ? Math.max(0, 1 - Math.max(daysLeft, 0) / 30) : 0,
  });
  sync();
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
}

if (host) {
  const idle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 3000 }) : setTimeout(start, 300));
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
}
