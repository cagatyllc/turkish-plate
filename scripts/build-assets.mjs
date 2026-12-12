/**
 * turkish-plate
 * Copyright (c) 2026 Çağatay Lüleci (cagatyllc)
 * Licensed under the MIT License. See LICENSE in the project root.
 *
 * Generates the SVG images used in the README. Everything is drawn in code
 * so the pictures stay sharp and easy to tweak.
 *
 *   node scripts/build-assets.mjs
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "assets");
mkdirSync(OUT, { recursive: true });

// Same palette as my GitHub profile header.
const C = {
  violet: "#7F7FD5",
  blue: "#86A8E7",
  mint: "#91EAE4",
  bg: "#0d1117",
  bg2: "#161b2e",
  panel: "#11182a",
  line: "#2a3350",
  text: "#e6edf3",
  muted: "#8b98b8",
  green: "#7ee787",
  red: "#ff7b72",
  yellow: "#f2cc60",
  trBlue: "#003399",
};

const MONO = `ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace`;
const SANS = `-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif`;
const PLATE_FONT = `'DIN Alternate', 'Arial Narrow', Arial, Helvetica, sans-serif`;

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A Turkish plate drawn at (x, y). Width sets the scale, height follows. */
function plate(x, y, w, text, { shadow = true, id = "p" } = {}) {
  const h = w * (110 / 520);
  const band = w * 0.085;
  const r = h * 0.09;
  const fs = h * 0.62;
  const textX = x + band + (w - band) / 2;
  const textW = (w - band) * 0.84;
  return `
  <g${shadow ? ` filter="url(#shadow-${id})"` : ""}>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#ffffff"/>
    <rect x="${x + h * 0.04}" y="${y + h * 0.04}" width="${w - h * 0.08}" height="${h * 0.92}" rx="${r * 0.8}" fill="none" stroke="#111" stroke-width="${Math.max(1.5, h * 0.025)}"/>
    <path d="M${x + h * 0.04 + r * 0.8} ${y + h * 0.04} H${x + band} V${y + h * 0.96} H${x + h * 0.04 + r * 0.8} a${r * 0.8} ${r * 0.8} 0 0 1 -${r * 0.8} -${r * 0.8} V${y + h * 0.04 + r * 0.8} a${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.8} -${r * 0.8} Z" fill="${C.trBlue}"/>
    <text x="${x + h * 0.04 + (band - h * 0.04) / 2}" y="${y + h * 0.82}" font-family="${SANS}" font-weight="700" font-size="${h * 0.2}" fill="#fff" text-anchor="middle">TR</text>
    <text x="${textX}" y="${y + h * 0.73}" font-family="${PLATE_FONT}" font-weight="700" font-size="${fs}" fill="#111" text-anchor="middle" textLength="${textW}" lengthAdjust="spacingAndGlyphs">${esc(text)}</text>
  </g>`;
}

const shadowDef = (id, blur = 10, opacity = 0.45) => `
    <filter id="shadow-${id}" x="-20%" y="-30%" width="140%" height="170%">
      <feDropShadow dx="0" dy="${blur / 2}" stdDeviation="${blur}" flood-color="#000" flood-opacity="${opacity}"/>
    </filter>`;

function write(name, svg) {
  writeFileSync(join(OUT, name), svg.trim() + "\n");
  console.log("wrote assets/" + name);
}

