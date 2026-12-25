import { GAMES } from "./games.js";
import { startScene } from "./scene.js";

const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const narrow = matchMedia("(max-width: 760px)");
const store = {
  get(k) { try { return localStorage.getItem("fgd-" + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem("fgd-" + k, v); } catch {} },
};

function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null) continue;
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  n.append(...kids.filter((x) => x != null));
  return n;
}

/* ── 움직임 ──
   첫 화면의 느린 도트 풍경은 기본으로 움직입니다. 화면 전환, 커서, 대사 타자 효과는
   윈도우 등에서 애니메이션을 꺼 둔 사람에게는 쉬고, 설정에서 직접 켜면 함께 움직입니다. */
let motion = store.get("motion"); // "on" | "off" | 고른 적 없음
const uiMoves = () => (motion ? motion === "on" : !reduced.matches);
function setMotion(v) {
  if (v) store.set("motion", (motion = v));
  root.dataset.motion = uiMoves() ? "on" : "off";
  for (const b of document.querySelectorAll("[data-set-motion]")) b.setAttribute("aria-pressed", b.dataset.setMotion === (motion || "on"));
  scene.setMotion(motion !== "off");
}
reduced.addEventListener("change", () => setMotion());

/* ── 효과음 ── */
let audio, soundOn = store.get("sound") === "on";
function beep(...notes) {
  if (!soundOn) return;
  audio ??= new AudioContext();
  audio.resume();
  notes.forEach((f, i) => {
    const t = audio.currentTime + i * 0.055, o = audio.createOscillator(), g = audio.createGain();
    o.type = "square"; o.frequency.value = f;
    g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.09);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.1);
  });
}
const sfx = { move: () => beep(880), ok: () => beep(988, 1319), back: () => beep(660, 440), play: () => beep(392, 523, 659, 784, 1047) };

/* ── 분류 ── */
const FILTERS = [
  ["all", "전체", () => true],
  ["steam", "스팀", (g) => g.steam],
  ["play", "바로 플레이", (g) => g.play],
  ["download", "다운로드", (g) => g.download],
  ["kids", "어린이", (g) => g.group === "kids"],
  ["lab", "시제품", (g) => g.group === "lab"],
];
const GROUPS = { main: "대표작", kids: "어린이", lab: "시제품과 습작" };
let filter = "all", current = GAMES[0];

function renderCommands() {
  $("#commands").replaceChildren(...FILTERS.map(([id, label, test]) =>
    el("button", { type: "button", "aria-pressed": id === filter, onclick: () => { setFilter(id); sfx.move(); } },
      label, el("b", {}, String(GAMES.filter(test).length)))));
}

function setFilter(id) {
  filter = id;
  const games = visible();
  if (!games.includes(current)) current = games[0];
  renderCommands(); renderList(); renderDetail();
  if (!narrow.matches) history.replaceState(null, "", id === "all" ? location.pathname : "#" + id);
}
const visible = () => GAMES.filter(FILTERS.find((f) => f[0] === filter)[2]);

/* ── 목록 ── */
function renderList() {
  const games = visible(), out = [];
  for (const [key, label] of Object.entries(GROUPS)) {
    const set = games.filter((g) => g.group === key);
    if (!set.length) continue;
    out.push(el("h2", {}, label));
    for (const g of set) {
      const how = [g.steam && "스팀", g.play && "웹", g.download && "다운로드"].filter(Boolean).join(" · ");
      out.push(el("button", { type: "button", class: "row", "data-id": g.id, "aria-current": g === current, onclick: () => { select(g, true); sfx.ok(); } },
        el("img", { src: `assets/img/${g.id}-t.webp`, alt: "", width: 112, height: 56, loading: "lazy" }),
        el("strong", {}, g.title),
        el("small", {}, g.genre, el("i", {}, how))));
    }
  }
  $("#list").replaceChildren(...out);
}

$("#list").addEventListener("keydown", (e) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const rows = [...document.querySelectorAll(".row")];
  const next = rows[rows.indexOf(document.activeElement) + step];
  if (!next) return;
  next.focus();
  if (!narrow.matches) select(GAMES.find((g) => g.id === next.dataset.id));
  sfx.move();
});

