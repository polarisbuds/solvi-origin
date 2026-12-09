import { withBase } from './path';
import type { UserMe } from './types';

let cached: UserMe | null = null;
let redirecting = false;

export function getMe(): UserMe | null {
	return cached;
}

export function setMe(me: UserMe | null) {
	cached = me;
}

export function canViewAll(me: UserMe): boolean {
	return me.isSupporter || me.isAdmin;
}

export function redirectToLogin() {
	if (redirecting) return;
	redirecting = true;
	window.location.href = withBase('/login');
}

export async function ensureSession(): Promise<UserMe | null> {
	const res = await fetch(withBase('/api/v1/me'));
	if (res.status === 401 || res.status === 403) {
		redirectToLogin();
		return null;
	}
	if (!res.ok) {
		throw new Error('session check failed');
	}
	const me = (await res.json()) as UserMe;
	cached = me;
	return me;
}