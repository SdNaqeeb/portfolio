/**
 * Paints a stylised macOS app window for each project onto a canvas.
 *
 * One painted canvas is reused everywhere a project "screen" appears: as the
 * texture on the 3D laptop, and as the image that the genie effect warps in
 * the showcase. Swap `paintBody` for real screenshots later if you have them.
 */
import type { Project } from "@/lib/site";

export const SCREEN_W = 1280;
export const SCREEN_H = 800;
export const SCREEN_ASPECT = SCREEN_W / SCREEN_H;

const SANS = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";
const BAR = 52;

type Ctx = CanvasRenderingContext2D;

function rng(seed: number) {
  let a = seed + 0x6d2b79f5;
  return () => {
    a = Math.imul(a ^ (a >>> 15), a | 1);
    a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
    return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
  };
}

function box(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function panel(ctx: Ctx, x: number, y: number, w: number, h: number, r = 16) {
  box(ctx, x, y, w, h, r, "rgba(255,255,255,0.035)");
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.stroke();
}

/** Grey bars standing in for lines of body text. */
function lines(ctx: Ctx, x: number, y: number, w: number, n: number, rand: () => number, gap = 20) {
  for (let i = 0; i < n; i++) {
    const lw = i === n - 1 ? w * (0.35 + rand() * 0.3) : w * (0.78 + rand() * 0.22);
    box(ctx, x, y + i * gap, lw, 8, 4, "rgba(255,255,255,0.13)");
  }
}

function text(ctx: Ctx, s: string, x: number, y: number, font: string, fill: string, align: CanvasTextAlign = "left") {
  ctx.font = font;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(s, x, y);
}

function stocks(ctx: Ctx, accent: string, rand: () => number) {
  const tickers = ["NIFTY 50", "SENSEX", "BANKNIFTY", "INFY", "TCS", "RELIANCE"];
  tickers.forEach((t, i) => {
    const y = BAR + 34 + i * 62;
    if (i === 0) box(ctx, 20, y - 8, 220, 52, 12, "rgba(255,255,255,0.06)");
    text(ctx, t, 38, y + 18, `600 15px ${SANS}`, "rgba(255,255,255,0.85)");
    const up = rand() > 0.35;
    text(ctx, `${up ? "+" : "−"}${(rand() * 2.4).toFixed(2)}%`, 224, y + 18, `500 13px ${MONO}`, up ? "#4ade80" : "#f87171", "right");
  });

  const x = 272, y = BAR + 26, w = 620, h = 430;
  panel(ctx, x, y, w, h);
  text(ctx, "Market overview", x + 26, y + 36, `700 22px ${SANS}`, "#fff");
  text(ctx, "1D   1W   1M   1Y", x + w - 26, y + 36, `500 12px ${MONO}`, "rgba(255,255,255,0.4)", "right");

  const pts: [number, number][] = [];
  let v = 0.45;
  for (let i = 0; i <= 44; i++) {
    v = Math.min(0.9, Math.max(0.12, v + (rand() - 0.42) * 0.12));
    pts.push([x + 26 + (i / 44) * (w - 52), y + h - 30 - v * (h - 120)]);
  }
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.lineTo(x + w - 26, y + h - 24);
  ctx.lineTo(x + 26, y + h - 24);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, y + 80, 0, y + h);
  grad.addColorStop(0, `${accent}55`);
  grad.addColorStop(1, `${accent}00`);
  ctx.fillStyle = grad;
  ctx.fill();

  panel(ctx, 916, y, 340, h);
  text(ctx, "AI SUMMARY", 942, y + 34, `600 12px ${MONO}`, accent);
  lines(ctx, 942, y + 66, 288, 6, rand);
  lines(ctx, 942, y + 210, 288, 5, rand);
  box(ctx, 942, y + 344, 120, 34, 17, `${accent}26`);
  text(ctx, "Bullish bias", 1002, y + 361, `600 13px ${SANS}`, accent, "center");

  ["RSI", "MACD", "EMA 50", "Volume"].forEach((label, i) => {
    const tx = 272 + i * 249;
    panel(ctx, tx, 532, 235, 232);
    text(ctx, label, tx + 22, 566, `500 13px ${MONO}`, "rgba(255,255,255,0.45)");
    text(ctx, (20 + rand() * 60).toFixed(1), tx + 22, 612, `700 34px ${SANS}`, "#fff");
    for (let b = 0; b < 12; b++) {
      const bh = 14 + rand() * 60;
      box(ctx, tx + 22 + b * 16, 740 - bh, 10, bh, 3, b > 8 ? accent : "rgba(255,255,255,0.14)");
    }
  });
}

