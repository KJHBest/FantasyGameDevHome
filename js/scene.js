// 첫 화면의 도트 풍경. 저해상도 캔버스에 직접 그린 뒤 CSS로 확대합니다.
const PX = 3;

const PAL = {
  k: "#14122b", w: "#f4f6ff", s: "#ffd9b8", g: "#9aa6c8", d: "#59638c", r: "#d8433f", y: "#ffd35c", p: "#6b3fb0", P: "#46277f",
  b: "#7a4a2a", t: "#3fc9a4", T: "#8ff0d2", h: "#ff9ec0", c: "#7fe0ff", o: "#f29a3d", O: "#fff1dc", m: "#8e1f45", n: "#2a2f4d",
};
// 게임 속 주인공들에서 따온 행군대: 기사, 마법사, 안드로이드, 서큐버스, 고양이, 슬라임
const SPRITES = [
  { rows: [
    "....rr......", "...rrgg.....", "...ggggg....", "...gkkkg....", "...gsssg....", "....sss...w.", "..rgggggg.w.", ".rrgdgggdgw.", ".rrgdggggsy.", ".r.gyyyyg...", "...gdddg....", ], legs: [["...gg.gg....", "...dd.dd...."], ["....ggg.....", "....d.dd...."]] },
  { rows: [
    ".....pp.....", "....pppp....", "....pppPp...", "...yyyyyy...", ".pppppppppp.", "...bsksk....", "...bssss..c.", "..pppppp.cwc", "..pPpppps.c.", "..pPppppp.b.", "..pPppppp.b.", ], legs: [["..PPpppPP.b.", "...kk.kk...."], ["..PPpppPP.b.", "....kkk....."]] },
  { rows: [
    "............", "...wwwww....", "..wwwwwww...", "..wwwwsww...", "..wwskskc...", "..wwssss....", "..wwnnnn....", ".wwwncnnsgg.", ".wwwnnnng...", ".ww.nccn....", ".w..nnnn....", ], legs: [["....nn.nn...", "....cc.cc..."], [".....nnn....", ".....c.cc..."]] },
  { rows: [
    "...m...m....", "...mm.mm....", "...hhhhh....", "..hhhshhh...", "..hhksksh...", "m.hhssss....", "mmhhkkkk....", "mmmhkmkks...", ".mmhkkkk....", "..m.kkkk....", ".m..kkkk....", ], legs: [["m...ss.ss...", "....mm.mm..."], ["m....sss....", ".....m.mm..."]] },
  { rows: [
    "............", "............", "............", "............", "......o...o.", "......oo.oo.", "o.....ooooo.", "o.....okoko.", "oo....OOhOO.", ".ooooooOOO..", "..oooooooo..", ], legs: [["..oO.oo.oO..", "..O..O..O..."], ["...ooo.oo...", "...O.O.O...."]] },
  { rows: [
    "............", "............", "............", "............", "............", ".....t......", "....ttt.....", "...tTttt....", "..tTTtttt...", "..tTtktkt...", ".ttttttttt..", ], legs: [[".tthtttttht.", "..ttttttttt."], ["ttthtttttthh", ".tttttttttt."]] },
];

const THEMES = {
  fantasy: {
    sky: ["#070a2a", "#0f1448", "#1f2170", "#3f3391", "#74499f", "#b8639c"], far: "#2b2a72", mid: "#1b1c56", ground: "#101340", edge: "#3b46a0", star: "#dfe6ff",
  },
  neon: {
    sky: ["#05070a", "#080c12", "#0c131c", "#121d29", "#1a2c3a", "#2a4452"], far: "#12202b", mid: "#0c151d", ground: "#070a0e", edge: "#ff8a4c", star: "#9fe4f5",
  },
};

