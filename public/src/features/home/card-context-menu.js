// Right-click on a published card opens the same list as its ⋮ button.
// Local («محتواي») cards handle contextmenu themselves and stop propagation / prevent default.
document.addEventListener("contextmenu", (e) => {
  if (e.defaultPrevented || e.target.closest("a, input, textarea, .item-dropdown-menu")) return;
  const button = e.target.closest(".item-card, .hx")?.querySelector(".exam-more-btn, .hx-more");
  if (!button) return;
  e.preventDefault();
  button.click();
});