function phones(ctx: Ctx, accent: string, rand: () => number) {
  [
    { x: 250, y: 150, s: 0.86 },
    { x: 520, y: 96, s: 1 },
    { x: 824, y: 150, s: 0.86 },
  ].forEach((p, i) => {
    const w = 240 * p.s, h = 620 * p.s;
    box(ctx, p.x, p.y, w, h, 38 * p.s, "#05060a");
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 2;
    ctx.stroke();
    box(ctx, p.x + w / 2 - 34 * p.s, p.y + 14 * p.s, 68 * p.s, 18 * p.s, 9 * p.s, "#16181f");
    const ix = p.x + 18 * p.s, iw = w - 36 * p.s;
    let y = p.y + 56 * p.s;
    if (i === 1) {
      const g = ctx.createLinearGradient(ix, y, ix + iw, y + 150);
      g.addColorStop(0, accent);
      g.addColorStop(1, "#5ee7ff");
      box(ctx, ix, y, iw, 150, 20, "#000");
      ctx.fillStyle = g;
      ctx.fill();
      text(ctx, "Today's lesson", ix + 18, y + 40, `700 19px ${SANS}`, "#fff");
      box(ctx, ix + 18, y + 104, iw - 36, 8, 4, "rgba(255,255,255,0.3)");
      box(ctx, ix + 18, y + 104, (iw - 36) * 0.64, 8, 4, "#fff");
      y += 172;
    }
    for (let c = 0; c < (i === 1 ? 4 : 5); c++) {
      const ch = 82 * p.s;
      box(ctx, ix, y, iw, ch, 16 * p.s, "rgba(255,255,255,0.055)");
      box(ctx, ix + 14 * p.s, y + 16 * p.s, 50 * p.s, 50 * p.s, 12 * p.s, c % 2 ? "rgba(255,255,255,0.1)" : `${accent}66`);
      lines(ctx, ix + 78 * p.s, y + 26 * p.s, iw - 96 * p.s, 2, rand, 22 * p.s);
      y += ch + 12 * p.s;
    }
  });
  text(ctx, "Live on Google Play", 640, 762, `500 13px ${MONO}`, "rgba(255,255,255,0.4)", "center");
}

