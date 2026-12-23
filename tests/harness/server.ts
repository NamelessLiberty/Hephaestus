import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const ROOT = path.resolve(import.meta.dir, "../..")
const HARNESS = import.meta.dir
const DIST = path.join(HARNESS, "dist")
const PORT = 4179

fs.mkdirSync(DIST, { recursive: true })

async function buildCss() {
  const bunStore = path.resolve(ROOT, "../node_modules/.bun")
  const entries = fs.readdirSync(bunStore)
  const postcssDir = entries.find((e) => e.startsWith("postcss@"))
  const twDir = entries.find((e) => e.startsWith("@tailwindcss+postcss@"))
  if (!postcssDir || !twDir) {
    throw new Error("Could not locate postcss or @tailwindcss/postcss in workspace node_modules/.bun")
  }
  const tailwindPkgDir = entries.find((e) => e.startsWith("tailwindcss@"))
  if (!tailwindPkgDir) {
    throw new Error("Could not locate tailwindcss in workspace node_modules/.bun")
  }
  const twCssPath = path.join(bunStore, tailwindPkgDir, "node_modules/tailwindcss/index.css").replace(/\\/g, "/")
  const postcssMod = await import(pathToFileURL(path.join(bunStore, postcssDir, "node_modules/postcss/lib/postcss.mjs")).href)
  const twMod = await import(pathToFileURL(path.join(bunStore, twDir, "node_modules/@tailwindcss/postcss/dist/index.mjs")).href)
  const postcss = postcssMod.default
  const tailwindPostcss = twMod.default
  const inputPath = path.join(HARNESS, "styles.css")
  const css = fs.readFileSync(inputPath, "utf8").replace('@import "tailwindcss";', `@import "${twCssPath}";`)
  const result = await postcss([tailwindPostcss({ base: ROOT })]).process(css, {
    from: inputPath,
    to: path.join(DIST, "styles.css"),
  })
  fs.writeFileSync(path.join(DIST, "styles.css"), result.css, "utf8")
}

async function buildJs() {
  const result = await Bun.build({
    entrypoints: [path.join(HARNESS, "app.tsx")],
    outdir: DIST,
    splitting: true,
    chunkNaming: "chunks/[name]-[hash].js",
    naming: "app.js",
    target: "browser",
    format: "esm",
    minify: false,
    define: {
      "process.env.NODE_ENV": '"development"',
    },
    plugins: [
      {
        name: "stub-next-link",
        setup(build) {
          build.onResolve({ filter: /^next\/link$/ }, () => ({
            path: "next-link-stub",
            namespace: "stub",
          }))
          build.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
            loader: "tsx",
            contents: `import * as React from "react"; export default function Link({ href, children, ...props }: any) { return <a href={typeof href === "string" ? href : "#"} {...props}>{children}</a>; }`,
          }))
        },
      },
      {
        name: "stub-next-image",
        setup(build) {
          build.onResolve({ filter: /^next\/image$/ }, () => ({
            path: "next-image-stub",
            namespace: "stub-img",
          }))
          build.onLoad({ filter: /.*/, namespace: "stub-img" }, () => ({
            loader: "tsx",
            contents: `import * as React from "react"; export default function Image({ src, alt = "", ...props }: any) { return <img src={src} alt={alt} {...props} />; }`,
          }))
        },
      },
    ],
  })
  if (!result.success) {
    console.error("JS bundle failed:", result.logs)
    process.exit(1)
  }
}

await buildCss()
await buildJs()

const HTML = `<!doctype html>
<html lang="en" dir="ltr" data-theme="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hephaestus Test Harness</title>
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body class="bg-(--background) text-(--foreground) antialiased">
    <div id="root"></div>
    <script>
      window.process = window.process || { env: { NODE_ENV: "development" } };
      (function () {
        var p = new URLSearchParams(location.search);
        var t = p.get("theme");
        if (t) document.documentElement.dataset.theme = t;
        var l = p.get("locale");
        if (l) {
          var cleaned = l.trim().replace(/_/g, "-");
          var lower = cleaned.toLowerCase();
          var exactMap = {
            "en-us": "en-US",
            "en-gb": "en-GB",
            "en-au": "en-AU",
            "ar-eg": "ar-EG",
            "ar-lb": "apc",
            "ar-sy": "apc",
            "ar-jo": "apc",
            "ar-ps": "apc",
            "zh-cn": "zh-CN",
            "zh-tw": "zh-TW",
            "zh-hk": "zh-HK",
            "zh-sg": "zh-CN",
            "zh-hans": "zh-CN",
            "zh-hant": "zh-TW",
            "zh-yue": "yue",
            "yue-hant": "yue",
            "yue-hk": "yue",
            "zh-wuu": "wuu",
            "no": "nb"
          };
          var resolved = exactMap[lower] || cleaned;
          document.documentElement.lang = resolved;
          var base = resolved.toLowerCase().split("-")[0];
          if (["ar","apc","he","fa","ur","yi","ps","sd","ug","ckb","dv"].indexOf(base) !== -1) {
            document.documentElement.dir = "rtl";
          } else {
            document.documentElement.dir = "ltr";
          }
        }
      })();
    </script>
    <script type="module" src="/app.js"></script>
  </body>
</html>`

const server = Bun.serve({
  port: PORT,
  hostname: "127.0.0.1",
  fetch(req) {
    const url = new URL(req.url)
    if (url.pathname === "/health") return new Response("ok")
    if (url.pathname === "/styles.css") {
      return new Response(Bun.file(path.join(DIST, "styles.css")), {
        headers: { "content-type": "text/css; charset=utf-8" },
      })
    }
    if (url.pathname.endsWith(".js")) {
      const candidate = path.resolve(DIST, `.${url.pathname}`)
      if (candidate.startsWith(DIST) && fs.existsSync(candidate)) {
        return new Response(Bun.file(candidate), {
          headers: { "content-type": "application/javascript; charset=utf-8" },
        })
      }
    }
    if (url.pathname.startsWith("/fonts/")) {
      const fontFile = path.join(ROOT, "src", url.pathname)
      if (fs.existsSync(fontFile)) {
        return new Response(Bun.file(fontFile), {
          headers: { "content-type": "font/woff2" },
        })
      }
    }
    return new Response(HTML, {
      headers: { "content-type": "text/html; charset=utf-8" },
    })
  },
})

console.log(`Hephaestus test harness running at http://127.0.0.1:${server.port}`)
