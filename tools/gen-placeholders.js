// สร้างภาพ placeholder (SVG) ของแต่ละโปรเจกต์จาก data.js
// usage: node gen-placeholders.js <path/to/data.js> <outDir>
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const [, , dataPath, outDir] = process.argv;
if (!dataPath || !outDir) {
  console.error('usage: node gen-placeholders.js <data.js> <outDir>');
  process.exit(1);
}
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(dataPath, 'utf8'), ctx);
const { projects } = ctx.window.PORTFOLIO;
fs.mkdirSync(outDir, { recursive: true });

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SANS = "'Segoe UI', Inter, 'Helvetica Neue', Arial, sans-serif";
const MONO = "Consolas, 'JetBrains Mono', Menlo, monospace";

function makeRng(seed) {
  let h = 2166136261;
  for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
}

const W = 1320, H = 760; // window size
let A = '#7dd3fc';
let r = Math.random;

const R = (x, y, w, h, rx = 8, fill = '#fff', op = 1, extra = '') =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" rx="${rx}" fill="${fill}"${op < 1 ? ` fill-opacity="${op}"` : ''}${extra}/>`;
const card = (x, y, w, h, rx = 14) => R(x, y, w, h, rx, '#fff', 0.035, ' stroke="#fff" stroke-opacity="0.07"');
const bar = (x, y, w, h = 10, op = 0.14, fill = '#fff') => R(x, y, w, h, h / 2, fill, op);
const circle = (cx, cy, rad, fill, op = 1, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}"${op < 1 ? ` fill-opacity="${op}"` : ''}${extra}/>`;
const text = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${size}" fill="${fill}"${extra}>${esc(s)}</text>`;
const mono = (x, y, s, size, fill, extra = '') => `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" fill="${fill}"${extra}>${esc(s)}</text>`;
const STATUS = () => ['#34d399', '#fbbf24', A][Math.floor(r() * 3)];

function barcode(x, y, w, h, fill = '#0f172a') {
  let out = '', cx = x;
  while (cx < x + w) {
    const bw = 1.5 + Math.floor(r() * 3) * 1.5;
    if (r() > 0.35) out += R(cx, y, bw, h, 0, fill, 0.9);
    cx += bw + 1.5;
  }
  return out;
}

