import type { NavItem, UserMe } from './types';

function homeLabel(me: UserMe): string {
	return me.isSupporter || me.isAdmin ? '質問一覧' : '自分の質問';
}

export function buildNavigation(pathname: string, me: UserMe): NavItem[] {
	const nav: NavItem[] = [
		{
			href: '/',
			label: homeLabel(me),
			icon: 'message-circle-question',
			active: pathname === '/' || pathname === ''
		},
		{
			href: '/faq',
			label: 'FAQ',
			icon: 'book-open',
			active: pathname.startsWith('/faq')
		},
		{
			href: '/setting',
			label: 'プロフィール',
			icon: 'user',
			active: pathname.startsWith('/setting')
		}
	];
	if (me.isSupporter) {
		nav.push({
			href: '/tags',
			label: 'タグ',
			icon: 'tags',
			active: pathname.startsWith('/tags')
		});
	}
	if (me.isAdmin) {
		nav.push({
			href: '/management/users',
			label: 'ユーザ管理',
			icon: 'users',
			active: pathname.startsWith('/management/users')
		});
		nav.push({
			href: '/management/logs',
			label: 'ログ',
			icon: 'download',
			active: pathname.startsWith('/management/logs')
		});
	}
	return nav;
}