function rag(ctx: Ctx, accent: string, rand: () => number) {
  panel(ctx, 20, BAR + 22, 300, 706);
  text(ctx, "DOCUMENTS", 44, BAR + 56, `600 12px ${MONO}`, "rgba(255,255,255,0.4)");
  ["handbook.pdf", "policy-2025.pdf", "contracts.docx", "minutes-q3.md", "research.pdf", "faq.txt", "pricing.xlsx"].forEach((f, i) => {
    const y = BAR + 84 + i * 56;
    if (i === 1) box(ctx, 32, y, 276, 46, 10, `${accent}1f`);
    box(ctx, 46, y + 11, 20, 24, 4, i === 1 ? accent : "rgba(255,255,255,0.2)");
    text(ctx, f, 80, y + 23, `500 14px ${SANS}`, "rgba(255,255,255,0.8)");
  });

  box(ctx, 720, BAR + 44, 520, 62, 20, accent);
  text(ctx, "What changed in the leave policy this year?", 980, BAR + 75, `600 16px ${SANS}`, "#05060a", "center");

  panel(ctx, 348, BAR + 138, 720, 330, 20);
  text(ctx, "InsightForge", 376, BAR + 172, `700 15px ${SANS}`, accent);
  lines(ctx, 376, BAR + 206, 664, 8, rand, 22);
  ["[1] policy-2025.pdf · p.4", "[2] handbook.pdf · p.12", "[3] minutes-q3.md"].forEach((c, i) => {
    box(ctx, 376 + i * 218, BAR + 408, 206, 34, 17, "rgba(255,255,255,0.07)");
    text(ctx, c, 376 + i * 218 + 103, BAR + 425, `500 12px ${MONO}`, "rgba(255,255,255,0.7)", "center");
  });

  text(ctx, "RETRIEVED PASSAGES", 348, BAR + 510, `600 12px ${MONO}`, "rgba(255,255,255,0.4)");
  for (let i = 0; i < 3; i++) {
    const x = 348 + i * 302;
    panel(ctx, x, BAR + 532, 288, 132);
    text(ctx, `similarity ${(0.93 - i * 0.05).toFixed(2)}`, x + 20, BAR + 560, `500 12px ${MONO}`, accent);
    lines(ctx, x + 20, BAR + 586, 248, 3, rand);
  }
  box(ctx, 348, BAR + 686, 892, 42, 21, "rgba(255,255,255,0.06)");
  text(ctx, "Ask your documents anything…", 372, BAR + 707, `400 14px ${SANS}`, "rgba(255,255,255,0.35)");
}

function dashboard(ctx: Ctx, accent: string, rand: () => number) {
  ["Students", "Assessments", "Auto-graded", "Avg. score"].forEach((label, i) => {
    const x = 24 + i * 310;
    panel(ctx, x, BAR + 24, 296, 128);
    text(ctx, label, x + 24, BAR + 58, `500 13px ${MONO}`, "rgba(255,255,255,0.45)");
    text(ctx, ["2,480", "316", "94%", "78.4"][i], x + 24, BAR + 108, `700 38px ${SANS}`, i === 2 ? accent : "#fff");
  });

  panel(ctx, 24, BAR + 172, 760, 380);
  text(ctx, "Class performance", 50, BAR + 208, `700 20px ${SANS}`, "#fff");
  for (let i = 0; i < 14; i++) {
    const h = 60 + rand() * 220;
    box(ctx, 56 + i * 51, BAR + 522 - h, 30, h, 8, i % 3 === 1 ? accent : "rgba(255,255,255,0.13)");
  }

  panel(ctx, 804, BAR + 172, 452, 380);
  text(ctx, "Exam correction", 830, BAR + 208, `700 20px ${SANS}`, "#fff");
  ctx.lineWidth = 26;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(1030, BAR + 390, 104, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1030, BAR + 390, 104, -Math.PI / 2, Math.PI * 1.22);
  ctx.strokeStyle = accent;
  ctx.stroke();
  text(ctx, "86%", 1030, BAR + 384, `700 44px ${SANS}`, "#fff", "center");
  text(ctx, "corrected by AI", 1030, BAR + 422, `500 13px ${MONO}`, "rgba(255,255,255,0.45)", "center");

  panel(ctx, 24, BAR + 572, 1232, 156);
  for (let r = 0; r < 3; r++) {
    const y = BAR + 600 + r * 42;
    ctx.beginPath();
    ctx.arc(62, y + 8, 13, 0, Math.PI * 2);
    ctx.fillStyle = r === 0 ? accent : "rgba(255,255,255,0.16)";
    ctx.fill();
    lines(ctx, 92, y + 4, 300, 1, rand);
    lines(ctx, 520, y + 4, 240, 1, rand);
    box(ctx, 1120, y - 6, 104, 28, 14, `${accent}22`);
    text(ctx, "Graded", 1172, y + 8, `600 12px ${SANS}`, accent, "center");
  }
}

