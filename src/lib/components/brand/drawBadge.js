/**
 * Draws the "penélopebuilds [thing]" badge onto a canvas, matching
 * BuildsBadge.svelte, so it can be downloaded as a PNG for social media.
 * Colours are read from the CSS tokens in app.css.
 */

/** @param {string} name e.g. '--terracotta' */
const token = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/**
 * @typedef {'transparent' | 'paper' | 'terracotta' | 'ink'} Background
 * @typedef {{
 *   thing: string,
 *   color: string,          // CSS token name for the sticker, e.g. '--olive'
 *   background: Background,
 *   format: 'badge' | 'square' | 'story',
 *   tilt?: number
 * }} BadgeOptions
 */

/** Wait for the badge fonts, so the canvas doesn't fall back to Georgia. */
export async function loadBadgeFonts() {
  await Promise.all(['700 64px Fraunces', '600 64px Fraunces', '400 64px Fraunces'].map((f) => document.fonts.load(f)));
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {BadgeOptions} opts
 */
export function drawBadge(canvas, { thing, color, background, format, tilt = -2 }) {
  const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d'));
  const text = thing.trim().toLowerCase();

  // Colour scheme per background (same rules as BuildsBadge's `on` prop)
  const onHero = background === 'terracotta';
  const onDark = background === 'ink';
  const wordColor = onHero || onDark ? token('--paper') : token('--ink');
  const lightColor = onHero ? token('--paper') : onDark ? token('--ochre-light') : token('--terracotta');
  const stickerFill = onHero ? token('--paper') : token(color);
  const stickerText = onHero ? token(color) : token('--paper');
  const ink = token('--ink');
  const bg = { transparent: '', paper: token('--paper'), terracotta: token('--terracotta'), ink: token('--ink') }[background];

  // Measure at a base size, then fit into the chosen format
  const F = 96;
  const fonts = { bold: `700 ${F}px Fraunces`, light: `400 ${F}px Fraunces`, sticker: `600 ${F}px Fraunces` };
  ctx.font = fonts.bold;
  const wBold = ctx.measureText('penélope').width;
  ctx.font = fonts.light;
  const wLight = ctx.measureText('builds').width;
  ctx.font = fonts.sticker;
  const wThing = text ? ctx.measureText(text).width : 0;

  const gap = 0.4 * F;
  const padX = 0.6 * F;
  const sH = 1.5 * F; // sticker height
  const sW = wThing + padX * 2;
  const shadow = 0.12 * F;
  const border = 0.09 * F;
  const badgeW = wBold + wLight + (text ? gap + sW + shadow : 0);
  const badgeH = sH + shadow;

  const sizes = { badge: null, square: [1080, 1080], story: [1080, 1920] };
  const size = sizes[format];
  const margin = 0.5 * F;
  let scale;
  let W;
  let H;
  if (size) {
    [W, H] = size;
    scale = Math.min(1, (W * 0.84) / badgeW);
  } else {
    scale = 1;
    W = Math.ceil(badgeW + margin * 2);
    H = Math.ceil(badgeH + margin * 2);
  }
  canvas.width = W;
  canvas.height = H;

  ctx.clearRect(0, 0, W, H);
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  }

  ctx.save();
  ctx.translate((W - badgeW * scale) / 2, (H - badgeH * scale) / 2);
  ctx.scale(scale, scale);

  const baseline = sH / 2 + 0.34 * F; // optical centre of the lowercase line
  ctx.textBaseline = 'alphabetic';
  ctx.font = fonts.bold;
  ctx.fillStyle = wordColor;
  ctx.fillText('penélope', 0, baseline);
  ctx.font = fonts.light;
  ctx.fillStyle = lightColor;
  ctx.fillText('builds', wBold, baseline);

  if (text) {
    const x = wBold + wLight + gap;
    ctx.save();
    ctx.translate(x + sW / 2, sH / 2);
    ctx.rotate((tilt * Math.PI) / 180);
    const pill = (/** @type {number} */ dx, /** @type {number} */ dy) => {
      ctx.beginPath();
      ctx.roundRect(-sW / 2 + dx, -sH / 2 + dy, sW, sH, sH / 2);
    };
    // printed offset shadow
    pill(shadow, shadow);
    ctx.fillStyle = ink;
    ctx.fill();
    // sticker
    pill(0, 0);
    ctx.fillStyle = stickerFill;
    ctx.fill();
    ctx.lineWidth = border;
    ctx.strokeStyle = ink;
    ctx.stroke();
    ctx.font = fonts.sticker;
    ctx.fillStyle = stickerText;
    ctx.textAlign = 'center';
    ctx.fillText(text, 0, 0.34 * F - 0.03 * F);
    ctx.restore();
  }

  ctx.restore();
}