function sidebar(y0, active = 1) {
  let s = R(0, y0, 240, H - y0, 0, '#0a0d14', 1) + R(240, y0, 1, H - y0, 0, '#fff', 0.06);
  s += R(28, y0 + 28, 36, 36, 10, A, 0.9) + bar(76, y0 + 36, 110, 11, 0.35) + bar(76, y0 + 53, 70, 7, 0.12);
  for (let i = 0; i < 8; i++) {
    const y = y0 + 108 + i * 46;
    const on = i === active;
    if (on) s += R(16, y - 12, 208, 38, 10, A, 0.14);
    s += R(32, y - 2, 18, 18, 5, on ? A : '#fff', on ? 1 : 0.14);
    s += bar(62, y + 3, 80 + r() * 60, 9, on ? 0.55 : 0.13);
  }
  return s;
}
function pageHeader(x, y0, w, withBtn = true) {
  let s = bar(x, y0 + 34, 250, 18, 0.55) + bar(x, y0 + 64, 170, 9, 0.15);
  if (withBtn) s += R(x + w - 150, y0 + 30, 150, 42, 11, A, 0.92) + bar(x + w - 120, y0 + 47, 90, 8, 0.55, '#07090e');
  return s;
}
function polyline(points, stroke, width = 3, op = 1) {
  return `<polyline points="${points.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function series(x, y, w, h, n, smooth = 0.5) {
  const pts = [];
  let v = 0.3 + r() * 0.4;
  for (let i = 0; i < n; i++) {
    v = Math.min(0.92, Math.max(0.08, v + (r() - 0.45) * smooth));
    pts.push([x + (w / (n - 1)) * i, y + h - v * h]);
  }
  return pts;
}

/* ───────────── web layouts ───────────── */
const WEB = {
  dashboard(y0) {
    let s = sidebar(y0);
    const x = 270, w = 1020;
    s += pageHeader(x, y0, w);
    const cw = (w - 60) / 4;
    for (let i = 0; i < 4; i++) {
      const cx = x + i * (cw + 20), cy = y0 + 110;
      s += card(cx, cy, cw, 110) + bar(cx + 20, cy + 24, 90, 9, 0.18) + bar(cx + 20, cy + 50, 110 + r() * 30, 22, 0.6) + bar(cx + 20, cy + 86, 50 + r() * 30, 7, 0.7, i === 2 ? '#34d399' : A);
    }
    const chY = y0 + 245, chH = H - chY - 30;
    s += card(x, chY, 660, chH) + bar(x + 24, chY + 26, 160, 11, 0.4);
    const n = 14, bw = 26, gap = (660 - 48 - n * bw) / (n - 1), base = chY + chH - 34;
    const tops = [];
    for (let i = 0; i < n; i++) {
      const bh = (0.25 + r() * 0.65) * (chH - 110);
      const bx = x + 24 + i * (bw + gap);
      s += R(bx, base - bh, bw, bh, 6, A, 0.22) + R(bx, base - bh, bw, 6, 3, A, 0.9);
      tops.push([bx + bw / 2, base - bh - 18]);
    }
    s += polyline(tops, '#e2e8f0', 2, 0.35);
    const sx = 950, sw = 340, cx = sx + sw / 2, cy = chY + 150, rad = 78, C = 2 * Math.PI * rad;
    s += card(sx, chY, sw, chH) + bar(sx + 24, chY + 26, 120, 11, 0.4);
    s += `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="#fff" stroke-opacity="0.08" stroke-width="22"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="${A}" stroke-width="22" stroke-dasharray="${(C * 0.64).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="round"/>`;
    s += bar(cx - 36, cy - 10, 72, 18, 0.6);
    for (let i = 0; i < 3; i++) {
      const ry = chY + 268 + i * 38;
      s += circle(sx + 34, ry + 5, 6, [A, '#a78bfa', '#34d399'][i]) + bar(sx + 52, ry, 120 + r() * 60, 10, 0.18) + bar(sx + sw - 70, ry, 44, 10, 0.3);
    }
    return s;
  },
  table(y0) {
    let s = sidebar(y0, 2);
    const x = 270, w = 1020;
    s += pageHeader(x, y0, w);
    s += R(x, y0 + 100, 360, 44, 12, '#fff', 0.04, ' stroke="#fff" stroke-opacity="0.08"') + bar(x + 40, y0 + 117, 140, 9, 0.15) + circle(x + 22, y0 + 122, 7, 'none', 1, ' stroke="#fff" stroke-opacity="0.3" stroke-width="2"');
    ['', '', ''].forEach((_, i) => {
      s += R(x + 380 + i * 104, y0 + 106, 94, 32, 16, i === 0 ? A : '#fff', i === 0 ? 0.18 : 0.05) + bar(x + 400 + i * 104, y0 + 118, 54, 8, i === 0 ? 0.6 : 0.2, i === 0 ? A : '#fff');
    });
    const ty = y0 + 168;
    s += R(x, ty, w, 44, 10, '#fff', 0.05);
    const cols = [x + 64, x + 300, x + 520, x + 700, x + 880];
    cols.forEach((c) => (s += bar(c, ty + 17, 70, 9, 0.28)));
    for (let i = 0; i < 9; i++) {
      const y = ty + 54 + i * 52;
      if (y + 40 > H - 10) break;
      s += R(x, y + 46, w, 1, 0, '#fff', 0.06);
      s += circle(x + 30, y + 22, 14, A, 0.22) + bar(cols[0], y + 12, 130 + r() * 70, 10, 0.4) + bar(cols[0], y + 28, 80, 7, 0.12);
      s += bar(cols[1], y + 17, 90 + r() * 70, 9, 0.18) + bar(cols[2], y + 17, 60 + r() * 50, 9, 0.18) + bar(cols[3], y + 17, 70, 9, 0.18);
      const c = STATUS();
      s += R(cols[4], y + 10, 96, 26, 13, c, 0.16) + bar(cols[4] + 18, y + 19, 60, 8, 0.8, c);
    }
    return s;
  },
  form(y0) {
    let s = sidebar(y0, 3);
    const x = 270;
    s += pageHeader(x, y0, 1020, false);
    s += card(x, y0 + 100, 560, H - y0 - 130);
    for (let i = 0; i < 6; i++) {
      const fy = y0 + 132 + i * 78;
      const half = i === 1 || i === 2;
      s += bar(x + 28, fy, 110, 9, 0.3) + R(x + 28, fy + 18, half ? 240 : 504, 40, 10, '#fff', 0.04, ' stroke="#fff" stroke-opacity="0.09"');
      if (half) s += bar(x + 292, fy, 110, 9, 0.3) + R(x + 292, fy + 18, 240, 40, 10, '#fff', 0.04, ' stroke="#fff" stroke-opacity="0.09"');
    }
    s += R(x + 28, H - 92, 180, 44, 11, A, 0.92);
    const px = x + 590, pw = 430, py = y0 + 100, ph = H - y0 - 130;
    s += R(px, py, pw, ph, 14, '#e2e8f0', 0.95) + R(px, py, pw, 10, 5, A, 1);
    s += bar(px + 30, py + 40, 200, 14, 0.75, '#0f172a') + bar(px + 30, py + 66, 140, 8, 0.35, '#0f172a');
    for (let i = 0; i < 10; i++) s += bar(px + 30, py + 110 + i * 30, 120 + r() * 240, 8, 0.25, '#0f172a');
    return s;
  },
  monitor(y0) {
    let s = '';
    const x = 30, w = W - 60;
    s += bar(x, y0 + 30, 260, 18, 0.55) + R(w - 120, y0 + 24, 150, 40, 11, '#fff', 0.05, ' stroke="#fff" stroke-opacity="0.1"') + circle(w - 96, y0 + 44, 6, '#34d399');
    const kw = (w - 60) / 4;
    ['#34d399', '#fbbf24', '#f87171', A].forEach((c, i) => {
      const kx = x + i * (kw + 20), ky = y0 + 84;
      s += card(kx, ky, kw, 88) + circle(kx + 30, ky + 44, 14, c, 0.2) + circle(kx + 30, ky + 44, 6, c) + bar(kx + 60, ky + 28, 90, 9, 0.2) + bar(kx + 60, ky + 48, 120, 18, 0.55);
    });
    const cols = 6, tw = (w - (cols - 1) * 16) / cols, th = 108;
    for (let row = 0; row < 3; row++) {
      for (let c = 0; c < cols; c++) {
        const tx = x + c * (tw + 16), ty = y0 + 196 + row * (th + 16);
        const v = r(), col = v > 0.9 ? '#f87171' : v > 0.78 ? '#fbbf24' : '#34d399';
        s += card(tx, ty, tw, th, 12) + circle(tx + 22, ty + 24, 6, col) + bar(tx + 38, ty + 19, 70 + r() * 40, 10, 0.35) + bar(tx + 18, ty + 52, tw - 60, 8, 0.12);
        s += polyline(series(tx + 18, ty + 66, tw - 36, 28, 9, 0.6), col, 2, 0.7);
      }
    }
    const ly = y0 + 196 + 3 * (th + 16), lh = H - ly - 24;
    if (lh > 60) {
      s += card(x, ly, w, lh);
      const pts = series(x + 24, ly + 18, w - 48, lh - 36, 40, 0.35);
      s += `<polygon points="${[...pts, [x + w - 24, ly + lh - 18], [x + 24, ly + lh - 18]].map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="${A}" fill-opacity="0.12"/>`;
      s += polyline(pts, A, 2.5);
    }
    return s;
  },
  chart(y0) {
    let s = sidebar(y0, 1);
    const x = 270, w = 1020;
    s += card(x, y0 + 28, w, 100) + circle(x + 60, y0 + 78, 30, A, 0.25) + bar(x + 108, y0 + 58, 220, 16, 0.6) + bar(x + 108, y0 + 86, 320, 9, 0.18);
    [0, 1, 2].forEach((i) => (s += R(x + w - 360 + i * 112, y0 + 62, 100, 30, 15, [A, '#a78bfa', '#34d399'][i], 0.16)));
    const cw = (w - 20) / 2, cy = y0 + 150, ch = 290;
    [A, '#a78bfa'].forEach((c, i) => {
      const cx = x + i * (cw + 20);
      s += card(cx, cy, cw, ch) + bar(cx + 24, cy + 24, 120, 11, 0.4) + bar(cx + cw - 90, cy + 24, 66, 11, 0.5, c);
      for (let g = 0; g < 4; g++) s += R(cx + 24, cy + 80 + g * 48, cw - 48, 1, 0, '#fff', 0.06);
      const pts = series(cx + 30, cy + 70, cw - 60, ch - 110, 10, 0.4);
      s += polyline(pts, c, 3);
      pts.forEach((p) => (s += circle(p[0], p[1], 4.5, '#0b0e15', 1, ` stroke="${c}" stroke-width="2.5"`)));
    });
    const ly = cy + ch + 20, lh = H - ly - 26;
    s += card(x, ly, w, lh) + R(x + 40, ly + 26, 2, lh - 52, 1, '#fff', 0.1);
    for (let i = 0; i < 3; i++) {
      const ry = ly + 34 + i * 44;
      if (ry > ly + lh - 30) break;
      s += circle(x + 41, ry + 6, 7, A) + bar(x + 66, ry, 110, 11, 0.4) + bar(x + 196, ry, 300 + r() * 200, 11, 0.14);
    }
    return s;
  },
  website(y0) {
    let s = '';
    const x = 0;
    s += R(x, y0, W, 70, 0, '#0a0d14', 1) + R(40, y0 + 22, 30, 30, 8, A, 0.95) + bar(80, y0 + 30, 120, 13, 0.4);
    for (let i = 0; i < 5; i++) s += bar(520 + i * 110, y0 + 32, 70, 9, 0.22);
    s += R(W - 180, y0 + 18, 140, 36, 18, A, 0.95);
    const hy = y0 + 70, hh = 380;
    s += `<rect x="0" y="${hy}" width="${W}" height="${hh}" fill="url(#hero)"/>`;
    s += bar(70, hy + 90, 460, 34, 0.9) + bar(70, hy + 140, 360, 34, 0.9) + bar(70, hy + 200, 420, 11, 0.3) + bar(70, hy + 222, 340, 11, 0.3);
    s += R(70, hy + 268, 170, 48, 24, '#fff', 0.95) + R(256, hy + 268, 150, 48, 24, '#fff', 0.08, ' stroke="#fff" stroke-opacity="0.3"');
    s += R(760, hy + 50, 490, 290, 22, '#fff', 0.06, ' stroke="#fff" stroke-opacity="0.12"');
    s += circle(1005, hy + 195, 70, A, 0.25) + circle(1005, hy + 195, 36, A, 0.5);
    const cy = hy + hh + 34, cw = (W - 140 - 40) / 3;
    for (let i = 0; i < 3; i++) {
      const cx = 70 + i * (cw + 20);
      s += card(cx, cy, cw, H - cy - 30) + R(cx + 22, cy + 22, 44, 44, 12, A, 0.2) + bar(cx + 22, cy + 84, 170, 13, 0.5) + bar(cx + 22, cy + 108, cw - 60, 8, 0.14);
    }
    return s;
  },
  rack(y0) {
    let s = '';
    const x = 30, w = W - 60;
    s += bar(x, y0 + 30, 220, 18, 0.55);
    const legend = [[A, 'Occupied'], ['#94a3b8', 'Vacant'], ['#fbbf24', 'Cleaning'], ['#a78bfa', 'Booked']];
    legend.forEach(([c, label], i) => {
      const lx = x + w - 520 + i * 130;
      s += circle(lx, y0 + 40, 6, c) + text(lx + 14, y0 + 45, label, 14, '#94a3b8');
    });
    const cols = 8, rows = 4, gap = 14;
    const cw = (w - (cols - 1) * gap) / cols, ch = (H - y0 - 110 - (rows - 1) * gap) / rows;
    for (let row = 0; row < rows; row++) {
      for (let c = 0; c < cols; c++) {
        const v = r();
        const col = v < 0.48 ? A : v < 0.74 ? '#94a3b8' : v < 0.88 ? '#fbbf24' : '#a78bfa';
        const vacant = col === '#94a3b8';
        const rx = x + c * (cw + gap), ry = y0 + 80 + row * (ch + gap);
        s += R(rx, ry, cw, ch, 12, col, vacant ? 0.05 : 0.15, ` stroke="${col}" stroke-opacity="${vacant ? 0.2 : 0.45}"`);
        s += mono(rx + 16, ry + 32, `${4 - row}${String(c + 1).padStart(2, '0')}`, 20, '#e2e8f0', ' font-weight="600"');
        if (!vacant) s += bar(rx + 16, ry + ch - 30, cw * (0.4 + r() * 0.35), 8, 0.4);
      }
    }
    return s;
  },
  label(y0) {
    let s = sidebar(y0, 1);
    const x = 270;
    s += card(x, y0 + 30, 420, H - y0 - 60) + bar(x + 24, y0 + 56, 140, 12, 0.45);
    for (let i = 0; i < 8; i++) {
      const ry = y0 + 92 + i * 60;
      if (ry > H - 80) break;
      s += R(x + 16, ry, 388, 48, 10, i === 1 ? A : '#fff', i === 1 ? 0.12 : 0.025) + circle(x + 42, ry + 24, 10, A, 0.3) + bar(x + 64, ry + 14, 140 + r() * 100, 10, 0.4) + bar(x + 64, ry + 30, 90, 7, 0.14);
    }
    const lx = x + 450, lw = 270, lh = 150;
    for (let i = 0; i < 6; i++) {
      const cx = lx + (i % 2) * (lw + 24), cy = y0 + 30 + Math.floor(i / 2) * (lh + 24);
      s += R(cx, cy, lw, lh, 10, '#f8fafc', 0.96) + R(cx, cy, lw, 8, 4, A, 1);
      s += bar(cx + 18, cy + 26, 150, 12, 0.8, '#0f172a') + bar(cx + 18, cy + 48, 210, 8, 0.4, '#0f172a') + bar(cx + 18, cy + 64, 180, 8, 0.4, '#0f172a');
      s += bar(cx + 18, cy + 86, 120, 8, 0.25, '#0f172a') + R(cx + 18, cy + 110, 64, 22, 6, A, 0.25) + barcode(cx + 130, cy + 106, 120, 30);
    }
    return s;
  },
  certificate(y0) {
    let s = '';
    s += card(30, y0 + 30, 200, H - y0 - 60);
    for (let i = 0; i < 4; i++) {
      const ty = y0 + 54 + i * 130;
      s += R(50, ty, 160, 106, 8, '#e2e8f0', i === 0 ? 0.95 : 0.35, i === 0 ? ` stroke="${A}" stroke-width="3"` : '') + R(62, ty + 12, 136, 82, 4, 'none', 1, ` stroke="${A}" stroke-opacity="0.6"`);
    }
    const cx = 270, cw = 780, cy = y0 + 46, ch = 560;
    s += R(cx, cy, cw, ch, 6, '#f8fafc', 0.97) + R(cx + 18, cy + 18, cw - 36, ch - 36, 4, 'none', 1, ` stroke="${A}" stroke-width="4"`) + R(cx + 28, cy + 28, cw - 56, ch - 56, 2, 'none', 1, ` stroke="${A}" stroke-opacity="0.5"`);
    s += circle(cx + cw / 2 - 34, cy + 86, 26, A, 0.35) + circle(cx + cw / 2 + 34, cy + 86, 26, A, 0.2);
    s += bar(cx + cw / 2 - 170, cy + 140, 340, 20, 0.75, '#0f172a') + bar(cx + cw / 2 - 110, cy + 176, 220, 9, 0.35, '#0f172a');
    s += bar(cx + cw / 2 - 210, cy + 236, 420, 28, 0.85, A) + R(cx + cw / 2 - 240, cy + 282, 480, 2, 1, '#0f172a', 0.3);
    s += bar(cx + cw / 2 - 260, cy + 312, 520, 9, 0.3, '#0f172a') + bar(cx + cw / 2 - 200, cy + 332, 400, 9, 0.3, '#0f172a');
    for (let i = 0; i < 3; i++) {
      const sx = cx + 120 + i * 200;
      s += polyline([[sx, cy + 440], [sx + 30, cy + 420], [sx + 60, cy + 445], [sx + 95, cy + 418], [sx + 140, cy + 438]], '#1e3a8a', 2.5, 0.8);
      s += R(sx - 10, cy + 458, 160, 1.5, 0, '#0f172a', 0.4) + bar(sx + 10, cy + 472, 120, 8, 0.4, '#0f172a');
    }
    s += card(1080, y0 + 30, 210, H - y0 - 60);
    for (let i = 0; i < 6; i++) s += bar(1100, y0 + 60 + i * 64, 100, 8, 0.25) + R(1100, y0 + 76 + i * 64, 170, 30, 8, '#fff', 0.05, ' stroke="#fff" stroke-opacity="0.08"');
    s += R(1100, H - 86, 170, 42, 11, A, 0.92);
    return s;
  },
  viewer(y0) {
    let s = R(0, y0, 320, H - y0, 0, '#0a0d14', 1) + R(320, y0, 1, H - y0, 0, '#fff', 0.06);
    s += R(20, y0 + 22, 280, 42, 10, '#fff', 0.04, ' stroke="#fff" stroke-opacity="0.08"') + bar(40, y0 + 38, 120, 9, 0.18);
    for (let i = 0; i < 10; i++) {
      const ry = y0 + 84 + i * 58;
      if (ry > H - 50) break;
      s += R(16, ry, 288, 48, 10, i === 2 ? A : '#fff', i === 2 ? 0.13 : 0.02) + R(30, ry + 10, 22, 28, 4, i === 2 ? A : '#fff', i === 2 ? 0.8 : 0.18) + bar(64, ry + 13, 130 + r() * 60, 9, 0.35) + bar(64, ry + 29, 80, 7, 0.12);
    }
    s += R(321, y0, W - 321, 56, 0, '#fff', 0.02) + bar(350, y0 + 22, 200, 11, 0.35);
    for (let i = 0; i < 4; i++) s += R(W - 200 + i * 44, y0 + 12, 34, 32, 8, '#fff', 0.05);
    const px = 560, pw = 520;
    s += R(px, y0 + 80, pw, H - y0 - 100, 4, '#f1f5f9', 0.96);
    s += bar(px + 40, y0 + 120, 220, 16, 0.7, '#0f172a') + R(px + pw - 120, y0 + 112, 80, 80, 6, A, 0.2);
    for (let i = 0; i < 13; i++) s += bar(px + 40, y0 + 220 + i * 30, 200 + r() * 240, 8, 0.25, '#0f172a');
    return s;
  },
  calendar(y0) {
    let s = sidebar(y0, 2);
    const x = 270, w = 1020;
    s += pageHeader(x, y0, w);
    const cols = 7, gap = 8, cw = (w - (cols - 1) * gap) / cols;
    for (let c = 0; c < cols; c++) s += bar(x + c * (cw + gap) + 12, y0 + 106, 40, 9, 0.3);
    const rows = 5, ch = (H - y0 - 160 - (rows - 1) * gap) / rows;
    const colors = [A, '#a78bfa', '#34d399', '#fbbf24'];
    let d = 1;
    for (let row = 0; row < rows; row++) {
      for (let c = 0; c < cols; c++) {
        const cx = x + c * (cw + gap), cy = y0 + 130 + row * (ch + gap);
        s += R(cx, cy, cw, ch, 10, '#fff', 0.03, ' stroke="#fff" stroke-opacity="0.06"') + mono(cx + 12, cy + 22, String(d++), 13, '#94a3b8');
        const n = Math.floor(r() * 3) + (c > 4 ? 0 : 1);
        for (let k = 0; k < n && 32 + k * 20 < ch - 4; k++) {
          const col = colors[Math.floor(r() * colors.length)];
          s += R(cx + 10, cy + 32 + k * 20, cw - 20, 16, 5, col, 0.22) + bar(cx + 16, cy + 37 + k * 20, 40 + r() * 30, 6, 0.6, col);
        }
      }
    }
    return s;
  },
  portal(y0) {
    let s = R(0, y0, W, 64, 0, '#0a0d14', 1) + R(32, y0 + 18, 28, 28, 8, A, 0.95) + bar(72, y0 + 26, 140, 12, 0.4);
    for (let i = 0; i < 6; i++) s += bar(560 + i * 105, y0 + 28, 70, 9, 0.2);
    const by = y0 + 90;
    s += `<rect x="30" y="${by}" width="${W - 60}" height="150" rx="18" fill="url(#hero)"/>`;
    s += bar(70, by + 42, 380, 26, 0.9) + bar(70, by + 84, 300, 10, 0.35) + R(70, by + 104, 140, 30, 15, '#fff', 0.9);
    const gx = 30, gw = 840, cols = 4, gap = 16, tw = (gw - (cols - 1) * gap) / cols, th = 116;
    for (let i = 0; i < 8; i++) {
      const tx = gx + (i % cols) * (tw + gap), ty = by + 176 + Math.floor(i / cols) * (th + gap);
      const col = [A, '#a78bfa', '#34d399', '#fbbf24', '#f472b6', '#7dd3fc', '#c084fc', '#4ade80'][i];
      s += card(tx, ty, tw, th, 14) + R(tx + 20, ty + 20, 42, 42, 12, col, 0.22) + R(tx + 32, ty + 32, 18, 18, 5, col, 0.9) + bar(tx + 20, ty + 80, tw - 70, 10, 0.4);
    }
    const ax = gx + gw + 20, aw = W - 30 - ax, ay = by + 176, ah = H - ay - 26;
    s += card(ax, ay, aw, ah) + bar(ax + 22, ay + 24, 140, 12, 0.45);
    for (let i = 0; i < 5; i++) {
      const ry = ay + 64 + i * 46;
      if (ry > ay + ah - 36) break;
      s += R(ax + 22, ry, 34, 34, 8, A, 0.18) + bar(ax + 68, ry + 4, aw - 120, 9, 0.35) + bar(ax + 68, ry + 20, 90, 7, 0.12);
    }
    return s;
  }
};

