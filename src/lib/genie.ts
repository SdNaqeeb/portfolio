/**
 * A "smoke ribbon" take on the genie minimise effect, drawn on a 2D canvas.
 *
 * The source image is cut into thin horizontal strips. As `g` goes 0 → 1 the
 * strips are pinched into a funnel aimed at the target (a dock icon) — but
 * unlike the macOS original, the funnel's spine sways like a wisp of smoke and
 * the ribbon twists as it goes, with shading on the narrow (turned-away) parts.
 * Run it backwards (1 → 0) and the image unwinds out of the dock instead.
 */

export type Rect = { x: number; y: number; w: number; h: number };
export type GenieTarget = { x: number; y: number; w: number };

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function drawGenie(
  ctx: CanvasRenderingContext2D,
  src: CanvasImageSource & { width: number; height: number },
  r: Rect,
  target: GenieTarget,
  g: number,
  alpha = 1,
) {
  if (g >= 1 || alpha <= 0) return;

  if (g <= 0) {
    ctx.globalAlpha = alpha;
    ctx.drawImage(src, r.x, r.y, r.w, r.h);
    ctx.globalAlpha = 1;
    return;
  }

  const funnel = smooth(clamp01(g / 0.45)); // how far the sides have pinched
  const slide = smooth(clamp01((g - 0.2) / 0.8)); // how far it has travelled

  const y0 = r.y;
  const span = Math.max(1, target.y - y0);
  const top = y0 + span * slide;
  const bottom = y0 + r.h + (span - r.h) * Math.min(1, slide * 1.35);
  const height = Math.max(0, bottom - top);
  if (height < 0.5) return;

  const strips = Math.min(420, Math.max(1, Math.ceil(height / 2)));
  const dh = height / strips;
  const sh = src.height / strips;
  const leftEnd = target.x - target.w / 2;
  const rightEnd = target.x + target.w / 2;

  const cx0 = r.x + r.w / 2;
  const sway = r.w * 0.07 * funnel * (1 - slide * 0.6); // smoke-wisp amplitude
  const twist = 0.4 * funnel; // how much the ribbon narrows when it turns

  const fade = alpha * (1 - clamp01((g - 0.86) / 0.14));
  for (let j = 0; j < strips; j++) {
    const y = top + j * dh;
    const s = clamp01((y - y0) / span);
    const pinch = ((1 - Math.cos(Math.PI * s)) / 2) * funnel;

    // Spine curves toward the target and wobbles; wobble dies out at both ends.
    const wave = Math.sin(s * Math.PI * 2.4 - g * 9) * Math.sin(Math.PI * s);
    const cx = lerp(cx0, target.x, pinch) + wave * sway;

    // Ribbon twist: width breathes with a cosine so it looks like it rotates.
    const turn = Math.abs(Math.cos(s * Math.PI * 1.6 + g * 4));
    const half = lerp(r.w / 2, target.w / 2, pinch) * (1 - twist * (1 - turn));

    ctx.globalAlpha = fade;
    ctx.drawImage(src, 0, j * sh, src.width, sh, cx - half, y, half * 2, dh + 0.6);

    const shade = twist * (1 - turn) * 0.55;
    if (shade > 0.01) {
      ctx.globalAlpha = fade * shade;
      ctx.fillStyle = "#000";
      ctx.fillRect(cx - half, y, half * 2, dh + 0.6);
    }
  }
  ctx.globalAlpha = 1;
}
