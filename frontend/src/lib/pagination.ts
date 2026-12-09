export const PAGE_SIZE = 10;

export type PageToken = {
	key: string;
	label: string;
	page: number | null;
	ellipsis: boolean;
};

export function totalPagesFor(count: number, pageSize = PAGE_SIZE) {
	if (count <= 0) return 1;
	return Math.ceil(count / pageSize);
}

export function pageWindow(page: number, pages: number): PageToken[] {
	const current = Math.min(Math.max(1, page), pages);
	const numbers: (number | null)[] = [];
	if (pages <= 7) {
		for (let i = 1; i <= pages; i++) numbers.push(i);
	} else {
		const windowStart = Math.max(2, current - 1);
		const windowEnd = Math.min(pages - 1, current + 1);
		numbers.push(1);
		if (windowStart > 2) numbers.push(null);
		for (let i = windowStart; i <= windowEnd; i++) numbers.push(i);
		if (windowEnd < pages - 1) numbers.push(null);
		numbers.push(pages);
	}
	return numbers.map((n, i) => ({
		key: n == null ? `ellipsis-${i}` : String(n),
		label: n == null ? '…' : String(n),
		page: n,
		ellipsis: n == null
	}));
}

export function pagedSlice<T>(items: T[], page: number, pageSize = PAGE_SIZE) {
	const pages = totalPagesFor(items.length, pageSize);
	const p = Math.min(Math.max(1, page), pages);
	const start = (p - 1) * pageSize;
	return items.slice(start, start + pageSize);
}