function select(g, open = false) {
  current = g;
  for (const r of document.querySelectorAll(".row")) r.setAttribute("aria-current", r.dataset.id === g.id);
  renderDetail();
  if (narrow.matches) {
    if (open) { history.pushState({ sheet: true }, "", "#" + g.id); openSheet(); }
  } else history.replaceState(null, "", "#" + g.id);
}

/* ── 좁은 화면에서는 정보 창이 전체 화면으로 열림 ── */
function openSheet() { root.classList.add("sheet-open"); $("#detail").scrollTop = 0; $("#detail").focus(); }
function closeSheet() {
  if (!root.classList.contains("sheet-open")) return;
  root.classList.remove("sheet-open");
  document.querySelector(`.row[data-id="${current.id}"]`)?.focus({ preventScroll: true });
}
function back() {
  sfx.back();
  if (history.state?.sheet) history.back();
  else { history.replaceState(null, "", location.pathname); closeSheet(); }
}
addEventListener("popstate", () => route());
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#player").open && root.classList.contains("sheet-open")) back(); });

/* ── 게임 정보 ── */
function actions(g) {
  const link = (label, href) => el("a", { class: "act", href, target: "_blank", rel: "noopener" }, label);
  const steam = (id) => `https://store.steampowered.com/app/${id}/`;
  const out = [];
  if (g.play) out.push(el("button", { type: "button", class: "act", onclick: () => play(g) }, "바로 플레이"));
  if (g.steam) {
    const released = g.release && new Date(g.release + "T00:00:00") <= new Date();
    out.push(link(released ? "스팀에서 구매" : "스팀에서 찜하기", steam(g.steam)));
  }
  if (g.demo) out.push(link("스팀 체험판 (무료)", steam(g.demo)));
  if (g.download) out.push(link(g.download, g.itch + "#download"));
  if (g.site) out.push(link(g.siteLabel, g.site));
  if (g.itch && !g.download) out.push(link("itch 페이지", g.itch));
  return out;
}

function renderDetail() {
  const g = current, src = (i) => `assets/img/${g.id}-${i}.webp`;
  const shot = el("img", { class: "shot", src: src(0), alt: `${g.title} 화면` });
  const thumbs = g.shots > 1 && el("div", { class: "thumbs" }, ...Array.from({ length: g.shots }, (_, i) =>
    el("button", { type: "button", "aria-label": `화면 ${i + 1}`, "aria-pressed": i === 0, onclick: (e) => {
      shot.src = src(i);
      for (const b of e.currentTarget.parentNode.children) b.setAttribute("aria-pressed", b === e.currentTarget);
      sfx.move();
    } }, el("img", { src: src(i), alt: "", loading: "lazy" }))));
  $("#detail").replaceChildren(
    el("button", { type: "button", class: "back", onclick: back }, "◀ 목록으로"),
    shot, thumbs || "",
    el("h2", {}, g.title), el("p", { class: "genre" }, g.genre),
    el("p", { class: "desc" }, g.desc),
    el("div", { class: "acts" }, ...actions(g)),
    el("dl", {}, ...g.info.flatMap(([k, v]) => [el("dt", {}, k), el("dd", {}, v)])));
  $("#detail").scrollTop = 0;
}

