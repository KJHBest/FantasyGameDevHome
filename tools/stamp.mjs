// js·css 주소에 내용 지문(?v=…)을 붙여, 고친 파일이 브라우저 캐시에 막히지 않게 합니다.
// 커밋할 때 .githooks/pre-commit 이 자동으로 실행합니다. 직접 실행: node tools/stamp.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const root = new URL("../", import.meta.url);
const v = (f) => `${f}?v=${createHash("sha1").update(readFileSync(new URL(f, root), "utf8").replace(/\r/g, "")).digest("hex").slice(0, 8)}`;
const page = new URL("index.html", root), before = readFileSync(page, "utf8");
const map = JSON.stringify({ imports: Object.fromEntries(["js/games.js", "js/scene.js"].map((f) => ["./" + f, "./" + v(f)])) });
const after = before
  .replace(/css\/style\.css(\?v=\w+)?/, v("css/style.css"))
  .replace(/js\/main\.js(\?v=\w+)?"/, v("js/main.js") + '"')
  .replace(/<script type="importmap">.*?<\/script>/, `<script type="importmap">${map}</script>`);
if (after !== before) { writeFileSync(page, after); console.log("index.html 지문 갱신"); }