/* ───────────── desktop layouts ───────────── */
const groupBox = (x, y, w, h, title = true) =>
  R(x, y, w, h, 8, '#fff', 0.025, ' stroke="#fff" stroke-opacity="0.1"') + (title ? R(x + 14, y - 7, 100, 14, 3, '#11151f', 1) + bar(x + 20, y - 4, 80, 8, 0.4) : '');
const button = (x, y, w, h, primary = false) =>
  R(x, y, w, h, 6, primary ? A : '#fff', primary ? 0.92 : 0.07, primary ? '' : ' stroke="#fff" stroke-opacity="0.12"') + bar(x + w / 2 - w * 0.25, y + h / 2 - 4, w * 0.5, 8, primary ? 0.6 : 0.35, primary ? '#07090e' : '#fff');
const input = (x, y, w, h = 32) => R(x, y, w, h, 5, '#000', 0.25, ' stroke="#fff" stroke-opacity="0.14"');
function grid(x, y, w, h, cols, rowH = 34, selected = 3) {
  let s = R(x, y, w, h, 6, '#000', 0.2, ' stroke="#fff" stroke-opacity="0.12"') + R(x, y, w, rowH, 6, '#fff', 0.07);
  const cw = w / cols;
  for (let c = 0; c < cols; c++) {
    s += bar(x + c * cw + 12, y + rowH / 2 - 4, cw * 0.5, 8, 0.4);
    if (c) s += R(x + c * cw, y, 1, h, 0, '#fff', 0.06);
  }
  const rows = Math.floor((h - rowH) / rowH);
  for (let i = 0; i < rows; i++) {
    const ry = y + rowH + i * rowH;
    if (i === selected) s += R(x + 1, ry, w - 2, rowH, 0, A, 0.18);
    else if (i % 2) s += R(x + 1, ry, w - 2, rowH, 0, '#fff', 0.02);
    for (let c = 0; c < cols; c++) s += bar(x + c * cw + 12, ry + rowH / 2 - 4, cw * (0.3 + r() * 0.45), 8, i === selected ? 0.6 : 0.2);
  }
  return s;
}
function statusBar(y, progress = 0) {
  let s = R(0, y, W, H - y, 0, '#0c0f16', 1) + R(0, y, W, 1, 0, '#fff', 0.08) + bar(18, y + 12, 160, 8, 0.3) + bar(200, y + 12, 120, 8, 0.15);
  if (progress) s += R(W - 300, y + 10, 270, 12, 6, '#fff', 0.08) + R(W - 300, y + 10, 270 * progress, 12, 6, A, 0.9);
  return s;
}

