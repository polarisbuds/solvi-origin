export const STATUS_OPTIONS = [
	{ value: 'pending', label: '未対応' },
	{ value: 'supporting', label: '対応中' },
	{ value: 'done', label: '対応済' },
	{ value: 'not_required', label: '対応不要' }
] as const;

export function statusLabel(s: string, detail = false) {
	const doneLabel = detail ? '完了' : '対応済';
	return (
		{
			pending: '未対応',
			supporting: '対応中',
			done: doneLabel,
			not_required: '対応不要'
		}[s] || s
	);
}

export function statusBadge(s: string) {
	return (
		{
			pending: 'badge-ghost',
			supporting: 'badge-warning',
			done: 'badge-success',
			not_required: 'badge-neutral'
		}[s] || 'badge-ghost'
	);
}

export function rowClass(supportStatus: string) {
	return supportStatus === 'not_required'
		? 'bg-base-300 hover:bg-base-300/80'
		: 'hover:bg-base-200/60';
}

export function cardClass(supportStatus: string) {
	return supportStatus === 'not_required' ? 'bg-base-300' : 'bg-base-100';
}

export function compareDate(order: string, a?: string, b?: string) {
	if (!a && !b) return 0;
	if (!a) return 1;
	if (!b) return -1;
	const aTime = Date.parse(a);
	const bTime = Date.parse(b);
	if (Number.isNaN(aTime) && Number.isNaN(bTime)) return 0;
	if (Number.isNaN(aTime)) return 1;
	if (Number.isNaN(bTime)) return -1;
	const diff = aTime - bTime;
	const dir = order === 'desc' ? -1 : 1;
	return diff * dir;
}

export function formatDue(iso?: string) {
	if (!iso) return '期限未設定';
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return '期限未設定';
	return date.toLocaleDateString('ja-JP', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit'
	});
}

export function toDateInputValue(iso?: string) {
	if (!iso) return '';
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return '';
	return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(date);
}