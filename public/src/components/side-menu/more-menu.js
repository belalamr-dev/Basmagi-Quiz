// Sidebar «المزيد»: one pinned row holding the docs, settings and install links.
// Desktop: floating panel (hover or click). Phones: expands in place inside the bottom sheet.
const trigger = document.getElementById("sideMenuMoreTrigger");
const panel = document.getElementById("sideMenuMore");

if (trigger && panel) {
  const docsRow = panel.querySelector(".more-docs-row");
  const docsToggle = panel.querySelector(".more-docs-toggle");
  const docsList = panel.querySelector(".more-docs-list");
  const hoverable = () => window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 769px)").matches;
  const floating = () => window.matchMedia("(min-width: 769px)").matches;
  // Phones: a bottom sheet with a header and backdrop, like the notification centre.
  const backdrop = document.createElement("div");
  backdrop.className = "more-backdrop";
  backdrop.hidden = true;
  const head = document.createElement("header");
  head.className = "more-head";
  head.innerHTML = `<span></span><button type="button" aria-label="إغلاق">×</button>`;
  panel.prepend(head);
  const headTitle = head.querySelector("span");
  head.querySelector("button").addEventListener("click", (e) => {
    e.stopPropagation();
    close();
  });
  let pinned = false;
  let timer = 0;

  // Current page.
  const here = window.location.pathname.replace(/\.html$/, "");
  panel.querySelectorAll("a[href]").forEach((link) => {
    if (new URL(link.getAttribute("href"), window.location.origin).pathname !== here) return;
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  });

  function place() {
    if (!floating()) return;
    const rail = (document.getElementById("sidebar") || trigger).getBoundingClientRect();
    const box = trigger.getBoundingClientRect();
    panel.style.right = `${window.innerWidth - rail.left + 6}px`; // RTL: the rail is on the right
    panel.style.bottom = `${Math.max(8, window.innerHeight - box.bottom)}px`;
  }

  // Desktop: a flyout beside the panel. Phones: the sheet shows the page list.
  function setDocs(open) {
    docsList.hidden = !open;
    docsToggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-sub-open", open);
    headTitle.textContent = open ? "الأدلة والمساعدة" : "المزيد";
    if (!open || !floating()) return;
    const box = panel.getBoundingClientRect();
    const list = docsList.getBoundingClientRect();
    const left = box.left - list.width + 1; // RTL: opens to the left, overlapping the border
    docsList.style.left = `${Math.max(8, left)}px`;
    const top = docsRow.getBoundingClientRect().top - 6;
    docsList.style.top = `${Math.max(8, Math.min(top, window.innerHeight - list.height - 8))}px`;
  }

  function open() {
    clearTimeout(timer);
    if (!panel.hidden) return;
    // The panel leaves the sidebar so neither its overflow nor its transform can clip it.
    document.body.append(backdrop, panel);
    backdrop.hidden = floating();
    headTitle.textContent = "المزيد";
    panel.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    place();
  }

  function close() {
    clearTimeout(timer);
    pinned = false;
    panel.hidden = true;
    backdrop.hidden = true;
    setDocs(false);
    trigger.setAttribute("aria-expanded", "false");
  }

  const closeSoon = () => {
    if (!hoverable() || pinned) return;
    clearTimeout(timer);
    timer = setTimeout(close, 250);
  };

  trigger.addEventListener("click", () => {
    if (!panel.hidden && pinned) return close();
    open();
    pinned = true; // a hover-opened panel stays open once clicked
  });
  trigger.addEventListener("pointerenter", () => hoverable() && open());
  trigger.addEventListener("pointerleave", closeSoon);
  panel.addEventListener("pointerenter", () => clearTimeout(timer));
  panel.addEventListener("pointerleave", closeSoon);
  docsRow.addEventListener("pointerenter", () => hoverable() && setDocs(true));
  docsToggle.addEventListener("click", () => setDocs(docsList.hidden));
  // Moving to another row closes the submenu, like a native menu.
  panel.querySelectorAll(":scope > .menu-item").forEach((row) => {
    row.addEventListener("pointerenter", () => hoverable() && setDocs(false));
  });
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !trigger.contains(e.target)) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      close();
      trigger.focus();
    }
  });
  backdrop.addEventListener("click", close);
  // Follow a link or action: the sheet has done its job.
  panel.addEventListener("click", (e) => e.target.closest("a, [data-action]") && close());
  window.addEventListener("resize", close);
}
