/** @returns {string} */
export function solviBase() {
    const raw = globalThis.__SOLVI_BASE__;
    if (typeof raw !== "string") {
        return "";
    }
    const trimmed = raw.trim();
    if (trimmed === "" || trimmed === "/") {
        return "";
    }
    return trimmed.replace(/\/+$/, "");
}

/**
 * @param {string} path アプリ内絶対パス（/ で始まる）
 * @returns {string}
 */
export function publicPath(path) {
    const base = solviBase();
    if (!path || path === "/") {
        return base ? `${base}/` : "/";
    }
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${base}${normalized}`;
}