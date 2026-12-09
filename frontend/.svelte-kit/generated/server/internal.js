
import root from '../root.js';
import { set_building, set_prerendering } from '$app/env/internal';
import { set_assets } from '$app/paths/internal/server';
import { set_manifest, set_read_implementation } from '__sveltekit/server';
import { set_private_env, set_public_env } from '../../../node_modules/@sveltejs/kit/src/runtime/shared-server.js';
import error from '../shared/error-template.js';

export const options = {
	app_template_contains_nonce: false,
	async: false,
	csp: {"mode":"auto","directives":{"upgrade-insecure-requests":false,"block-all-mixed-content":false},"reportOnly":{"upgrade-insecure-requests":false,"block-all-mixed-content":false}},
	csrf_check_origin: true,
	csrf_trusted_origins: [],
	embedded: false,
	env_public_prefix: 'PUBLIC_',
	env_private_prefix: '',
	hash_routing: false,
	hooks: null, // added lazily, via `get_hooks`
	preload_strategy: "modulepreload",
	root,
	service_worker: false,
	service_worker_options: undefined,
	server_error_boundaries: false,
	templates: {
		app: ({ head, body, assets, nonce, env }) => "<!doctype html>\r\n<html lang=\"ja\" data-theme=\"solvi\">\r\n\r\n<head>\r\n\t<meta charset=\"utf-8\" />\r\n\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no\" />\r\n\t<script>\r\n\t\tdocument.documentElement.setAttribute(\r\n\t\t\t'data-theme',\r\n\t\t\tlocalStorage.getItem('solvi-theme') || 'solvi'\r\n\t\t);\r\n\t</script>\r\n\t" + head + "\r\n\t<style>\r\n\t\t[x-cloak] {\r\n\t\t\tdisplay: none !important;\r\n\t\t}\r\n\r\n\t\thtml,\r\n\t\tbody {\r\n\t\t\toverflow-x: hidden;\r\n\t\t}\r\n\r\n\t\t:root:has(:is(.modal-open, .modal:target, .modal-toggle:checked+.modal, .modal[open])) {\r\n\t\t\tscrollbar-gutter: auto !important;\r\n\t\t}\r\n\t</style>\r\n</head>\r\n\r\n<body data-sveltekit-preload-data=\"hover\" class=\"bg-base-200 font-sans antialiased\">\r\n\t<div style=\"display: contents\">" + body + "</div>\r\n</body>\r\n\r\n</html>",
		error
	},
	version_hash: "bcs2c8"
};

export async function get_hooks() {
	let handle;
	let handleFetch;
	let handleError;
	let handleValidationError;
	let init;
	

	let reroute;
	let transport;
	

	return {
		handle,
		handleFetch,
		handleError,
		handleValidationError,
		init,
		reroute,
		transport
	};
}

export { set_assets, set_building, set_manifest, set_prerendering, set_private_env, set_public_env, set_read_implementation };
