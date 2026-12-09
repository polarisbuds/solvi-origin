export type NoticeType = 'info' | 'success' | 'warning' | 'error';

export type NoticeItem = {
	id: number;
	message: string;
	type: NoticeType;
	icon: string;
	dismissible: boolean;
	widthClass: string;
	leaving: boolean;
};

const DEFAULT_WAIT_MSEC = 4000;
const timers = new Map<number, ReturnType<typeof setTimeout>>();

function normalizeNoticeType(type?: string): NoticeType {
	const t = String(type ?? 'info').toLowerCase();
	if (t === 'alert') return 'warning';
	if (t === 'info' || t === 'success' || t === 'warning' || t === 'error') return t;
	return 'info';
}

function defaultIconForType(type: NoticeType) {
	switch (type) {
		case 'success':
			return 'circle-check';
		case 'warning':
			return 'alert-triangle';
		case 'error':
			return 'circle-x';
		default:
			return 'info';
	}
}

function alertClassForType(type: NoticeType) {
	switch (type) {
		case 'success':
			return 'alert alert-success shadow-md';
		case 'warning':
			return 'alert alert-warning shadow-md';
		case 'error':
			return 'alert alert-error shadow-md';
		default:
			return 'alert alert-info shadow-md';
	}
}

function clearTimer(id: number) {
	const t = timers.get(id);
	if (t != null) {
		clearTimeout(t);
		timers.delete(id);
	}
}

class NoticeStore {
	items = $state<NoticeItem[]>([]);
	private seq = 0;

	show(opts: {
		message?: string;
		text?: string;
		type?: string;
		duration?: number | null;
		icon?: string;
		dismissible?: boolean;
		widthClass?: string;
	}) {
		const message = String(opts.message ?? opts.text ?? '').trim();
		if (!message) return null;
		const id = ++this.seq;
		const type = normalizeNoticeType(opts.type);
		const duration =
			opts.duration === undefined
				? DEFAULT_WAIT_MSEC
				: opts.duration === null
					? 0
					: Number(opts.duration);
		this.items.push({
			id,
			message,
			type,
			icon: opts.icon ? String(opts.icon) : defaultIconForType(type),
			dismissible: opts.dismissible !== false,
			widthClass: String(opts.widthClass ?? 'w-full max-w-md'),
			leaving: false
		});
		if (duration > 0) {
			clearTimer(id);
			timers.set(
				id,
				setTimeout(() => this.dismiss(id), duration)
			);
		}
		return id;
	}

	dismiss(id: number) {
		clearTimer(id);
		const item = this.items.find((n) => n.id === id);
		if (!item || item.leaving) return;
		item.leaving = true;
		setTimeout(() => {
			this.items = this.items.filter((n) => n.id !== id);
		}, 200);
	}

	alertClass(n: NoticeItem) {
		return alertClassForType(normalizeNoticeType(n.type));
	}
}

export const notice = new NoticeStore();