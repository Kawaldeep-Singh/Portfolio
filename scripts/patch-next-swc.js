// Windows Smart App Control blocks Next's unsigned native SWC binary.
// Next 14.2 ships a WASM fallback but never tries it on win32/x64, so this
// makes it do so when (and only when) the native binary fails to load.
// Runs on postinstall. Remove it once Next handles this itself.
const fs = require("fs");
const path = require("path");

if (process.platform !== "win32") process.exit(0);

const file = path.join(__dirname, "..", "node_modules", "next", "dist", "build", "swc", "index.js");
const marker = "/* wasm-fallback-patch */";
const pattern = /(attempts = attempts\.concat\(a\);\s*\}\s*)(logLoadFailure\(attempts, true\);)/;

const source = fs.readFileSync(file, "utf8");
if (source.includes(marker)) process.exit(0);

if (!pattern.test(source)) {
  console.warn("[patch-next-swc] Next's SWC loader has changed; patch not applied.");
  process.exit(0);
}

fs.writeFileSync(
  file,
  source.replace(
    pattern,
    `$1${marker}
        if (!disableWasmFallback) {
            const wasmFallback = await tryLoadWasmWithFallback(attempts);
            if (wasmFallback) return resolve(wasmFallback);
        }
        $2`
  )
);
console.log("[patch-next-swc] Enabled the WASM fallback for SWC.");