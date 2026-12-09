const SIDEBAR_KEY = 'ui.sidebar_open';
const META_KEY = 'ui.metapanel_open';

function readBool(key: string, fallback: boolean): boolean {
	if (typeof localStorage === 'undefined') return fallback;
	const v = localStorage.getItem(key);
	if (v === 'false') return false;
	if (v === 'true') return true;
	return fallback;
}

function isMobileViewport(): boolean {
	if (typeof window === 'undefined') return false;
	return window.matchMedia('(max-width: 767px)').matches;
}

class UiStore {
	sidebarOpen = $state(readBool(SIDEBAR_KEY, true));
	metaPanelOpen = $state(readBool(META_KEY, true));
	mobileDrawerOpen = $state(false);

	toggleSidebar() {
		if (isMobileViewport()) {
			this.mobileDrawerOpen = !this.mobileDrawerOpen;
			return;
		}
		this.sidebarOpen = !this.sidebarOpen;
		localStorage.setItem(SIDEBAR_KEY, String(this.sidebarOpen));
	}

	closeMobileDrawer() {
		this.mobileDrawerOpen = false;
	}

	toggleMetaPanel() {
		this.metaPanelOpen = !this.metaPanelOpen;
		localStorage.setItem(META_KEY, String(this.metaPanelOpen));
	}
}

export const ui = new UiStore();