const DESKTOP = {
  'desktop-pos'(y0) {
    let s = '';
    s += groupBox(20, y0 + 30, 330, 250);
    s += bar(40, y0 + 62, 40, 8, 0.3) + input(40, y0 + 76, 200) + button(250, y0 + 76, 80, 32, true);
    for (let i = 0; i < 4; i++) s += bar(40, y0 + 134 + i * 34, 60, 8, 0.25) + bar(120, y0 + 134 + i * 34, 120 + r() * 70, 9, 0.5);
    s += groupBox(20, y0 + 306, 330, H - y0 - 340);
    for (let i = 0; i < 5; i++) s += button(40, y0 + 330 + i * 52, 290, 40, false);
    s += grid(370, y0 + 30, 600, H - y0 - 80, 5, 36, 2);
    s += groupBox(990, y0 + 30, 310, 200);
    s += bar(1010, y0 + 62, 90, 9, 0.35) + R(1010, y0 + 84, 270, 70, 8, A, 0.12, ` stroke="${A}" stroke-opacity="0.4"`) + bar(1100, y0 + 106, 160, 26, 0.9, A);
    s += bar(1010, y0 + 172, 80, 8, 0.3) + bar(1180, y0 + 172, 100, 9, 0.5) + bar(1010, y0 + 196, 80, 8, 0.3) + bar(1180, y0 + 196, 100, 9, 0.5);
    s += groupBox(990, y0 + 256, 310, H - y0 - 290);
    s += button(1010, y0 + 282, 270, 56, true) + button(1010, y0 + 350, 130, 46) + button(1150, y0 + 350, 130, 46) + button(1010, y0 + 408, 130, 46) + button(1150, y0 + 408, 130, 46);
    s += R(1010, y0 + 476, 120, 120, 8, '#f8fafc', 0.92);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if (r() > 0.5 || (i < 2 && j < 2) || (i > 4 && j < 2) || (i < 2 && j > 4)) s += R(1018 + i * 15, y0 + 484 + j * 15, 13, 13, 1, '#0f172a', 0.9);
    s += bar(1146, y0 + 500, 120, 9, 0.35) + bar(1146, y0 + 520, 90, 8, 0.2);
    s += statusBar(H - 34);
    return s;
  },
  'desktop-grid'(y0) {
    let s = R(0, y0, W, 58, 0, '#fff', 0.025) + R(0, y0 + 58, W, 1, 0, '#fff', 0.08);
    for (let i = 0; i < 5; i++) s += button(18 + i * 122, y0 + 12, 110, 34, i === 0);
    s += input(W - 360, y0 + 13, 220) + button(W - 128, y0 + 12, 110, 34);
    s += grid(18, y0 + 76, W - 36, H - y0 - 130, 7, 34, 4);
    s += statusBar(H - 36, 0.64);
    return s;
  },
  'desktop-scan'(y0) {
    let s = '';
    s += groupBox(20, y0 + 30, 340, 150);
    s += bar(40, y0 + 60, 70, 8, 0.3) + input(40, y0 + 74, 300) + button(40, y0 + 120, 145, 38) + button(195, y0 + 120, 145, 38);
    s += groupBox(20, y0 + 206, 340, 120);
    s += bar(40, y0 + 236, 40, 8, 0.3) + input(40, y0 + 250, 210) + button(260, y0 + 250, 80, 32, true) + bar(40, y0 + 298, 200, 9, 0.45);
    s += grid(20, y0 + 350, 340, H - y0 - 470, 2, 32, 1);
    s += button(20, H - 104, 340, 52, true);
    s += R(380, y0 + 30, W - 400, H - y0 - 70, 8, '#000', 0.25, ' stroke="#fff" stroke-opacity="0.1"');
    const px = 380 + (W - 400) / 2 - 230;
    s += R(px, y0 + 56, 460, H - y0 - 122, 3, '#f1f5f9', 0.95);
    s += bar(px + 36, y0 + 92, 200, 14, 0.7, '#0f172a') + R(px + 360, y0 + 84, 64, 64, 4, A, 0.25);
    for (let i = 0; i < 14; i++) s += bar(px + 36, y0 + 170 + i * 30, 180 + r() * 200, 8, 0.25, '#0f172a');
    s += statusBar(H - 32);
    return s;
  },
  'desktop-label'(y0) {
    let s = '';
    s += groupBox(20, y0 + 30, 420, 230);
    s += bar(40, y0 + 60, 40, 8, 0.3) + input(40, y0 + 74, 260) + button(310, y0 + 74, 110, 32, true);
    for (let i = 0; i < 3; i++) s += bar(40, y0 + 132 + i * 36, 60, 8, 0.25) + bar(120, y0 + 132 + i * 36, 140 + r() * 80, 9, 0.5);
    s += grid(20, y0 + 284, 420, H - y0 - 400, 3, 32, 0);
    s += button(20, H - 104, 200, 50, true) + button(240, H - 104, 200, 50);
    const lx = 470;
    for (let i = 0; i < 6; i++) {
      const cx = lx + (i % 2) * 410, cy = y0 + 30 + Math.floor(i / 2) * 200;
      s += R(cx, cy, 390, 176, 10, '#f8fafc', 0.96) + R(cx, cy, 8, 176, 4, A, 1);
      s += bar(cx + 26, cy + 26, 190, 13, 0.8, '#0f172a') + bar(cx + 26, cy + 52, 140, 9, 0.45, '#0f172a') + bar(cx + 26, cy + 70, 220, 9, 0.45, '#0f172a');
      s += R(cx + 26, cy + 96, 90, 26, 6, A, 0.25) + barcode(cx + 150, cy + 100, 210, 52);
    }
    s += statusBar(H - 32);
    return s;
  },
  'desktop-voucher'(y0) {
    let s = '';
    s += groupBox(20, y0 + 30, 400, 280);
    s += bar(40, y0 + 60, 40, 8, 0.3) + input(40, y0 + 74, 240) + button(290, y0 + 74, 110, 32, true);
    for (let i = 0; i < 3; i++) s += bar(40, y0 + 134 + i * 36, 70, 8, 0.25) + bar(130, y0 + 134 + i * 36, 120 + r() * 80, 9, 0.5);
    s += button(40, y0 + 246, 170, 44, true) + button(222, y0 + 246, 178, 44);
    s += groupBox(20, y0 + 336, 400, H - y0 - 380);
    s += bar(40, y0 + 366, 120, 9, 0.35) + bar(300, y0 + 366, 100, 18, 0.7, A) + bar(40, y0 + 400, 140, 9, 0.35) + bar(300, y0 + 400, 100, 9, 0.5);
    const vx = 450, vy = y0 + 30, vw = 400, vh = 280;
    s += R(vx, vy, vw, vh, 14, '#f8fafc', 0.97) + R(vx, vy, vw, 54, 14, A, 1) + R(vx, vy + 40, vw, 14, 0, A, 1);
    s += bar(vx + 24, vy + 20, 170, 14, 0.7, '#07090e');
    s += bar(vx + 24, vy + 84, 90, 8, 0.35, '#0f172a') + bar(vx + 24, vy + 102, 150, 16, 0.85, '#0f172a') + bar(vx + 24, vy + 140, 90, 8, 0.35, '#0f172a') + bar(vx + 24, vy + 158, 130, 16, 0.85, '#0f172a');
    s += bar(vx + 24, vy + 214, 200, 8, 0.3, '#0f172a') + bar(vx + 24, vy + 232, 160, 8, 0.3, '#0f172a');
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if (r() > 0.48 || (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5)) s += R(vx + 250 + i * 14, vy + 84 + j * 14, 12, 12, 1, '#0f172a', 0.9);
    s += grid(450, y0 + 334, W - 470, H - y0 - 380, 5, 32, 0);
    s += groupBox(870, y0 + 30, W - 890, 280);
    for (let i = 0; i < 4; i++) s += bar(890, y0 + 62 + i * 40, 90, 8, 0.3) + bar(1010, y0 + 62 + i * 40, 150 + r() * 60, 9, 0.5, i === 0 ? '#34d399' : '#fff');
    s += statusBar(H - 32);
    return s;
  }
};

