function modalOpenClass(open) {
  return open ? "modal-open" : "";
}
function activeOutlineClass(active) {
  return active ? "btn-active" : "btn-outline";
}
function selectionCountLabel(count) {
  return count ? `${count}件選択` : "すべて";
}
function joinDateTime(date, time) {
  return `${date} ${time}`;
}
function isTableView(viewMode) {
  return viewMode === "table";
}
function isCardView(viewMode) {
  return viewMode === "card";
}
function excerpt(text = "", max = 80) {
  const trimmed = (text || "").trim();
  if (trimmed.length <= max) return trimmed;
  return trimmed.slice(0, max) + "…";
}
export {
  activeOutlineClass as a,
  isCardView as b,
  excerpt as e,
  isTableView as i,
  joinDateTime as j,
  modalOpenClass as m,
  selectionCountLabel as s
};
