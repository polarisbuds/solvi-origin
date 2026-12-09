import { withBase } from './path';

const cache = new Map<string, Promise<string | null>>();

export async function fetchUserIcon(uuid: string): Promise<string | null> {
	if (!uuid) return null;
	let pending = cache.get(uuid);
	if (!pending) {
		pending = (async () => {
			const res = await fetch(withBase(`/api/v1/user/icon/${uuid}`));
			if (!res.ok) throw new Error('icon fetch failed');
			const data = (await res.json()) as { icon?: string };
			return data.icon ?? null;
		})().catch(() => {
			cache.delete(uuid);
			return null;
		});
		cache.set(uuid, pending);
	}
	return pending;
}