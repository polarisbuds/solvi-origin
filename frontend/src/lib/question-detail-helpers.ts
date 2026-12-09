import type { ChatTimelineEntry, QuestionDetail, TimelineItem, UserMe } from './types';

export type DeleteTarget = {
	kind: 'content' | 'answer' | 'memo' | 'refer';
	uuid: string;
};

export function buildChatTimeline(
	question: QuestionDetail,
	canViewAll: boolean
): ChatTimelineEntry[] {
	const items: ChatTimelineEntry[] = [];
	for (const c of question.contents || []) {
		items.push({ ...c, kind: 'content' });
	}
	for (const a of question.answers || []) {
		items.push({ ...a, kind: 'answer', refers: [] });
	}
	if (canViewAll) {
		for (const m of question.memos || []) {
			items.push({ ...m, kind: 'memo' });
		}
	}
	for (const r of question.refers || []) {
		items.push({
			uuid: r.uuid || r.url,
			kind: 'refer',
			name: r.name,
			url: r.url,
			userUuid: r.userUuid || '',
			createdAt: r.createdAt || '',
			content: '',
			userName: '引用情報',
			isSupporter: false,
			isAdmin: false
		});
	}
	return items.sort(
		(a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
	);
}

export function isSelfItem(item: TimelineItem, currentUser: UserMe) {
	return Boolean(
		item.userUuid && currentUser.uuid && item.userUuid === currentUser.uuid
	);
}

export function isShownItem(
	item: ChatTimelineEntry,
	opts: {
		hideChatRefers: boolean;
		hideChatMemos: boolean;
		isSelf: boolean;
		canViewAll: boolean;
	}
) {
	if (item.kind === 'refer' && opts.hideChatRefers) return false;
	if (item.kind === 'memo' && opts.hideChatMemos) return false;
	if (item.kind === 'refer') return true;
	return opts.isSelf || item.kind === 'answer' || opts.canViewAll;
}

export function canDeleteTimelineItem(
	item: ChatTimelineEntry,
	me: UserMe,
	isMyQuestion: boolean
) {
	const self = isSelfItem(item, me);
	if (me.isAdmin || self) return true;
	if (item.kind !== 'content' && item.kind !== 'answer' && item.kind !== 'memo' && item.kind !== 'refer') {
		return false;
	}
	return me.isSupporter && self;
}

export function deleteModalMessage(target: DeleteTarget | null) {
	if (!target) return '';
	switch (target.kind) {
		case 'memo':
			return 'このメモを削除しますか？';
		case 'refer':
			return 'この引用情報を削除しますか？';
		case 'answer':
			return 'この回答を削除しますか？';
		case 'content':
			return 'この内容を削除しますか？';
		default:
			return '';
	}
}

export function validateUrl(value: string) {
	if (!value?.trim()) return false;
	try {
		const url = new URL(value.trim());
		return url.protocol === 'http:' || url.protocol === 'https:';
	} catch {
		return false;
	}
}

export function showMemoFirstLine(memo = '') {
	const idx = memo.indexOf('\n');
	if (idx === -1) return memo;
	return memo.slice(0, idx);
}

export function memoHasMoreLines(memo = '') {
	return memo.indexOf('\n') !== -1;
}