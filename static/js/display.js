export function modalOpenClass(open) {
    return open ? { "modal-open": true } : {};
}

export function activeOutlineClass(active) {
    return active ? "btn-active" : "btn-outline";
}

export function selectionCountLabel(count) {
    return count ? `${count}件選択` : "すべて";
}

export function joinDateTime(date, time) {
    return `${date} ${time}`;
}

export function isTableView(viewMode) {
    return viewMode === "table";
}

export function isCardView(viewMode) {
    return viewMode === "card";
}
