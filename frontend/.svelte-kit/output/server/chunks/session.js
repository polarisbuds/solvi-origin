import "./url.js";
import "@sveltejs/kit/internal/server";
import "./root.js";
let cached = null;
function getMe() {
  return cached;
}
export {
  getMe as g
};
