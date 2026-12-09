export function modalOpenClass(open: boolean) {
	return open ? 'modal-open' : '';
}

export function activeOutlineClass(active: boolean) {
	return active ? 'btn-active' : 'btn-outline';
}

export function selectionCountLabel(count: number) {
	return count ? `${count}件選択` : 'すべて';
}

export function joinDateTime(date: string, time: string) {
	return `${date} ${time}`;
}

export function isTableView(viewMode: string) {
	return viewMode === 'table';
}

export function isCardView(viewMode: string) {
	return viewMode === 'card';
}

export function excerpt(text = '', max = 80) {
	const trimmed = (text || '').trim();
	if (trimmed.length <= max) return trimmed;
	return trimmed.slice(0, max) + '…';
}