/* ───────────── compose ───────────── */
function svgFor(p) {
  A = p.accent || '#7dd3fc';
  r = makeRng(p.id);
  const desktop = p.category === 'desktop';
  const chromeH = desktop ? 42 : 52;
  const layout = (desktop ? DESKTOP : WEB)[p.mock] || (desktop ? DESKTOP['desktop-grid'] : WEB.dashboard);

  let chrome;
  if (desktop) {
    chrome =
      R(0, 0, W, chromeH, 0, '#1a2030', 1) + R(0, chromeH, W, 1, 0, '#fff', 0.08) +
      R(16, 12, 18, 18, 4, A, 1) + text(46, 27, `${p.titleEn.split(' · ')[0]}  —  v1.0`, 14, '#94a3b8') +
      R(W - 132, 21, 14, 1.6, 0, '#94a3b8', 1) +
      R(W - 86, 14, 13, 13, 1.5, 'none', 1, ' stroke="#94a3b8" stroke-width="1.6"') +
      `<path d="M${W - 38} 14 l13 13 M${W - 25} 14 l-13 13" stroke="#94a3b8" stroke-width="1.6"/>`;
  } else {
    chrome =
      R(0, 0, W, chromeH, 0, '#121722', 1) + R(0, chromeH, W, 1, 0, '#fff', 0.07) +
      circle(26, 26, 6.5, '#ff5f57', 0.85) + circle(48, 26, 6.5, '#febc2e', 0.85) + circle(70, 26, 6.5, '#28c840', 0.85) +
      R(110, 14, 560, 24, 12, '#fff', 0.05) + mono(132, 31, `https://app.internal/${p.id}`, 13, '#64748b');
  }

  const catLabel = desktop ? 'WINDOWS DESKTOP APP' : 'WEB APPLICATION';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000" role="img" aria-label="${esc(p.titleEn)} — screenshot placeholder">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c111b"/><stop offset="1" stop-color="#05070b"/></linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.05" r="0.75"><stop offset="0" stop-color="${A}" stop-opacity="0.32"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient>
    <radialGradient id="glow2" cx="0.05" cy="1" r="0.7"><stop offset="0" stop-color="#818cf8" stop-opacity="0.14"/><stop offset="1" stop-color="#818cf8" stop-opacity="0"/></radialGradient>
    <linearGradient id="hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${A}" stop-opacity="0.55"/><stop offset="1" stop-color="#1e1b4b" stop-opacity="0.9"/></linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity="0.04"/></pattern>
    <clipPath id="win"><rect width="${W}" height="${H}" rx="22"/></clipPath>
  </defs>
  <rect width="1600" height="1000" fill="url(#bg)"/>
  <rect width="1600" height="1000" fill="url(#grid)"/>
  <rect width="1600" height="1000" fill="url(#glow)"/>
  <rect width="1600" height="1000" fill="url(#glow2)"/>
  ${mono(140, 76, catLabel, 15, A, ' letter-spacing="3"')}
  ${text(140, 118, p.titleEn, 34, '#f1f5f9', ' font-weight="600"')}
  <rect x="1150" y="82" width="310" height="40" rx="20" fill="#fff" fill-opacity="0.04" stroke="#fff" stroke-opacity="0.14"/>
  ${mono(1305, 107, 'SCREENSHOT PLACEHOLDER', 13, '#94a3b8', ' text-anchor="middle" letter-spacing="2"')}
  <g transform="translate(140 150)">
    <rect width="${W}" height="${H}" rx="22" fill="${desktop ? '#11151f' : '#0d1119'}"/>
    <g clip-path="url(#win)">
      ${chrome}
      ${layout(chromeH)}
    </g>
    <rect width="${W}" height="${H}" rx="22" fill="none" stroke="#fff" stroke-opacity="0.1"/>
  </g>
</svg>
`;
}

let n = 0;
for (const p of projects) {
  fs.writeFileSync(path.join(outDir, `${p.id}.svg`), svgFor(p), 'utf8');
  n++;
}
console.log(`generated ${n} placeholders → ${outDir}`);