// SD 여신. 가운데 열부터 오른쪽 절반만 적고 좌우로 뒤집어 그립니다. (x: 날개, X: 날개 그늘)
const GODDESS = [
  "yyy.........",
  "...y........",
  "hhhy......x.",
  "hhhh.....xx.",
  "hssjj...xxx.",
  "ssejj.xxxxX.",
  "ssshjxxxxX..",
  "sssjjxxxXX..",
  "wwwjjxxxX...",
  "swwdjxxX....",
  "yyyjjXX.....",
  "wwdjjX......",
  "wwwd........",
  "wwdwd.......",
  "wwdwwd......",
  "wdwwdw......",
  "d.dd.d......",
];
const GODDESS_PAL = {
  fantasy: { y: "#ffd35c", h: "#ffe493", j: "#e0a548", s: "#ffe0c8", e: "#3a4aa8", w: "#ffffff", d: "#b9c6f5", x: "#eaf1ff", X: "#8fa6ea", glow: "#c9d8ff", mote: "#fff3b8" },
  neon: { y: "#ff8a4c", h: "#f3fbff", j: "#a5bcc8", s: "#ffe0cf", e: "#1b5a70", w: "#e9f2f7", d: "#7f9cac", x: "#9fe4f5", X: "#4a8ba0", glow: "#ff8a4c", mote: "#ffd0b0" },
};

function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }

