import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import JavaScriptObfuscator from "javascript-obfuscator";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const frontendDir = join(scriptDir, "..");

const ENTRIES = [
    "path.js",
    "store.js",
    "notice.js",
    "sse.js",
    "login/login.js",
    "setting/setting.js",
    "questions/home.js",
    "questions/detail.js",
    "questions/new.js",
    "questions/faq.js",
    "questions/tags.js",
    "management/users.js",
    "management/logs.js",
];

const VALID_MODES = new Set(["copy", "minify", "obfuscate"]);

const OBFUSCATOR_OPTIONS = {
    compact: true,
    renameProperties: false,
    transformObjectKeys: false,
    stringArray: false,
    selfDefending: false,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    reservedNames: ["Alpine", "lucide"],
};

async function copyRecursive(src, dest) {
    await mkdir(dest, { recursive: true });
    const entries = await readdir(src, { withFileTypes: true });
    for (const entry of entries) {
        const from = join(src, entry.name);
        const to = join(dest, entry.name);
        if (entry.isDirectory()) {
            await copyRecursive(from, to);
            continue;
        }
        if (!entry.isFile()) {
            continue;
        }
        const data = await readFile(from);
        await mkdir(dirname(to), { recursive: true });
        await writeFile(to, data);
    }
}

function entryOutDir(outDir, relEntry) {
    const relDir = dirname(relEntry);
    if (relDir === ".") {
        return outDir;
    }
    return join(outDir, relDir);
}

async function bundleEntry(inDir, outDir, relEntry, minify) {
    const entryPath = join(inDir, relEntry);
    try {
        await stat(entryPath);
    } catch {
        throw new Error(`エントリが見つかりません: ${relEntry}`);
    }

    const outSubdir = entryOutDir(outDir, relEntry);
    await mkdir(outSubdir, { recursive: true });

    const result = await Bun.build({
        entrypoints: [entryPath],
        outdir: outSubdir,
        minify,
        splitting: false,
        target: "browser",
        format: "esm",
    });

    if (!result.success) {
        const logs = result.logs.map((l) => l.message).join("\n");
        throw new Error(`バンドルに失敗しました (${relEntry}): ${logs}`);
    }

    const expected = join(outDir, relEntry);
    try {
        await stat(expected);
    } catch {
        throw new Error(`出力パスが一致しません: 期待 ${relEntry}`);
    }
}

async function obfuscateFile(filePath) {
    const code = await readFile(filePath, "utf8");
    const result = JavaScriptObfuscator.obfuscate(code, OBFUSCATOR_OPTIONS);
    await writeFile(filePath, result.getObfuscatedCode(), "utf8");
}

async function main() {
    const mode = process.env.JS_BUILD_MODE ?? "";
    if (!VALID_MODES.has(mode)) {
        console.error(
            `JS_BUILD_MODE は copy / minify / obfuscate のいずれかを指定してください (現在: ${mode || "未設定"})`,
        );
        process.exit(1);
    }

    const inDir = resolve(
        process.env.JS_IN_DIR ?? join(frontendDir, "..", "static", "js"),
    );
    const outDirRaw = process.env.JS_OUT_DIR;
    if (!outDirRaw) {
        console.error("JS_OUT_DIR を指定してください");
        process.exit(1);
    }
    const outDir = resolve(outDirRaw);

    await rm(outDir, { recursive: true, force: true });
    await mkdir(outDir, { recursive: true });

    if (mode === "copy") {
        await copyRecursive(inDir, outDir);
        console.log(`JS copy: ${inDir} -> ${outDir}`);
        return;
    }

    const minify = true;
    for (const relEntry of ENTRIES) {
        await bundleEntry(inDir, outDir, relEntry, minify);
        if (mode === "obfuscate") {
            await obfuscateFile(join(outDir, relEntry));
        }
    }

    console.log(`JS ${mode}: ${ENTRIES.length} entries -> ${outDir}`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