// ---------------------------------------------------------------- banner
write(
  "banner.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="340" viewBox="0 0 1280 340">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.bg}"/>
      <stop offset="1" stop-color="${C.bg2}"/>
    </linearGradient>
    <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.violet}"/>
      <stop offset="0.5" stop-color="${C.blue}"/>
      <stop offset="1" stop-color="${C.mint}"/>
    </linearGradient>
    <linearGradient id="title" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.blue}"/>
      <stop offset="1" stop-color="${C.mint}"/>
    </linearGradient>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="${C.line}"/>
    </pattern>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${C.blue}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${C.blue}" stop-opacity="0"/>
    </radialGradient>
    ${shadowDef("banner", 14, 0.55)}
  </defs>
  <rect width="1280" height="340" rx="18" fill="url(#bg)"/>
  <rect width="1280" height="340" rx="18" fill="url(#dots)" opacity="0.6"/>
  <path d="M0 290 C 220 240, 420 330, 640 285 S 1060 240, 1280 290 V340 H0 Z" fill="url(#wave)" opacity="0.18"/>
  <path d="M0 310 C 260 270, 470 345, 700 305 S 1080 275, 1280 312 V340 H0 Z" fill="url(#wave)" opacity="0.35"/>

  <text x="80" y="128" font-family="${MONO}" font-size="20" fill="${C.muted}">npm i github:cagatyllc/turkish-plate</text>
  <text x="78" y="190" font-family="${SANS}" font-weight="800" font-size="64" fill="url(#title)">turkish-plate</text>
  <text x="80" y="234" font-family="${SANS}" font-size="24" fill="${C.text}">Validate, clean up and format Turkish licence plates.</text>
  <text x="80" y="266" font-family="${SANS}" font-size="18" fill="${C.muted}">81 provinces  •  6 plate layouts  •  TypeScript  •  zero dependencies</text>

  <ellipse cx="1010" cy="160" rx="260" ry="120" fill="url(#glow)"/>
  <g transform="rotate(-6 1010 160)">
    ${plate(800, 112, 420, "34 ABC 123", { id: "banner" })}
  </g>
</svg>`,
);

// ---------------------------------------------------------------- plate
write(
  "plate.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="150" viewBox="0 0 560 150">
  <defs>${shadowDef("p", 8, 0.35)}</defs>
  ${plate(20, 18, 520, "34 ABC 123")}
</svg>`,
);

