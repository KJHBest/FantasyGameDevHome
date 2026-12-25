// 공개 링크 점검. 실행: node tools/check-links.mjs        (고치기: --fix)
// itch에 새 빌드를 올리면 업로드 번호가 바뀝니다. 바뀐 번호를 찾아 js/games.js에 반영합니다.
import { readFile, writeFile } from "node:fs/promises";
import { GAMES } from "../js/games.js";

const get = async (url) => {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) }).catch((e) => ({ ok: false, status: e.name }));
  return { ok: r.ok, status: r.status, text: r.ok ? await r.text() : "" };
};
const file = new URL("../js/games.js", import.meta.url);
let src = await readFile(file, "utf8"), bad = 0, changed = 0;

await Promise.all(GAMES.map(async (g) => {
  const note = [];
  if (g.itch) {
    const r = await get(g.itch);
    if (!r.ok) note.push(`itch 페이지 ${r.status}`);
    const now = r.text.match(/\.itch\.zone\/html\/(\d+)/)?.[1];
    if (g.play?.itch && now && +now !== g.play.itch) {
      note.push(`업로드 번호 ${g.play.itch} → ${now}`);
      src = src.replace(`itch: ${g.play.itch},`, `itch: ${now},`); changed++;
    } else if (g.play?.itch && r.ok && !now) note.push("itch 페이지에 웹 빌드가 없음");
  }
  for (const url of [g.play?.url, g.site].filter(Boolean)) { const r = await get(url); if (!r.ok) note.push(`${url} ${r.status}`); }
  for (const id of [g.steam, g.demo].filter(Boolean)) {
    const r = await get(`https://store.steampowered.com/api/appdetails?appids=${id}&filters=basic`);
    if (!r.ok || !JSON.parse(r.text)[id]?.success) note.push(`스팀 ${id} 확인 실패`);
  }
  if (note.length) bad++;
  console.log(note.length ? "✗" : "✓", g.title, note.join(", "));
}));
if (changed && process.argv.includes("--fix")) { await writeFile(file, src); console.log(`js/games.js 를 고쳤습니다 (${changed}건).`); }
process.exitCode = bad ? 1 : 0;
