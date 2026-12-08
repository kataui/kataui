/*
  Turns an OKLCH color into the three formats Kata UI shows: OKLCH · HSL · hex.
  Used by scripts/colors.ts (comments in colors.css) and by the preview page,
  so both always show the same numbers.
*/

export type Oklch = { l: number; c: number; h: number };

// OKLCH → sRGB (0–1 per channel), from Björn Ottosson's OKLab formulas.
export function toSrgb({ l, c, h }: Oklch): [number, number, number] {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const l1 = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m1 = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s1 = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l1 - 3.3077115913 * m1 + 0.2309699292 * s1,
    -1.2684380046 * l1 + 2.6097574011 * m1 - 0.3413193965 * s1,
    -0.0041960863 * l1 - 0.7034186147 * m1 + 1.707614701 * s1,
  ];
  const [r, g, bl] = linear.map((x) => {
    const v = Math.min(1, Math.max(0, x));
    return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  });
  return [r!, g!, bl!];
}

function round(x: number, digits: number): string {
  return String(Number(x.toFixed(digits)));
}

export function formatOklch({ l, c, h }: Oklch): string {
  return `oklch(${round(l, 4)} ${round(c, 4)} ${round(h, 2)})`;
}

export function formatHsl([r, g, b]: [number, number, number]): string {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const light = (max + min) / 2;
  const d = max - min;
  let hue = 0;
  let sat = 0;
  if (d > 0) {
    sat = d / (1 - Math.abs(2 * light - 1));
    if (max === r) hue = ((g - b) / d) % 6;
    else if (max === g) hue = (b - r) / d + 2;
    else hue = (r - g) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return `hsl(${Math.round(hue)} ${(sat * 100).toFixed(1)}% ${(light * 100).toFixed(1)}%)`;
}

export function formatHex(rgb: [number, number, number]): string {
  const hex = rgb.map((x) =>
    Math.round(x * 255)
      .toString(16)
      .padStart(2, "0"),
  );
  return `#${hex.join("").toUpperCase()}`;
}

/** All three formats, in Kata UI's order: OKLCH, HSL, hex. */
export function formatAll(color: Oklch): { oklch: string; hsl: string; hex: string } {
  const rgb = toSrgb(color);
  return { oklch: formatOklch(color), hsl: formatHsl(rgb), hex: formatHex(rgb) };
}
