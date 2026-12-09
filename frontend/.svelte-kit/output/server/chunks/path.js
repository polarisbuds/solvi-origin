import { b as base } from "./server.js";
import { r as resolve_route } from "./routing.js";
import "./url.js";
import "@sveltejs/kit/internal/server";
import "./root.js";
function resolve(id, params) {
  if (!id.startsWith("/")) {
    throw new Error(
      `Cannot use \`resolve(...)\` with a non-absolute pathname or route ID (got "${id}"). \`resolve\` is only for internal pathnames and route IDs; external URLs should be used directly.`
    );
  }
  const resolved = resolve_route(
    id,
    /** @type {Record<string, string>} */
    params
  );
  return base + resolved;
}
function basePrefix() {
  const root = resolve("/");
  return root === "/" ? "" : root.slice(0, -1);
}
function withBase(path) {
  if (!path.startsWith("/")) path = `/${path}`;
  const base2 = basePrefix();
  if (!base2) return path;
  if (path === "/") return `${base2}/`;
  return `${base2}${path}`;
}
export {
  withBase as w
};
