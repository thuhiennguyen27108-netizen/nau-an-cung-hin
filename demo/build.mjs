// Đóng gói bản demo: node demo/build.mjs  →  demo/dist/index.html (một file, mở trực tiếp được)
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = resolve(here, "../src");

const result = await build({
  entryPoints: [resolve(here, "main.tsx")],
  bundle: true, minify: true, write: false, format: "iife", target: "es2020",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  nodePaths: [process.env.NODE_MODULES || resolve(here, "../node_modules")],
  alias: {
    "next/link": resolve(here, "shims/next-link.tsx"),
    "next/navigation": resolve(here, "shims/next-navigation.ts"),
    "@": src,
  },
  logLevel: "warning",
});

const js = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const html = readFileSync(resolve(here, "template.html"), "utf8").replace("/*BUNDLE*/", () => js);
mkdirSync(resolve(here, "dist"), { recursive: true });
writeFileSync(resolve(here, "dist/index.html"), html);
console.log("dist/index.html", (html.length / 1024).toFixed(0), "KB");