export function startScene(canvas) {
  const ctx = canvas.getContext("2d");
  let W, H, theme = "fantasy", back, stars = [], raf, last = 0, onScreen = true, moving = true;

  // 움직이지 않는 배경은 한 번만 그려 둡니다.
  function paintBack() {
    const t = THEMES[theme], c = document.createElement("canvas");
    c.width = W; c.height = H;
    const g = c.getContext("2d"), horizon = Math.round(H * 0.72), n = t.sky.length;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const v = Math.min(n - 1.001, (y / horizon) ** 1.25 * (n - 1));
      const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][(y % 4) * 4 + (x % 4)] / 16;
      g.fillStyle = t.sky[Math.floor(v) + (v % 1 > bayer ? 1 : 0)];
      g.fillRect(x, y, 1, 1);
    }
    const r = rng(77);
    stars = Array.from({ length: Math.round(W / 3.5) }, () => [Math.floor(r() * W), Math.floor(r() * horizon * 0.7), r() * 6.28, r()]);
    if (theme === "fantasy") {
      ridge(g, t.far, horizon - 8, 30, 41, 5); castle(g, Math.round(W * 0.16), horizon - 8, t.mid);
      ridge(g, t.mid, horizon + 6, 15, 19, 9);
    } else {
      city(g, t.far, horizon + 4, 0.55, 5, "#27485a"); city(g, t.mid, horizon + 10, 0.36, 23, "#9fe4f5");
    }
    const top = H - Math.round(H * 0.2);
    g.fillStyle = t.ground; g.fillRect(0, top, W, H - top);
    g.fillStyle = t.edge; g.fillRect(0, top, W, 1);
    const q = rng(5);
    for (let i = 0; i < W / 4; i++) {
      const x = Math.floor(q() * W), y = top + 2 + Math.floor(q() * 14);
      g.globalAlpha = 0.45; g.fillRect(x, y, theme === "neon" ? 9 : 2, 1); g.globalAlpha = 1;
      if (theme === "fantasy" && q() > 0.6) g.fillRect(x, top - 2, 1, 2);
    }
    back = c;
  }
  function ridge(g, color, base, amp, seed, freq) {
    const r = rng(seed), k = Array.from({ length: 5 }, () => [r() * 6.28, r() * 0.6 + 0.7]);
    g.fillStyle = color;
    for (let x = 0; x < W; x++) {
      let v = 0;
      k.forEach(([ph, m], i) => { v += Math.abs(Math.sin((x / 420) * freq * m * (i + 1) * 0.7 + ph)) / (i + 1); });
      const y = Math.round(base - (v / 2.28) * amp);
      g.fillRect(x, y, 1, H - y);
    }
  }
  function castle(g, x, y, color) {
    g.fillStyle = color;
    for (const [dx, w, h] of [[-22, 9, 30], [-12, 26, 24], [-5, 11, 46], [14, 9, 36]]) {
      g.fillRect(x + dx, y - h, w, h);
      for (let i = 0; i <= w / 2 + 1; i++) g.fillRect(x + dx - 1 + i, y - h - i * 2, w + 2 - i * 2, 2);
    }
    g.fillStyle = "#ffd98a";
    for (const [dx, dy] of [[-18, -20], [0, -34], [0, -26], [18, -26], [-8, -12], [8, -12]]) g.fillRect(x + dx, y + dy, 1, 3);
  }
  function city(g, color, base, tall, seed, light) {
    const r = rng(seed);
    for (let x = -4; x < W;) {
      const w = 9 + Math.floor(r() * 20), h = Math.floor((0.25 + r() ** 2 * 0.75) * H * tall);
      g.fillStyle = color; g.fillRect(x, base - h, w, H);
      if (r() > 0.6) g.fillRect(x + (w >> 1), base - h - 8, 1, 8);
      for (let yy = base - h + 3; yy < base; yy += 3) for (let xx = x + 2; xx < x + w - 2; xx += 3)
        if (r() > 0.8) { g.fillStyle = r() > 0.93 ? "#ff8a4c" : light; g.globalAlpha = 0.65; g.fillRect(xx, yy, 1, 1); g.globalAlpha = 1; }
      x += w + Math.floor(r() * 3);
    }
  }

  // 로고 위를 천천히 떠다니는 여신
  function goddess(time) {
    const pal = GODDESS_PAL[theme], flap = Math.floor(time * 2.5) % 2;
    const cx = Math.round(W / 2 + Math.sin(time * 0.22) * Math.min(W * 0.2, 90));
    const y = Math.round(H * 0.33 - (W < 254 ? 17 : 12) - 25 + Math.sin(time * 1.3) * 2);
    ctx.fillStyle = pal.glow;
    for (let i = 3; i > 0; i--) {
      ctx.globalAlpha = 0.06;
      const R = 7 * i;
      for (let j = -R; j < R; j++) { const s = Math.round(Math.sqrt(R * R - j * j)); ctx.fillRect(cx - s, y + 8 + j, s * 2 + 1, 1); }
    }
    ctx.fillStyle = pal.mote;
    for (let i = 0; i < 6; i++) {
      const life = (time * 0.2 + i * 0.37) % 1;
      ctx.globalAlpha = Math.sin(life * Math.PI) * 0.9;
      ctx.fillRect(Math.round(cx + Math.sin(i * 2.4) * 11), Math.round(y + 14 + life * 9), 1, 1);
    }
    ctx.globalAlpha = 1;
    GODDESS.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] === ".") continue;
        const yy = y + j + (flap && /x/i.test(row[i]) && i > 6 ? 1 : 0);
        ctx.fillStyle = pal[row[i]]; ctx.fillRect(cx + i, yy, 1, 1); ctx.fillRect(cx - i, yy, 1, 1);
      }
    });
  }

  function sprite(sp, x, y, step) {
    [...sp.rows, ...sp.legs[step]].forEach((row, j) => {
      for (let i = 0; i < row.length; i++) if (row[i] !== ".") { ctx.fillStyle = PAL[row[i]]; ctx.fillRect(x + i, y + j, 1, 1); }
    });
  }

  function draw(ms) {
    const time = ms / 1000, t = THEMES[theme];
    ctx.drawImage(back, 0, 0);
    ctx.fillStyle = t.star;
    for (const [x, y, ph, big] of stars) {
      ctx.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(time * 0.9 + ph)); ctx.fillRect(x, y, 1, 1);
      if (big > 0.93) { ctx.globalAlpha *= 0.5; ctx.fillRect(x - 1, y, 3, 1); ctx.fillRect(x, y - 1, 1, 3); }
    }
    ctx.globalAlpha = 1;
    goddess(time);
    const top = H - Math.round(H * 0.2), gap = 21, span = W + gap * 7, lead = (time * 9 + W * 0.5) % span;
    SPRITES.forEach((sp, i) => {
      const x = Math.round(((lead - i * gap + span) % span) - 20), step = Math.floor(time * 4 + i * 0.5) % 2;
      sprite(sp, x, top - 12 - step, step);
    });
  }

  function loop(ms) {
    raf = requestAnimationFrame(loop);
    if (ms - last < 50) return; // 20fps면 충분한 도트 애니메이션
    last = ms; draw(ms);
  }
  function run() {
    cancelAnimationFrame(raf);
    if (!W) return;
    if (!moving || !onScreen || document.hidden) draw(last); else raf = requestAnimationFrame(loop);
  }
  function resize() {
    const w = Math.ceil(canvas.clientWidth / PX), h = Math.ceil(canvas.clientHeight / PX);
    if (!w || (w === W && h === H)) return;
    W = canvas.width = w; H = canvas.height = h;
    paintBack(); run();
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe(canvas);
  document.addEventListener("visibilitychange", run);
  resize();
  return {
    setTheme(t) { theme = t; if (W) { paintBack(); run(); } },
    setMotion(on) { moving = on; run(); },
  };
}