/* ── 플레이 창 ── */
const player = $("#player"), stage = $("#stage");
let playing = null;
function play(g) {
  sfx.play();
  const open = () => {
    playing = g;
    $("#playerTitle").textContent = g.title;
    $("#playerOut").href = g.play.url || g.itch;
    stage.replaceChildren(el("iframe", {
      title: g.title,
      src: g.play.url || `https://itch.io/embed-upload/${g.play.itch}?color=000000`,
      allow: "autoplay; fullscreen; gamepad; gyroscope; accelerometer; clipboard-write; microphone; cross-origin-isolated",
      allowfullscreen: "",
    }));
    player.showModal();
    fit();
    stage.firstChild.focus();
  };
  if (!uiMoves()) return open();
  const fx = el("div", { class: "encounter" }, ...Array.from({ length: 10 }, () => el("i")));
  document.body.append(fx);
  setTimeout(() => { open(); fx.remove(); }, 430);
}
// itch 게임은 정해진 화면 크기로 만들어져 있어서, 비율을 지키며 창에 맞게 확대·축소합니다.
function fit() {
  const f = stage.firstChild, p = playing?.play;
  if (!f || !p?.w) return;
  const h = p.h + 20; // itch 임베드 아래쪽에 붙는 20px 바
  const W = stage.clientWidth, H = stage.clientHeight, s = Math.min(W / p.w, H / h);
  Object.assign(f.style, { width: p.w + "px", height: h + "px", transform: `translate(${(W - p.w * s) / 2}px, ${(H - h * s) / 2}px) scale(${s})` });
}
new ResizeObserver(fit).observe(stage);
player.addEventListener("close", () => { stage.replaceChildren(); playing = null; });
$("#playerClose").onclick = () => { sfx.back(); player.close(); };
$("#playerFull").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen?.());
if (!document.fullscreenEnabled) $("#playerFull").hidden = true;

/* ── 설정 ── */
const scene = startScene($("#scene"));
function setTheme(t) {
  root.dataset.theme = t; store.set("theme", t);
  if (t === "neon" && !$("#neonFont")) document.head.append(el("link", { id: "neonFont", rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap" }));
  for (const b of document.querySelectorAll("[data-set-theme]")) b.setAttribute("aria-pressed", b.dataset.setTheme === t);
  scene.setTheme(t);
}
function setSound(on) {
  soundOn = on; store.set("sound", on ? "on" : "off");
  for (const b of document.querySelectorAll("[data-set-sound]")) b.setAttribute("aria-pressed", (b.dataset.setSound === "on") === on);
}
for (const b of document.querySelectorAll("[data-set-theme]")) b.onclick = () => { setTheme(b.dataset.setTheme); sfx.ok(); };
for (const b of document.querySelectorAll("[data-set-sound]")) b.onclick = () => { setSound(b.dataset.setSound === "on"); sfx.ok(); };
for (const b of document.querySelectorAll("[data-set-motion]")) b.onclick = () => { setMotion(b.dataset.setMotion); sfx.ok(); };

/* ── 대사 창 ── */
const LINES = [
  "어서 오세요, 모험가님. 플레이할 게임을 골라 주세요.",
  `웹게임 ${GAMES.filter((g) => g.play).length}개는 설치 없이 이 페이지에서 바로 시작됩니다.`,
  "목록에서 위아래 방향키를 누르면 게임을 빠르게 넘겨 볼 수 있습니다.",
  "설정에서 창 테마를 네온으로 바꾸면 이 세계의 미래가 보입니다.",
];
let line = 0, typer;
function say(text) {
  clearInterval(typer);
  const t = $("#talkText");
  if (!uiMoves()) { t.textContent = text; return; }
  let i = 0;
  typer = setInterval(() => { t.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typer); }, 32);
}
$("#talk").onclick = () => { line = (line + 1) % LINES.length; say(LINES[line]); sfx.move(); };

/* ── 시작: 주소 뒤의 #게임id 또는 #분류 로 바로 열기 ── */
function route() {
  const h = location.hash.slice(1), g = GAMES.find((x) => x.id === h);
  if (g) {
    if (!visible().includes(g)) { filter = "all"; renderCommands(); }
    current = g; renderList(); renderDetail();
    if (narrow.matches) openSheet();
    return;
  }
  if (FILTERS.some((f) => f[0] === h) && h !== filter) { filter = h; if (!visible().includes(current)) current = visible()[0]; }
  renderCommands(); renderList(); renderDetail(); closeSheet();
}
setTheme(root.dataset.theme === "neon" ? "neon" : "fantasy");
setSound(soundOn);
setMotion();
renderCommands();
route();
say(LINES[0]);
