
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/faq" | "/management" | "/management/logs" | "/management/users" | "/questions" | "/questions/new" | "/questions/[uuid]" | "/setting" | "/tags";
		RouteParams(): {
			"/questions/[uuid]": { uuid: string }
		};
		LayoutParams(): {
			"/": { uuid?: string | undefined };
			"/faq": Record<string, never>;
			"/management": Record<string, never>;
			"/management/logs": Record<string, never>;
			"/management/users": Record<string, never>;
			"/questions": { uuid?: string | undefined };
			"/questions/new": Record<string, never>;
			"/questions/[uuid]": { uuid: string };
			"/setting": Record<string, never>;
			"/tags": Record<string, never>
		};
		Pathname(): "/" | "/faq" | "/management/logs" | "/management/users" | "/questions/new" | `/questions/${string}` & {} | "/setting" | "/tags";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): string & {};
	}
}