function news(ctx: Ctx, accent: string, rand: () => number) {
  const tags = ["All", "AI", "Markets", "Science", "Startups", "Policy"];
  let cx = 28;
  tags.forEach((t, i) => {
    ctx.font = `600 14px ${SANS}`;
    const w = ctx.measureText(t).width + 36;
    box(ctx, cx, BAR + 26, w, 38, 19, i === 1 ? accent : "rgba(255,255,255,0.07)");
    text(ctx, t, cx + w / 2, BAR + 45, `600 14px ${SANS}`, i === 1 ? "#05060a" : "rgba(255,255,255,0.7)", "center");
    cx += w + 10;
  });
  box(ctx, 940, BAR + 26, 312, 38, 19, "rgba(255,255,255,0.06)");
  text(ctx, "Search by meaning…", 962, BAR + 45, `400 14px ${SANS}`, "rgba(255,255,255,0.35)");

  const hues = [accent, "#5ee7ff", "#7c5cff", "#fbbf24", "#4ade80", accent];
  for (let i = 0; i < 6; i++) {
    const x = 28 + (i % 3) * 412, y = BAR + 88 + Math.floor(i / 3) * 326;
    panel(ctx, x, y, 398, 310);
    const g = ctx.createLinearGradient(x, y, x + 398, y + 150);
    g.addColorStop(0, `${hues[i]}88`);
    g.addColorStop(1, `${hues[(i + 2) % 6]}22`);
    box(ctx, x + 12, y + 12, 374, 146, 10, "#000");
    ctx.fillStyle = g;
    ctx.fill();
    box(ctx, x + 24, y + 24, 78, 26, 13, "rgba(0,0,0,0.5)");
    text(ctx, tags[1 + (i % 5)], x + 63, y + 37, `600 12px ${SANS}`, "#fff", "center");
    box(ctx, x + 20, y + 180, 300, 13, 6, "rgba(255,255,255,0.75)");
    box(ctx, x + 20, y + 204, 210, 13, 6, "rgba(255,255,255,0.75)");
    lines(ctx, x + 20, y + 240, 350, 3, rand, 18);
  }
}

const bodies: Record<string, (ctx: Ctx, accent: string, rand: () => number) => void> = {
  "ai-stock-analysis": stocks,
  "smartlearners-mobile": phones,
  insightforge: rag,
  "smartlearners-web": dashboard,
  "ai-news": news,
};

function paint(project: Project, seed: number) {
  const canvas = document.createElement("canvas");
  canvas.width = SCREEN_W;
  canvas.height = SCREEN_H;
  const ctx = canvas.getContext("2d")!;
  const rand = rng(seed * 97 + 13);

  ctx.beginPath();
  ctx.roundRect(0, 0, SCREEN_W, SCREEN_H, 22);
  ctx.clip();

  ctx.fillStyle = "#0a0c12";
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const glow = ctx.createRadialGradient(SCREEN_W * 0.8, 0, 0, SCREEN_W * 0.8, 0, 760);
  glow.addColorStop(0, `${project.accent}2e`);
  glow.addColorStop(1, `${project.accent}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  (bodies[project.id] ?? dashboard)(ctx, project.accent, rand);

  // Title bar with traffic lights
  ctx.fillStyle = "#12151c";
  ctx.fillRect(0, 0, SCREEN_W, BAR);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(0, BAR - 1, SCREEN_W, 1);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(30 + i * 24, BAR / 2, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  text(ctx, project.title, SCREEN_W / 2, BAR / 2, `600 15px ${SANS}`, "rgba(255,255,255,0.7)", "center");

  // Window edge
  ctx.beginPath();
  ctx.roundRect(1, 1, SCREEN_W - 2, SCREEN_H - 2, 21);
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 2;
  ctx.stroke();

  return canvas;
}

const cache = new Map<string, HTMLCanvasElement>();

/** Client-only. Returns the (cached) painted window for a project. */
export function getScreen(project: Project, index: number) {
  let c = cache.get(project.id);
  if (!c) {
    c = paint(project, index);
    cache.set(project.id, c);
  }
  return c;
}
