import { appPathName } from './path';
import { api } from './api';

export type PageTransitionPayload = {
	name: string;
	questionUuid?: string;
};

export function pageTransitionForPath(pathname: string): PageTransitionPayload | null {
	const p = appPathName(pathname).replace(/\/$/, '') || '/';
	if (p === '/') return { name: 'Home' };
	if (p === '/questions/new') return { name: 'Question.New' };
	if (p === '/setting') return { name: 'Profile' };
	if (p === '/tags') return { name: 'Tag' };
	if (p === '/management/logs') return { name: 'Log' };
	const m = p.match(/^\/questions\/([^/]+)$/);
	if (m && m[1] !== 'new') return { name: 'Question', questionUuid: m[1] };
	return null;
}

export async function reportPageTransition(pathname: string) {
	const payload = pageTransitionForPath(pathname);
	if (!payload) return;
	try {
		await api('PUT', '/api/v1/session/page', payload);
	} catch {
		/* session reporting is best-effort */
	}
}