// ---------------------------------------------------------------- normalize
{
  const inputs = [
    "34abc123",
    "34-ABC-123",
    "TR 34 abc 123",
    "  34   ABC  123 ",
    "34.abc.123",
  ];
  const rowH = 52;
  const top = 92;
  const h = top + (inputs.length - 1) * rowH + 52;
  const midY = top + ((inputs.length - 1) * rowH) / 2;
  const rows = inputs
    .map((s, i) => {
      const y = top + i * rowH;
      return `
    <rect x="40" y="${y - 30}" width="330" height="42" rx="10" fill="${C.panel}" stroke="${C.line}"/>
    <text x="60" y="${y - 3}" font-family="${MONO}" font-size="20" fill="${C.yellow}" xml:space="preserve">"${esc(s)}"</text>
    <path d="M378 ${y - 9} C 470 ${y - 9}, 470 ${midY - 9}, 560 ${midY - 9}" fill="none" stroke="url(#arrow)" stroke-width="2" opacity="0.8"/>`;
    })
    .join("");
  write(
    "normalize.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${h}" viewBox="0 0 1000 ${h}">
  <defs>
    <!-- userSpaceOnUse so the straight middle line still gets a stroke -->
    <linearGradient id="arrow" gradientUnits="userSpaceOnUse" x1="378" y1="0" x2="560" y2="0">
      <stop offset="0" stop-color="${C.violet}"/>
      <stop offset="1" stop-color="${C.mint}"/>
    </linearGradient>
    <marker id="head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="${C.mint}"/>
    </marker>
    ${shadowDef("n", 10, 0.5)}
  </defs>
  <rect width="1000" height="${h}" rx="18" fill="${C.bg}"/>
  <text x="40" y="44" font-family="${SANS}" font-weight="700" font-size="20" fill="${C.text}">Whatever people type…</text>
  <text x="600" y="44" font-family="${SANS}" font-weight="700" font-size="20" fill="${C.text}">…one clean plate</text>
  ${rows}
  <path d="M560 ${midY - 9} H592" stroke="${C.mint}" stroke-width="2" marker-end="url(#head)"/>
  ${plate(604, midY - 54, 360, "34 ABC 123", { id: "n" })}
  <text x="784" y="${midY + 62}" font-family="${MONO}" font-size="17" fill="${C.green}" text-anchor="middle">İstanbul  ✓</text>
</svg>`,
  );
}

// ---------------------------------------------------------------- terminal demo
{
  const lines = [
    ["prompt", 'formatPlate("34abc123")'],
    ["str", "'34 ABC 123'"],
    ["prompt", 'formatPlate("tr-06-ab-1234")'],
    ["str", "'06 AB 1234'"],
    ["prompt", 'getPlateProvince("35 AB 123")'],
    ["str", "'İzmir'"],
    ["prompt", 'validatePlate("34 ÇA 123")'],
    ["err", "{ valid: false, error: 'INVALID_LETTER' }"],
    ["prompt", 'validatePlate("82 A 1234")'],
    ["err", "{ valid: false, error: 'UNKNOWN_PROVINCE' }"],
  ];
  const lh = 32;
  const top = 92;
  const h = top + (lines.length - 1) * lh + 40;
  const body = lines
    .map(([kind, text], i) => {
      const y = top + i * lh;
      if (kind === "prompt") {
        return `<text x="40" y="${y}" font-family="${MONO}" font-size="19" xml:space="preserve"><tspan fill="${C.mint}">&gt; </tspan><tspan fill="${C.text}">${esc(text)}</tspan></text>`;
      }
      const color = kind === "err" ? C.red : C.green;
      return `<text x="64" y="${y}" font-family="${MONO}" font-size="19" fill="${color}" xml:space="preserve">${esc(text)}</text>`;
    })
    .join("\n  ");
  write(
    "demo.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}">
  <rect width="900" height="${h}" rx="14" fill="${C.bg}" stroke="${C.line}"/>
  <path d="M0 14 a14 14 0 0 1 14 -14 H886 a14 14 0 0 1 14 14 V44 H0 Z" fill="${C.bg2}"/>
  <circle cx="26" cy="22" r="7" fill="#ff5f57"/>
  <circle cx="50" cy="22" r="7" fill="#febc2e"/>
  <circle cx="74" cy="22" r="7" fill="#28c840"/>
  <text x="450" y="28" font-family="${SANS}" font-size="14" fill="${C.muted}" text-anchor="middle">node — turkish-plate</text>
  ${body}
</svg>`,
  );
}

// ---------------------------------------------------------------- layouts
{
  const layouts = [
    ["99 X 9999", "06 A 1234"],
    ["99 X 99999", "34 T 12345"],
    ["99 XX 999", "35 AB 123"],
    ["99 XX 9999", "16 AB 1234"],
    ["99 XXX 99", "01 ABC 12"],
    ["99 XXX 999", "34 ABC 123"],
  ];
  const pw = 270;
  const cellW = 310;
  const cellH = 120;
  const w = 40 + cellW * 3;
  const h = 70 + cellH * 2 + 20;
  const cells = layouts
    .map(([layout, example], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 40 + col * cellW;
      const y = 70 + row * cellH;
      return `
  ${plate(x, y, pw, example, { id: "l" })}
  <text x="${x + pw / 2}" y="${y + 90}" font-family="${MONO}" font-size="16" fill="${C.blue}" text-anchor="middle">${layout}</text>`;
    })
    .join("");
  write(
    "layouts.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>${shadowDef("l", 6, 0.45)}</defs>
  <rect width="${w}" height="${h}" rx="18" fill="${C.bg}"/>
  <text x="40" y="42" font-family="${SANS}" font-weight="700" font-size="20" fill="${C.text}">The six standard layouts</text>
  <text x="${w - 40}" y="42" font-family="${SANS}" font-size="15" fill="${C.muted}" text-anchor="end">No Ç Ğ İ Ö Ş Ü Q W X in the letters</text>
  ${cells}
</svg>`,
  );
}
