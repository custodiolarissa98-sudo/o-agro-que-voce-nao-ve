// O AGRO QUE VOCÊ NÃO VÊ — Episódio 03: "O Despertar da Semente" (germinação e emergência da soja)
// Usa core.js. Início de cada cena em S (ajustado à narração do CapCut via cenas.json → window.SCENES).
KEY = new Set(['semente', 'soja', 'dias', 'terra', 'vida', 'água', 'metade', 'peso', 'incha', 'tegumento', 'embrião', 'desperta', 'enzimas', 'reservas', 'proteínas', 'óleo', 'cotilédones', 'energia', 'crescimento', 'radícula', 'gravidade', 'hipocótilo', 'gancho', 'solo', 'ponta', 'plântula', 'emerge', 'verdes', 'fotossíntese', 'folhas', 'umidade', 'temperatura', 'profundidade', 'emergência', 'uniforme', 'produtividade', 'nunca']);
const S = window.SCENES || [0, 7, 17.6, 29.4, 40.45, 51.2, 63.2, 70.4, 75];
const BD = [7, 10.6, 11.8, 11.05, 10.75, 12, 7.2, 4.6]; // durações de projeto; tudo escala com S
const A = (i, u) => S[i] + u * (S[i + 1] - S[i]) / BD[i];
const U = (i, t) => (t - S[i]) * BD[i] / (S[i + 1] - S[i]);
const TEND = S[8];
function blink(t, ph = 0) { const p = (t + ph) % 3.4; return p < .14 ? Math.abs(p - .07) / .07 : 1; }

// ---------- mundo do corte de solo ----------
const SURF = 800, J = [600, 1160], SRX = 62, SRY = 48;
function st(t) {
  return {
    moist: ss(A(1, 0), A(1, 4), t),
    swell: ss(A(1, 1.2), A(1, 9), t),
    awake: ss(A(1, 8.6), A(1, 9.3), t),
    rad: 380 * eio((t - A(3, .6)) / (A(3, 10.4) - A(3, .6))) + 130 * ss(S[4], S[6], t),
    L: 430 * eio((t - A(4, .3)) / (A(4, 10.2) - A(4, .3))) + 135 * eio((t - S[5]) / (A(5, 2.6) - S[5])),
    k: eio((t - A(5, 2.0)) / (A(5, 5.0) - A(5, 2.0))),
    coat: 1 - ss(A(5, 3.4), A(5, 3.7), t),
    open: eio((t - A(5, 4.3)) / (A(5, 7.5) - A(5, 4.3))),
    green: ss(A(5, 4.3), A(5, 8.5), t),
    leaf: eio((t - A(5, 7.3)) / (A(5, 11.5) - A(5, 7.3))),
  };
}
const SKYP = { dawn: ['#1f2d5c', '#5c4f84', '#e48a5c', '#ffcf86'], day: ['#3d7cc4', '#78b2e0', '#cfe8f2', '#fff2cf'], dusk: ['#24173e', '#64305e', '#cf566a', '#ffa24e'] };
function skyFill(pa, pb, k) { const g = ctx.createLinearGradient(0, 0, 0, H); for (let i = 0; i < 4; i++) g.addColorStop(i / 3, mixh(pa[i], pb[i], k)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function camT(c) { ctx.translate(540, 960); ctx.scale(c[2], c[2]); ctx.translate(-c[0], -c[1]); }
const ws = (x, y, c) => [540 + (x - c[0]) * c[2], 960 + (y - c[1]) * c[2]];

function rootPts(len, seed = 1, x0 = J[0], y0 = J[1], d0 = Math.PI / 2 - .9, dec = 55) {
  const pts = [[x0, y0]]; let x = x0, y = y0; const n = Math.max(1, Math.ceil(len / 6)), step = len / n;
  for (let i = 0; i < n; i++) { const s = i * step, d = Math.PI / 2 + (d0 - Math.PI / 2) * Math.exp(-s / dec) + Math.sin(s * .02 + seed) * .1; x += Math.cos(d) * step; y += Math.sin(d) * step; pts.push([x, y]); }
  return pts;
}
function strokeRoot(P, w0, w1) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const n = P.length;
  ctx.strokeStyle = 'rgba(60,38,18,.55)'; ctx.lineWidth = w0 + 4; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  for (let i = 1; i < n; i++) { ctx.strokeStyle = '#f2e8cc'; ctx.lineWidth = lerp(w0, w1, i / n); ctx.beginPath(); ctx.moveTo(P[i - 1][0], P[i - 1][1]); ctx.lineTo(P[i][0], P[i][1]); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,250,.6)'; ctx.lineWidth = w1 * .35; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0] - w1 * .25, p[1]) : ctx.moveTo(p[0] - w1 * .25, p[1])); ctx.stroke();
}
function drawRoot(s, t) {
  const len = s.rad; if (len < 1) return null; const P = rootPts(len), n = P.length;
  for (let q = 0; q < 6; q++) { const sp = 60 + q * 48, ll = Math.min(150 - q * 14, (len - sp - 170) * .7); if (ll <= 2) continue; const i = Math.min(n - 1, Math.round(sp / 6)), sd = q % 2 ? 1 : -1;
    const lp = rootPts(ll, q + 3, P[i][0], P[i][1], Math.PI / 2 + sd * 1.25, 150); strokeRoot(lp, 5, 3); }
  strokeRoot(P, 14, 8);
  const hk = ss(110, 210, len);
  if (hk > 0) { ctx.strokeStyle = 'rgba(255,250,235,.75)'; ctx.lineWidth = 1.4; ctx.beginPath();
    for (let i = 0; i < n - 1; i++) { const dt = len - i * 6; if (dt < 28 || dt > 200) continue; const f = Math.sin(Math.PI * (dt - 28) / 172) * hk, [x, y] = P[i], a = Math.atan2(P[i + 1][1] - y, P[i + 1][0] - x);
      for (const sd of [-1, 1]) { const h = (9 + hash(i, sd + 5) * 17) * f, b = a + sd * (Math.PI / 2 - .45); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(b) * h, y + Math.sin(b) * h); } } ctx.stroke(); }
  const [tx, ty] = P[n - 1]; glow(GOLD, tx, ty, 30, .55); ctx.fillStyle = '#e6c27e'; ctx.beginPath(); ctx.arc(tx, ty + 1, 6.5, 0, 7); ctx.fill();
  return P;
}
function hypoPts(s) {
  const L = s.L, Lh = Math.min(L, 125), B = Math.PI * (1 - s.k) * ss(15, 140, L);
  const pts = [[J[0], J[1]]]; let x = J[0], y = J[1], d = -Math.PI / 2 - .12; const n = Math.max(1, Math.ceil(L / 5)), step = L / n;
  for (let i = 0; i < n; i++) { if (i * step > L - Lh) d += B / Lh * step; x += Math.cos(d) * step; y += Math.sin(d) * step; pts.push([x, y]); }
  return { pts, d, dir: d - Math.PI / 2 * (1 - ss(0, 110, L)) };
}
function drawHypo(h, s) {
  if (s.L < 2) return; const P = h.pts; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); };
  ctx.strokeStyle = 'rgba(60,38,18,.55)'; ctx.lineWidth = 21; path(); ctx.stroke();
  ctx.strokeStyle = mix('#efe4bf', '#8fc64e', s.green); ctx.lineWidth = 17; path(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,245,.55)'; ctx.lineWidth = 5; ctx.save(); ctx.translate(-4, 0); path(); ctx.stroke(); ctx.restore();
}
function face(x, y, r, aw, t, a) {
  ctx.save(); ctx.globalAlpha *= a; const er = r * .2, bl = Math.max(.07, lerp(.07, 1, aw) * (aw > .5 ? blink(t, .7) : 1));
  for (const sd of [-1, 1]) { const ex = x + sd * r * .34, ey = y - r * .08;
    ctx.fillStyle = 'rgba(255,130,110,.35)'; ctx.beginPath(); ctx.ellipse(x + sd * r * .55, y + r * .2, r * .13, r * .08, 0, 0, 7); ctx.fill();
    if (bl < .25) { ctx.strokeStyle = 'rgba(90,55,15,.9)'; ctx.lineWidth = r * .05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex, ey - er * .3, er * .75, .35, Math.PI - .35); ctx.stroke(); continue; }
    ctx.save(); ctx.translate(ex, ey); ctx.scale(1, bl); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, 0, er * .82, er * 1.05, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#2a1a05'; ctx.beginPath(); ctx.ellipse(0, er * .1, er * .5, er * .62, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-er * .18, -er * .14, er * .18, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = 'rgba(90,55,15,.85)'; ctx.lineWidth = r * .045; ctx.lineCap = 'round'; const mw = r * .14; ctx.beginPath(); ctx.moveTo(x - mw, y + r * .22); ctx.quadraticCurveTo(x, y + r * .22 + aw * mw * .9, x + mw, y + r * .22); ctx.stroke();
  ctx.restore();
}
function seedBody(x, y, dir, s, t, eyes = 1) {
  const sw = 1 + .2 * s.swell, rx = SRX * sw, ry = SRY * sw, op = s.open, g = s.green;
  ctx.save(); ctx.translate(x, y); ctx.rotate(dir);
  if (s.coat < .99 || op > 0) for (const sd of [-1, 1]) {
    ctx.save(); ctx.rotate(sd * op * 1.0); const e = 1 + .15 * op, cy0 = sd * ry * e * .5 * (1 - op), ry2 = ry * e * lerp(.5, .55, op);
    ctx.beginPath(); ctx.ellipse(rx * e, cy0, rx * e, ry2, 0, 0, 7);
    const gr = ctx.createLinearGradient(0, cy0 - ry2, 0, cy0 + ry2); gr.addColorStop(0, mixh('#f6e6b0', '#a6dc6a', g)); gr.addColorStop(1, mixh('#cfa553', '#3f8a26', g)); ctx.fillStyle = gr; ctx.fill();
    ctx.strokeStyle = mix('#8a6a30', '#2f6a1c', g); ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,250,220,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rx * e, cy0, rx * e * .8, ry2 * .6, 0, sd < 0 ? 3.5 : .4, sd < 0 ? 5.9 : 2.8); ctx.stroke();
    ctx.restore();
  }
  if (s.coat > .01) { ctx.globalAlpha *= s.coat; ctx.beginPath(); ctx.ellipse(rx, 0, rx, ry, 0, 0, 7);
    const gr = ctx.createRadialGradient(rx * .75, -ry * .45, 2, rx, 0, rx * 1.05); gr.addColorStop(0, '#fff2c4'); gr.addColorStop(.5, '#ecd08a'); gr.addColorStop(1, '#a9803c'); ctx.fillStyle = gr; ctx.fill();
    ctx.strokeStyle = 'rgba(110,75,30,.7)'; ctx.lineWidth = 2.5; ctx.stroke();
    const wr = Math.sin(Math.PI * s.swell) * .8; if (wr > .02) { ctx.save(); ctx.clip(); ctx.strokeStyle = `rgba(130,90,35,${wr * .55})`; ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) { const xi = rx * (.25 + i * .22); ctx.beginPath(); ctx.moveTo(xi, -ry); ctx.quadraticCurveTo(xi + Math.sin(i * 2.1) * 14, 0, xi + 6, ry); ctx.stroke(); } ctx.restore(); }
    ctx.fillStyle = '#4e2f14'; ctx.beginPath(); ctx.ellipse(rx * .62, -ry * .86, rx * .3, ry * .1, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(200,160,90,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(rx * .4, -ry * .86); ctx.lineTo(rx * .84, -ry * .86); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,240,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(rx, 0, rx * .86, ry * .8, 0, 3.6, 4.6); ctx.stroke(); }
  ctx.restore();
  const ea = eyes * (1 - op) * (1 - .0); if (ea > .02) { const cx = x + Math.cos(dir) * rx, cy = y + Math.sin(dir) * rx; face(cx, cy, ry, s.awake, t, ea); }
  return [x + Math.cos(dir) * rx, y + Math.sin(dir) * rx];
}
function leaves(x, y, dir, s, t) { // epicótilo + folhas unifolioladas
  const lf = s.leaf; if (lf <= 0.01) return null; const e = 46 * lf, ex = x + Math.cos(dir) * e, ey = y + Math.sin(dir) * e;
  ctx.strokeStyle = '#7cc045'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
  for (const sd of [-1, 1]) leaflet(ctx, ex, ey, 105 * lf, dir + sd * (.25 + .75 * lf) + Math.sin(t * 1.3 + sd) * .03, '#a8e468', '#3d8a24', 'rgba(255,240,170,.7)', .95);
  return [ex + Math.cos(dir + .7) * 60 * lf, ey + Math.sin(dir + .7) * 60 * lf];
}

const DROPS = []; { const r = rng(42); for (let i = 0; i < 38; i++) DROPS.push([r() * 6.283, 120 + r() * 420, r(), .16 + r() * .2, 3 + r() * 3]); }
function dropPos(i, t, cx, cy, rad) { const [a, r0, ph, sp, sz] = DROPS[i], c = (t * sp + ph) % 1, k = ss(0, 1, c); return [lerp(cx + Math.cos(a) * r0, cx + Math.cos(a) * rad, k), lerp(cy + Math.sin(a) * r0 * .8, cy + Math.sin(a) * rad, k), ss(0, .15, c) * (1 - ss(.85, 1, c)), sz]; }
function drops(t, cx, cy, rad, al, zs = 1) { if (al <= 0) return; for (let i = 0; i < DROPS.length; i++) { const [x, y, a, sz] = dropPos(i, t, cx, cy, rad); if (y < SURF + 12 || a <= 0) continue; glow(BLUE, x, y, sz * 3.2 * zs, .5 * a * al); ctx.fillStyle = `rgba(225,245,255,${.85 * a * al})`; ctx.beginPath(); ctx.arc(x, y, sz * zs, 0, 7); ctx.fill(); } }

const STRAW = []; { const r = rng(17); for (let i = 0; i < 46; i++) STRAW.push([-900 + r() * 2900, (r() - .5) * .5, 30 + r() * 70, r()]); }
function underground(t, cam, o = {}) {
  const s = o.s || st(t), z = cam[2]; skyFill(o.pa || SKYP.dawn, o.pb || SKYP.day, o.sky || 0);
  ctx.save(); camT(cam);
  const sun = o.sun || [900, SURF - 560]; glow(o.sunCol || ORANGE, sun[0], sun[1], 760, .5); glow(GOLD, sun[0], sun[1], 340, .8); glow(WHITE, sun[0], sun[1], 90, 1);
  const x0 = cam[0] - 560 / z - 60, x1 = cam[0] + 560 / z + 60;
  // plano do campo ao fundo
  let g = ctx.createLinearGradient(0, SURF - 170, 0, SURF); g.addColorStop(0, o.far || mixh('#b08a64', '#9a8a5a', o.sky || 0)); g.addColorStop(1, '#4e3520'); ctx.fillStyle = g; ctx.fillRect(x0, SURF - 170, x1 - x0, 175);
  ctx.strokeStyle = 'rgba(40,25,12,.35)'; for (let i = 1; i < 12; i++) { const yy = SURF - 170 + Math.pow(i / 12, 1.8) * 170; ctx.lineWidth = .5 + i * .35; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
  if (o.farPlants) { const r = rng(5); for (let i = 1; i < 12; i++) { const yy = SURF - 170 + Math.pow(i / 12, 1.8) * 170, sc = .12 + i * .045; for (let x = x0 - (x0 % 60); x < x1; x += 34 + 60 * (1 - i / 12)) { const im = o.farPlants[Math.floor(r() * o.farPlants.length)]; ctx.globalAlpha = .9; ctx.drawImage(im, x + r() * 20, yy - 300 * sc, 200 * sc, 300 * sc); } } ctx.globalAlpha = 1; }
  g = ctx.createLinearGradient(0, SURF - 200, 0, SURF - 90); g.addColorStop(0, 'rgba(255,215,160,.55)'); g.addColorStop(1, 'rgba(255,215,160,0)'); ctx.fillStyle = g; ctx.fillRect(x0, SURF - 200, x1 - x0, 110);
  // corte do solo
  ctx.fillStyle = PAT.sec; ctx.fillRect(x0, SURF, x1 - x0, 3200);
  g = ctx.createLinearGradient(0, SURF, 0, SURF + 1500); g.addColorStop(0, 'rgba(255,215,150,.10)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(x0, SURF, x1 - x0, 3200);
  if (s.moist > 0) { ctx.fillStyle = `rgba(14,28,44,${.3 * s.moist})`; ctx.fillRect(x0, SURF, x1 - x0, 3200); }
  // superfície + palhada
  ctx.fillStyle = '#3a2614'; ctx.beginPath(); ctx.moveTo(x0, SURF + 16); for (let x = x0; x <= x1; x += 10) ctx.lineTo(x, SURF + Math.sin(x * .05) * 3 + (hash(Math.floor(x / 10), 7) - .5) * 5); ctx.lineTo(x1, SURF + 16); ctx.fill();
  for (let x = Math.floor(x0 / 16) * 16; x <= x1; x += 16) { const h = hash(x / 16 | 0, 9), r = 3 + h * 8; ctx.fillStyle = h < .5 ? '#5e4126' : '#7a5834'; ctx.beginPath(); ctx.ellipse(x + h * 8, SURF - r * .4, r * 1.2, r, 0, 0, 7); ctx.fill(); }
  ctx.lineCap = 'round'; for (const [x, a, l, c] of STRAW) { if (x < x0 - 80 || x > x1) continue; ctx.strokeStyle = '#2e1e0e'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, SURF - 2); ctx.lineTo(x + Math.cos(a) * l, SURF - 2 + Math.sin(a) * l * .2); ctx.stroke(); ctx.strokeStyle = mix('#c9a860', '#e8cf8a', c); ctx.lineWidth = 5; ctx.stroke(); }
  o.pre && o.pre(s);
  if (o.drops) drops(t, ...o.drops, 1 / Math.sqrt(z));
  const P = drawRoot(s, t), h = hypoPts(s); drawHypo(h, s);
  const tip = h.pts[h.pts.length - 1];
  const lf = s.leaf > 0 ? leaves(tip[0], tip[1], h.dir, s, t) : null;
  const sc = seedBody(tip[0], tip[1], h.dir, s, t, o.eyes ?? 1);
  o.post && o.post(s, h, P, sc);
  ctx.restore();
  return { s, h, P, sc, lf, tip };
}
function zzz(t, x, y, a) { if (a <= .01) return; ctx.save(); ctx.font = '800 26px Nunito'; ctx.textAlign = 'center'; for (let i = 0; i < 3; i++) { const p = (t * .45 + i / 3) % 1; ctx.globalAlpha = a * Math.sin(p * Math.PI); ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 4; const s = .6 + p * .8; ctx.save(); ctx.translate(x + p * 40 + Math.sin(p * 9) * 6, y - p * 80); ctx.scale(s, s); ctx.strokeText('z', 0, 0); ctx.fillText('z', 0, 0); ctx.restore(); } ctx.restore(); }

// ---------- HUD ----------
function dayTag(t, t0, t1, txt) { LQ.push(['fn', () => { const a = ss(t0, t0 + .35, t) * (1 - ss(t1 - .35, t1, t)); if (a <= 0) return; const k = cl((t - t0) / .5), sc = 1 - Math.cos(k * Math.PI * 2.4) * Math.exp(-k * 5.5) * .4;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(540, 285); ctx.scale(sc, sc); ctx.font = '800 58px "Baloo 2"'; const w = ctx.measureText(txt).width + 130; rr(-w / 2, -46, w, 92, 46); ctx.fillStyle = 'rgba(7,17,13,.84)'; ctx.fill(); ctx.strokeStyle = '#ffd93b'; ctx.lineWidth = 4; ctx.stroke();
  const ix = -w / 2 + 54; glow(YEL, ix, 0, 50, .5); ctx.fillStyle = '#ffd93b'; ctx.beginPath(); ctx.arc(ix, 0, 13, 0, 7); ctx.fill(); ctx.strokeStyle = '#ffd93b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4 + t; ctx.beginPath(); ctx.moveTo(ix + Math.cos(q) * 19, Math.sin(q) * 19); ctx.lineTo(ix + Math.cos(q) * 26, Math.sin(q) * 26); ctx.stroke(); }
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 28, 4); ctx.restore(); }]); }
function LW(t, t0, t1, text, tx, ty, dx, dy, col) { const w = text.length * 20 + 80; L(t, t0, t1, text, tx, ty, cl(tx + dx, w / 2 + 24, W - w / 2 - 24), cl(ty + dy, 380, 1290), col); }

// ---------- cena 1: campo recém-plantado → mergulho no solo ----------
function scene1(t) { const u = U(0, t);
  if (u < 3.4) { const k = eio(u / 3.4); ctx.save(); const z = elerp(1, 2.4, ss(2.2, 3.4, u)); ctx.translate(540, 1500); ctx.scale(z, z); ctx.translate(-540, -1500);
    drawField(t, { pal: PAL.rise, dry: true, gap: .02, jit: .03, spr: SPR.row, cz: u * 1.4, camH: lerp(2.0, 1.3, k), camX: .25, hy: lerp(760, 690, k), sun: [760, lerp(700, 560, k)], sunCol: ORANGE, rows: 6, sp: .45, rs: .5, pw: .42, near: .6, far: 22 }); ctx.restore(); }
  let cam = [540, 900, .72]; if (u > 2.6) { const k = eio((u - 2.7) / 4.3); cam = [lerp(540, 530, k), lerp(900, 1165, k), elerp(.72, 2.1, k)]; }
  xfade(ss(2.7, 3.4, u), () => underground(t, cam, { sky: 0, post: (s, h, P, sc) => zzz(t, sc[0] + 50, sc[1] - 50, ss(3.6, 4.4, u)) }));
  pill(t, A(0, .2), A(0, 5.6), 'O AGRO QUE VOCÊ NÃO VÊ', 260);
  LQ.push(['big', A(0, 1.4), A(0, 6.9), ['O QUE ACONTECE', 'DEBAIXO DA TERRA?'], 410, [82, 92], ['#fff', '#ffd93b']]);
  const sp = ws(530, 1165, cam); LW(t, A(0, 4.4), A(0, 6.9), 'Semente de soja', sp[0] - 40, sp[1] + 40, -60, 230, '#ffd93b');
}
// ---------- cena 2: embebição ----------
function scene2(t) { const u = U(1, t), cam = [530, 1165, elerp(2.1, 3.2, eio(u / 3)) * (1 + .05 * ss(5, 10.6, u))];
  const sw = 1 + .2 * st(t).swell, rad = SRY * sw * 1.05;
  underground(t, cam, { sky: .08 * u / 10.6, drops: [528, 1168, rad, ss(0, 1.5, u) * (1 - ss(9.6, 10.6, u))], post: (s, h, P, sc) => { zzz(t, sc[0] + 50, sc[1] - 50, 1 - ss(7.5, 8.6, u)); if (u > 8.4) glow(WHITE, sc[0], sc[1], 140, .5 * Math.sin(cl((u - 8.4) / 1.6) * Math.PI)); } });
  const dp = dropPos(3, t, 528, 1168, rad), dps = ws(dp[0], dp[1], cam); LW(t, A(1, .9), A(1, 3.0), 'Água do solo', dps[0], dps[1], 0, -230, '#6ec3ff');
  LQ.push(['big', A(1, 3.0), A(1, 7.4), ['METADE DO PESO', 'EM ÁGUA!'], 400, [84, 104], ['#fff', '#ffd93b']]);
  const tp = ws(528, 1168 - SRY * sw, cam); LW(t, A(1, 4.8), A(1, 8.3), 'Tegumento', tp[0] - 60, tp[1] + 10, -80, 520);
  // medidor de água absorvida
  LQ.push(['fn', () => { const a = ss(A(1, 1.2), A(1, 1.7), t) * (1 - ss(A(1, 9.8), A(1, 10.4), t)); if (a <= 0) return; const f = ss(A(1, 1.5), A(1, 8.5), t), x = 965, y0 = 660, y1 = 1180;
    ctx.save(); ctx.globalAlpha = a; rr(x - 34, y0 - 10, 68, y1 - y0 + 20, 34); ctx.fillStyle = 'rgba(7,17,13,.8)'; ctx.fill(); ctx.strokeStyle = '#6ec3ff'; ctx.lineWidth = 3; ctx.stroke();
    const fy = lerp(y1, y0 + 6, f); ctx.save(); rr(x - 24, y0, 48, y1 - y0, 24); ctx.clip(); const g = ctx.createLinearGradient(0, fy, 0, y1); g.addColorStop(0, '#9fe0ff'); g.addColorStop(1, '#1f78c8'); ctx.fillStyle = g; ctx.fillRect(x - 30, fy, 60, y1 - fy);
    ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 6; i++) { const by = y1 - ((t * 60 + i * 97) % (y1 - fy + 1)); ctx.beginPath(); ctx.arc(x - 10 + (i % 3) * 10, by, 3, 0, 7); ctx.fill(); } ctx.restore();
    ctx.font = '800 34px Nunito'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; const pct = Math.round(f * 50) + '%';
    ctx.strokeText(pct, x, y0 - 50); ctx.fillStyle = '#9fe0ff'; ctx.fillText(pct, x, y0 - 50); ctx.font = '800 24px Nunito'; ctx.strokeText('ÁGUA', x, y1 + 46); ctx.fillStyle = '#fff'; ctx.fillText('ÁGUA', x, y1 + 46); ctx.restore(); }]);
}
// ---------- cena 3: dentro da semente (enzimas e reservas) ----------
const OV3 = { x: 540, y: 920, rx: 460, ry: 360 }, AX = [[150, 1010], [180, 905], [295, 880]];
const divY = x => 928 + Math.sin(x * .01) * 8;
function dSeg(x, y, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], k = cl(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - a[0] - dx * k, y - a[1] - dy * k); }
const CELLS = []; { const r = rng(8), dx = 52, dy = 45;
  for (let row = -9; row <= 9; row++) for (let col = -11; col <= 11; col++) { const x = OV3.x + col * dx + (row & 1) * dx / 2 + (r() - .5) * 6, y = OV3.y + row * dy + (r() - .5) * 6;
    if (((x - OV3.x) / (OV3.rx - 50)) ** 2 + ((y - OV3.y) / (OV3.ry - 50)) ** 2 > 1) continue; if (Math.abs(y - divY(x)) < 24) continue; if (Math.min(dSeg(x, y, AX[0], AX[1]), dSeg(x, y, AX[1], AX[2])) < 72) continue;
    const V = []; for (let q = 0; q < 6; q++) { const a = q * Math.PI / 3 + Math.PI / 6, rr0 = 28 + (r() - .5) * 4; V.push([x + Math.cos(a) * rr0, y + Math.sin(a) * rr0]); }
    const G = []; for (let q = 0; q < 3; q++) G.push([0, x + (r() - .5) * 24, y + (r() - .5) * 24, 6 + r() * 3.5]); for (let q = 0; q < 6; q++) G.push([1, x + (r() - .5) * 32, y + (r() - .5) * 32, 2.4 + r() * 2]);
    CELLS.push({ x, y, V, G, j: r() }); } }
const SPB = sphere('#dccfae', '#fffaf0', '#8a7a5a'), SOL = sphere('#ffc640', '#fff6c0', '#a86a10');
const cellTB = c => A(2, 1.6 + (c.x - 150) / 860 * 7 + c.j * .4);
function icam(u) { const z = elerp(1.7, 1, eio(u / 1.3)) * (1 + .45 * ss(2.6, 5.4, u) * (1 - ss(8.0, 9.8, u))); const k = ss(2.6, 5.4, u) * (1 - ss(8.0, 9.8, u)); return [lerp(540, 470, k), lerp(925, 900, k), z]; }
function enzyme(x, y, s, a, al) { glow(TEAL, x, y, s * 3.2, .55 * al); ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#2fd0b8'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, s, .55, Math.PI * 2 - .55); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#d6fff6'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(-s * .35, -s * .4, s * .22, 0, 7); ctx.fill(); ctx.restore(); }
function enzPos(i, t, u) { const f = 150 + 860 * cl((u - 1.6) / 7), ey = OV3.y + (i / 17 - .5) * 2 * (OV3.ry - 70) + Math.cos(t * 1.7 + i) * 10, ex = f - 26 + Math.sin(t * 2.3 + i * 1.7) * 26 + (hash(i, 3) - .5) * 150; return [ex, ey]; }
function interior(t, u) {
  const c = icam(u); let g = ctx.createRadialGradient(540, 960, 100, 540, 960, 1300); g.addColorStop(0, '#3a2a12'); g.addColorStop(1, '#0d0904'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); camT(c); const { x: ox, y: oy, rx, ry } = OV3;
  glow(GOLD, ox, oy, 700, .18);
  ctx.beginPath(); ctx.ellipse(ox, oy, rx, ry, 0, 0, 7); g = ctx.createRadialGradient(ox - 120, oy - 160, 40, ox, oy, rx); g.addColorStop(0, '#f2d68a'); g.addColorStop(1, '#9a7230'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#5a3e16'; ctx.lineWidth = 5; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.ellipse(ox, oy, rx - 26, ry - 26, 0, 0, 7); ctx.clip();
  ctx.fillStyle = '#e9d39a'; ctx.fillRect(ox - rx, oy - ry, rx * 2, ry * 2);
  ctx.fillStyle = 'rgba(120,85,30,.35)'; ctx.fillRect(ox - rx, divY(ox) - 6, rx * 2, 12);
  let broken = 0;
  for (const cc of CELLS) { const tb = cellTB(cc), sh = 1 - ss(tb, tb + .9, t); if (sh < .5) broken++;
    ctx.beginPath(); cc.V.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = mix('#f4e3ae', '#fff6d8', 1 - sh); ctx.fill(); ctx.strokeStyle = 'rgba(150,112,50,.75)'; ctx.lineWidth = 3; ctx.stroke();
    if (sh > .02) for (const [ty, x, y, r] of cc.G) { if (ty == 0) sph(SPB, x, y, r * sh); else { sph(SOL, x, y, r * sh); } }
    if (t > tb && t < tb + .5) glow(TEAL, cc.x, cc.y, 40, .5 * (1 - (t - tb) / .5)); }
  // eixo embrionário
  const E = broken / CELLS.length; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const axp = () => { ctx.beginPath(); ctx.moveTo(AX[0][0], AX[0][1]); ctx.quadraticCurveTo(AX[1][0], AX[1][1], AX[2][0], AX[2][1]); };
  glow(GOLD, 215, 930, 230, .2 + .75 * E * (.85 + .15 * Math.sin(t * 6)));
  ctx.strokeStyle = '#a8843e'; ctx.lineWidth = 80; axp(); ctx.stroke(); ctx.strokeStyle = mix('#f6e7b4', '#fff6cc', E); ctx.lineWidth = 72; axp(); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,240,.6)'; ctx.lineWidth = 14; ctx.save(); ctx.translate(-12, -10); axp(); ctx.stroke(); ctx.restore();
  leaflet(ctx, 300, 878, 64, -.35, '#d6e88a', '#9ab44a', null, .8); leaflet(ctx, 300, 882, 58, .25, '#cfe282', '#8aa63e', null, .8);
  // partículas de energia indo ao eixo
  for (const cc of CELLS) { const tb = cellTB(cc); if (t < tb) continue; for (let j = 0; j < 2; j++) { const t0 = tb + .1 + .35 * j, d = Math.hypot(cc.x - 230, cc.y - 920), dur = .8 + d / 650, p = (t - t0) / dur; if (p <= 0 || p >= 1) continue;
    const e = eio(p), mx = (cc.x + 230) / 2 + (hash(cc.x | 0, j) - .5) * 160, my = (cc.y + 920) / 2 - 60, x = (1 - e) * (1 - e) * cc.x + 2 * (1 - e) * e * mx + e * e * 230, y = (1 - e) * (1 - e) * cc.y + 2 * (1 - e) * e * my + e * e * 925;
    glow(GOLD, x, y, 16, .8 * (1 - p * .4)); ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill(); } }
  const ea = ss(1.2, 1.8, u) * (1 - ss(8.8, 9.6, u)); if (ea > 0) for (let i = 0; i < 18; i++) { const [ex, ey] = enzPos(i, t, u); if (((ex - ox) / (rx - 40)) ** 2 + ((ey - oy) / (ry - 40)) ** 2 > 1) continue; enzyme(ex, ey, 15, t * 1.5 + i, ea); }
  ctx.restore();
  const gr = ctx.createRadialGradient(ox - 140, oy - 200, 20, ox, oy, rx); gr.addColorStop(0, 'rgba(255,250,230,.18)'); gr.addColorStop(.6, 'rgba(255,250,230,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(ox, oy, rx, ry, 0, 0, 7); ctx.fill();
  ctx.restore(); return c;
}
function scene3(t) { const u = U(2, t);
  if (u < 1.0) underground(t, [528, 1168, elerp(3.36, 9, eio(u))], { sky: .1, eyes: 1 - ss(0, .3, u) });
  xfade(ss(.25, 1.0, u), () => interior(t, u));
  const c = icam(u), is = (x, y) => ws(x, y, c);
  const p1 = is(700, 760); LW(t, A(2, 1.2), A(2, 4.4), 'Cotilédones', p1[0], p1[1], 0, -280);
  const pc = CELLS.reduce((b, cc) => Math.hypot(cc.x - 560, cc.y - 1060) < Math.hypot(b.x - 560, b.y - 1060) ? cc : b, CELLS[0]), pg = is(pc.G[0][1], pc.G[0][2]);
  LW(t, A(2, 3.6), A(2, 6.6), 'Proteínas e óleo', pg[0], pg[1], 40, 260, '#ffd93b');
  const ep = enzPos(7, t, u), eps = is(ep[0], ep[1]); LW(t, A(2, 5.8), A(2, 8.6), 'Enzimas', eps[0], eps[1], 230, -240, '#4fe3c8');
  const pa = is(210, 960); LW(t, A(2, 8.8), A(2, 11.7), 'Eixo embrionário', pa[0], pa[1], 260, 300);
  LQ.push(['big', A(2, 9.0), A(2, 11.8), ['ENERGIA PARA', 'CRESCER!'], 400, [84, 104], ['#fff', '#ffd93b']]);
}
// ---------- cena 4: radícula ----------
function scene4(t) { const u = U(3, t), s = st(t), cam = [570, 1160 + s.rad * .5, elerp(2.6, 1.3, eio(u / 10))];
  const R = underground(t, cam, { sky: .25, drops: s.rad > 150 ? [J[0] + 10, J[1] + s.rad * .75, 50, ss(6.5, 8, u)] : null, post: (s2, h, P) => { const tp = A(3, .6); if (t > tp - .2 && t < tp + .6) glow(WHITE, J[0], J[1] + 6, 90, .9 * (1 - Math.abs(t - tp - .1) / .5)); } });
  dayTag(t, A(3, .3), A(3, 3.6), 'DIA 1 – 2');
  if (R.P) { const n = R.P.length, pm = ws(...R.P[Math.floor(n * .45)], cam), pt = ws(...R.P[n - 1], cam), ph = ws(...R.P[Math.max(0, n - 18)], cam);
    LW(t, A(3, 1.8), A(3, 5.2), 'Radícula', pm[0] + 6, pm[1], 250, -60);
    LW(t, A(3, 5.0), A(3, 7.8), 'Coifa', pt[0], pt[1] + 6, 230, -40);
    LW(t, A(3, 7.8), A(3, 11.0), 'Pelos radiculares', ph[0] + 14, ph[1], 120, -250); }
  LQ.push(['fn', () => { const a = ss(A(3, 3.4), A(3, 3.9), t) * (1 - ss(A(3, 10.4), A(3, 11), t)); if (a <= 0) return; const x = 140, y0 = 640, y1 = 1060; ctx.save(); ctx.globalAlpha = a;
    ctx.strokeStyle = '#ffd93b'; ctx.lineWidth = 8; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 80; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1 - 30); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#ffd93b'; ctx.beginPath(); ctx.moveTo(x - 30, y1 - 40); ctx.lineTo(x + 30, y1 - 40); ctx.lineTo(x, y1 + 12); ctx.closePath(); ctx.fill(); glow(YEL, x, y1, 80, .4);
    ctx.font = '800 32px Nunito'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText('Gravidade').width + 50; rr(x - 10 - w / 2 + 40, y0 - 78, w, 56, 28); ctx.fillStyle = 'rgba(7,17,13,.84)'; ctx.fill(); ctx.strokeStyle = '#ffd93b'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillText('Gravidade', x + 30, y0 - 48); ctx.restore(); }]);
}
// ---------- cena 5: hipocótilo em gancho ----------
function scene5(t) { const u = U(4, t), s0 = st(S[4]), k = eio(u / 4.5), cam = [610, lerp(1160 + s0.rad * .5, 1010, k), elerp(1.3, 1.0, eio(u / 9))];
  const R = underground(t, cam, { sky: .35, post: (s, h) => { if (s.L < 60) return; let ap = h.pts[0]; for (const p of h.pts) if (p[1] < ap[1]) ap = p; const near = ss(180, 30, ap[1] - SURF);
      glow(WHITE, ap[0], ap[1] - 20, 70, .18 + .2 * near); ctx.strokeStyle = `rgba(30,18,8,${.55 * near})`; ctx.lineWidth = 3; ctx.beginPath(); let x = ap[0], y = ap[1] - 22; ctx.moveTo(x, y); while (y > SURF) { y -= 14; x += (hash(y | 0, 3) - .5) * 16; ctx.lineTo(x, y); } ctx.stroke();
      for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * .32, d = 30 + 6 * Math.sin(t * 3 + i); ctx.fillStyle = i % 2 ? '#6a4a2a' : '#4e341c'; ctx.beginPath(); ctx.arc(ap[0] + Math.cos(a) * d, ap[1] + Math.sin(a) * d, 6 + hash(i, 4) * 5, 0, 7); ctx.fill(); } } });
  dayTag(t, A(4, .3), A(4, 3.6), 'DIA 3 – 4');
  const P = R.h.pts, n = P.length; if (n > 20) { const pm = ws(...P[Math.floor(n * .35)], cam); let ap = P[0]; for (const p of P) if (p[1] < ap[1]) ap = p; const pa = ws(...ap, cam), pc = ws(...R.sc, cam);
    LW(t, A(4, 1.8), A(4, 5.0), 'Hipocótilo', pm[0] - 8, pm[1], -270, 40);
    LW(t, A(4, 4.6), A(4, 7.6), 'Gancho', pa[0], pa[1] - 10, -260, 60, '#ffd93b');
    LW(t, A(4, 7.4), A(4, 10.7), 'Cotilédones', pc[0] + 30, pc[1], 230, 150); }
  LQ.push(['big', A(4, 4.4), A(4, 8.0), ['ABRE CAMINHO', 'PELO SOLO!'], 400, [84, 100], ['#fff', '#ffd93b']]);
}
// ---------- cena 6: emergência e cotilédones verdes ----------
let CRUMB = null;
function scene6(t) { const u = U(5, t), k = eio(u / 6), cam = [600, lerp(1010, 700, k), lerp(1.0, 1.6, k)];
  const tb = A(5, .75); if (!CRUMB) { const h = hypoPts(st(tb)); let ap = h.pts[0]; for (const p of h.pts) if (p[1] < ap[1]) ap = p; const r = rng(3); CRUMB = []; for (let i = 0; i < 22; i++) CRUMB.push([ap[0] + (r() - .5) * 50, (r() - .5) * 320, -200 - r() * 260, 4 + r() * 7, r()]); }
  const tc = A(5, 3.55); let coatAt = null; if (t > tc) { const h = hypoPts(st(tc)); coatAt = [h.pts[h.pts.length - 1], h.dir]; }
  const R = underground(t, cam, { sky: lerp(.35, 1, ss(0, 6, u)), post: (s, h, P, sc) => {
      if (t > tb) for (const [x, vx, vy, r, c] of CRUMB) { const dt = t - tb, tl = -2 * vy / 900; const tt = Math.min(dt, tl), x2 = x + vx * tt, y2 = Math.min(SURF - r * .4, SURF - 4 + vy * tt + 450 * tt * tt); ctx.fillStyle = c < .5 ? '#5e4126' : '#7a5834'; ctx.beginPath(); ctx.arc(x2, y2, r, 0, 7); ctx.fill(); }
      if (coatAt) { const dt = t - tc, [[cx, cy], d] = coatAt, sw = 1 + .2 * s.swell; for (const sd of [-1, 1]) { const y = Math.min(SURF - 8, cy + 900 * dt * dt - 80 * dt), x = cx + sd * (40 + 120 * Math.min(dt, .9)); const a = 1 - ss(1.2, 2.0, dt);
          if (a <= 0) continue; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(d + sd * (1 + dt * 2.5 * (y < SURF - 9 ? 1 : 0))); ctx.beginPath(); ctx.ellipse(SRX * sw, 0, SRX * sw, SRY * sw * .55, 0, sd < 0 ? Math.PI : 0, sd < 0 ? Math.PI * 2 : Math.PI); ctx.fillStyle = '#d9bb72'; ctx.fill(); ctx.strokeStyle = '#8a6a30'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); } }
      const pa = ss(7.2, 8.0, u) * (1 - ss(11.4, 12, u)); if (pa > 0) { const cx = sc[0], cy = sc[1]; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const a = .18 * pa * (.6 + .4 * Math.sin(t * 2 + i)); const g = ctx.createLinearGradient(900, SURF - 560, cx, cy); g.addColorStop(0, `rgba(255,230,150,${a})`); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.strokeStyle = g; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(900, SURF - 560); ctx.lineTo(cx - 60 + i * 30, cy + (i - 2) * 12); ctx.stroke(); } ctx.restore();
        for (let i = 0; i < 6; i++) { const p = (t * .35 + i / 6) % 1, sd = i % 2 ? 1 : -1; mol('co2', lerp(cx + sd * 330, cx + sd * 40, p), cy + 40 - i * 14 + Math.sin(t + i) * 10, 9, t + i, pa * Math.sin(p * Math.PI));
          const q = (t * .3 + i / 6 + .5) % 1; mol('o2', cx + sd * (30 + q * 200), cy - 40 - q * 260, 9, t * 1.3 + i, pa * Math.sin(q * Math.PI) * .9); } } } });
  dayTag(t, A(5, .3), A(5, 3.4), 'DIA 5 – 7');
  const P = R.h.pts; let ap = P[0]; for (const p of P) if (p[1] < ap[1]) ap = p; const pa = ws(...ap, cam), pc = ws(...R.sc, cam);
  LW(t, A(5, 1.0), A(5, 3.9), 'Emergência', pa[0], pa[1] - 6, -260, -150, '#ffd93b');
  LW(t, A(5, 5.4), A(5, 8.0), 'Cotilédones', pc[0] - 70, pc[1] + 20, -170, 300);
  LW(t, A(5, 8.0), A(5, 10.0), 'Fotossíntese', pc[0] + 80, pc[1] + 10, 160, 330, '#ffd93b');
  if (R.lf) { const pl = ws(...R.lf, cam); LW(t, A(5, 10.0), A(5, 12.0), 'Primeiras folhas', pl[0], pl[1], 40, -300); }
}
// ---------- cena 7: lavoura emergindo + manejo ----------
function card(t, t0, t1, y, icon, txt) { LQ.push(['fn', () => { const a = ss(t0, t0 + .3, t) * (1 - ss(t1 - .35, t1, t)); if (a <= 0) return; const k = cl((t - t0) / .55), off = -(1 - eio(k)) * 260, sc = 1 + Math.sin(k * Math.PI) * .04;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(540 + off, y); ctx.scale(sc, sc); const w = 820, h = 108; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 20; rr(-w / 2, -h / 2, w, h, 30); ctx.fillStyle = 'rgba(7,17,13,.86)'; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#4fe3c8'; ctx.lineWidth = 3; ctx.stroke();
  const ix = -w / 2 + 66; ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.arc(ix, 0, 38, 0, 7); ctx.fill();
  if (icon == 'drop') { glow(BLUE, ix, 0, 50, .5); ctx.fillStyle = '#6ec3ff'; ctx.beginPath(); ctx.moveTo(ix, -26); ctx.bezierCurveTo(ix + 6, -14, ix + 20, 0, ix + 20, 8); ctx.arc(ix, 8, 20, 0, Math.PI); ctx.bezierCurveTo(ix - 20, 0, ix - 6, -14, ix, -26); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(ix - 7, 8, 5, 0, 7); ctx.fill(); }
  if (icon == 'temp') { glow(ORANGE, ix, 0, 50, .5); ctx.fillStyle = '#fff'; rr(ix - 8, -28, 16, 42, 8); ctx.fill(); ctx.beginPath(); ctx.arc(ix, 18, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#ff6a4a'; ctx.beginPath(); ctx.arc(ix, 18, 9, 0, 7); ctx.fill(); ctx.fillRect(ix - 3.5, -10, 7, 28); }
  if (icon == 'depth') { glow(YEL, ix, 0, 50, .5); ctx.fillStyle = '#ffd93b'; ctx.fillRect(ix - 10, -30, 20, 60); ctx.strokeStyle = '#3a2a08'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(ix - 10, -24 + i * 10); ctx.lineTo(ix + (i % 2 ? -2 : 2), -24 + i * 10); ctx.stroke(); } }
  ctx.font = '800 40px Nunito'; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, -w / 2 + 130, 3); ctx.restore(); }]); }
function scene7(t) { const u = U(6, t);
  drawField(t, { pal: PAL.rise, dry: true, gap: .03, jit: .03, spr: SPR.seedl, cz: u * .9, camH: lerp(1.15, .95, u / 7.2), camX: .25 + Math.sin(t * .3) * .05, hy: 690, sun: [800, 560], sunCol: ORANGE, rows: 7, sp: .12, rs: .5, pw: .42, near: .7, far: 16 });
  card(t, A(6, .5), A(6, 4.6), 450, 'drop', 'Umidade do solo'); card(t, A(6, 1.5), A(6, 4.6), 580, 'temp', 'Temperatura: 20 a 30 °C'); card(t, A(6, 2.6), A(6, 4.6), 710, 'depth', 'Profundidade: 3 a 5 cm');
  LQ.push(['big', A(6, 4.6), A(6, 7.2), ['EMERGÊNCIA UNIFORME', '= PRODUTIVIDADE'], 420, [66, 84], ['#fff', '#ffd93b']]);
}
// ---------- cena 8: encerramento ----------
function scene8(t) { const u = U(7, t);
  if (u < 1.7) underground(t, [600, 640, elerp(1.6, 1.2, u / 1.7)], { pa: SKYP.dusk, pb: SKYP.dusk, sky: 0, s: st(TEND), sun: [880, SURF - 380], eyes: 0 });
  xfade(ss(.9, 1.7, u), () => { const k = eio((u - .9) / 3.7); drawField(t, { pal: PAL.set, dry: true, gap: .03, jit: .03, spr: SPR.seedlSet, cz: lerp(3, 1.2, k), camH: lerp(1.1, 1.6, k), camX: .25, hy: lerp(900, 800, k), sun: [540, lerp(900, 780, k)], sunCol: ORANGE, rows: 7, sp: .12, rs: .5, pw: .42, near: .7, far: 16 }); });
  pill(t, A(7, 1.6), TEND + .2, 'O AGRO QUE VOCÊ NÃO VÊ', 260);
  LQ.push(['big', A(7, 1.7), TEND + .5, ['O DESPERTAR', 'DA SEMENTE'], 450, [96, 112], ['#fff', '#ffd93b'], 1.02]);
  LQ.push(['fn', () => { const a = ss(A(7, 2.2), A(7, 2.6), t); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = '800 44px Nunito'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#000'; ctx.lineWidth = 10; ctx.strokeText('Germinação e emergência da soja.', 540, 690); ctx.fillStyle = '#fff'; ctx.fillText('Germinação e emergência da soja.', 540, 690); ctx.restore(); }]);
  LQ.push(['fn', () => { const k = cl((t - A(7, 2.6)) / .5); if (k <= 0) return; const txt = 'Siga para mais segredos do campo!', sc = 1 - Math.cos(k * Math.PI * 2.4) * Math.exp(-k * 5.5) * .4, pulse = 1 + .03 * Math.sin(t * 6); ctx.save(); ctx.translate(540, 820); ctx.scale(sc * pulse, sc * pulse); ctx.font = '800 38px Nunito'; const w = ctx.measureText(txt).width + 80; rr(-w / 2, -42, w, 84, 42); ctx.fillStyle = '#ffd93b'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 24; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#000'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#1a1a0a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 3); ctx.restore(); }]);
}

// ---------- sprites ----------
function seedlingSprite(seed, rim) { return mk(200, 300, g => { const r = rng(seed), lean = (r() - .5) * .25, sx = 100 + lean * 90;
  g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(100, 290, 46, 9, 0, 0, 7); g.fill();
  g.strokeStyle = '#86c64e'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(100, 292); g.quadraticCurveTo(100 + lean * 30, 220, sx, 165); g.stroke();
  for (const sd of [-1, 1]) { g.save(); g.translate(sx, 168); g.rotate(sd * 1.15 - Math.PI / 2 + lean); g.beginPath(); g.ellipse(34, 0, 34, 15, 0, 0, 7); const gr = g.createLinearGradient(0, -15, 0, 15); gr.addColorStop(0, '#9ed65e'); gr.addColorStop(1, '#3f8226'); g.fillStyle = gr; g.fill(); g.strokeStyle = rim; g.lineWidth = 2; g.stroke(); g.restore(); }
  g.strokeStyle = '#7cc045'; g.lineWidth = 6; g.beginPath(); g.moveTo(sx, 168); g.lineTo(sx, 128); g.stroke();
  for (const sd of [-1, 1]) leaflet(g, sx, 130, 92 + r() * 14, -Math.PI / 2 + sd * (.95 + r() * .2) + lean, '#a8e468', '#3d8a24', rim, .95);
}); }
function rowSprite(seed) { return mk(200, 90, g => { const r = rng(seed); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(100, 80, 92, 10, 0, 0, 7); g.fill();
  for (let i = 0; i < 14; i++) { const x = 20 + r() * 160, y = 60 + r() * 22, s = 6 + r() * 12; g.fillStyle = r() < .5 ? '#5a3c22' : '#7d5a36'; g.beginPath(); g.ellipse(x, y, s * 1.3, s, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,220,160,.25)'; g.beginPath(); g.ellipse(x - s * .3, y - s * .4, s * .6, s * .35, 0, 0, 7); g.fill(); }
  g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = 20 + r() * 150, y = 55 + r() * 25, a = (r() - .5) * .6, l = 30 + r() * 40; g.strokeStyle = '#e0c47c'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l * .3); g.stroke(); } }); }
function soilSection() { return mk(1024, 1024, g => { const r = rng(5), N = 1024; g.fillStyle = '#6a4a2c'; g.fillRect(0, 0, N, N);
  const wrap = f => { for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) f(dx, dy); };
  for (let i = 0; i < 420; i++) { const x = r() * N, y = r() * N, s = 30 + r() * 110, c = r() < .5 ? '40,25,12' : '150,110,70'; wrap((dx, dy) => { const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, s); gr.addColorStop(0, `rgba(${c},.16)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x + dx - s, y + dy - s, 2 * s, 2 * s); }); }
  for (let i = 0; i < 360; i++) { const x = r() * N, y = r() * N, s = 10 + r() * 30, c = ['#553820', '#7a5634', '#8c6a42', '#4a301a'][r() * 4 | 0], pts = []; for (let q = 0; q < 7; q++) { const a = q / 7 * 6.283, rr0 = s * (.75 + r() * .4); pts.push([Math.cos(a) * rr0, Math.sin(a) * rr0 * .8]); }
    wrap((dx, dy) => { if (Math.abs(x + dx - N / 2) > N / 2 + s + 4 || Math.abs(y + dy - N / 2) > N / 2 + s + 4) return; g.save(); g.translate(x + dx, y + dy); g.fillStyle = 'rgba(25,14,6,.45)'; g.beginPath(); pts.forEach(([px, py], q) => q ? g.lineTo(px + 3, py + 4) : g.moveTo(px + 3, py + 4)); g.fill();
      g.fillStyle = c; g.beginPath(); pts.forEach(([px, py], q) => q ? g.lineTo(px, py) : g.moveTo(px, py)); g.fill(); g.fillStyle = 'rgba(255,225,170,.18)'; g.beginPath(); g.ellipse(-s * .25, -s * .3, s * .45, s * .25, 0, 0, 7); g.fill(); g.restore(); }); }
  for (let i = 0; i < 60; i++) { const x = r() * N, y = r() * N, s = 8 + r() * 14, c = r() < .5 ? '#8a8478' : '#a29a8a'; wrap((dx, dy) => { g.fillStyle = 'rgba(20,12,6,.5)'; g.beginPath(); g.ellipse(x + dx + 2, y + dy + 3, s * 1.2, s * .85, r() * 3, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(x + dx, y + dy, s * 1.2, s * .85, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(x + dx - s * .4, y + dy - s * .3, s * .4, s * .2, 0, 0, 7); g.fill(); }); }
  g.strokeStyle = 'rgba(25,14,6,.7)'; g.lineCap = 'round'; for (let i = 0; i < 140; i++) { const x = r() * N, y = r() * N, a = r() * 6.28, l = 8 + r() * 26; g.lineWidth = 2 + r() * 3; wrap((dx, dy) => { g.beginPath(); g.moveTo(x + dx, y + dy); g.quadraticCurveTo(x + dx + Math.cos(a + 1) * l * .6, y + dy + Math.sin(a + 1) * l * .6, x + dx + Math.cos(a) * l, y + dy + Math.sin(a) * l); g.stroke(); }); }
  g.fillStyle = 'rgba(15,8,3,.75)'; for (let i = 0; i < 500; i++) { const x = r() * N, y = r() * N, s = 1.5 + r() * 4; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
}); }

// ---------- main ----------
function render(t) {
  ctx = mctx; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); LQ = [];
  let mode = 'micro';
  if (t < S[1]) { scene1(t); if (U(0, t) < 3.2) mode = 'field'; }
  else if (t < S[2]) scene2(t);
  else if (t < S[3]) scene3(t);
  else if (t < S[4]) scene4(t);
  else if (t < S[5]) scene5(t);
  else if (t < S[6]) { scene6(t); if (U(5, t) > 5) mode = 'field'; }
  else if (t < S[7]) { scene7(t); mode = 'field'; }
  else { scene8(t); mode = 'field'; }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  motes(t, mode); if (mode == 'micro') fgBokeh(t);
  for (let i = 1; i < 8; i++) flash(t, S[i], .28, .55);
  ctx.drawImage(VIG, 0, 0);
  ctx.save(); ctx.globalAlpha = .05; ctx.translate(-(Math.floor(t * 30 * 37) % 256), -(Math.floor(t * 30 * 91) % 256)); ctx.fillStyle = GRAIN; ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore();
  for (const a of LQ) { if (a[0] == 'big') bigText(t, ...a.slice(1)); else if (a[0] == 'fn') a[1](); else label(...a); }
  subtitles(t);
  if (t < .25) { ctx.fillStyle = `rgba(0,0,0,${1 - t / .25})`; ctx.fillRect(0, 0, W, H); }
}
async function init() {
  await Promise.all(['soil.jpg'].map(n => new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; r(); }; i.src = n; })));
  await document.fonts.load('800 76px "Baloo 2"'); await document.fonts.load('800 36px Nunito');
  PAT.soil = mctx.createPattern(IMG['soil.jpg'], 'repeat');
  PAT.sec = mctx.createPattern(soilSection(), 'repeat'); PAT.sec.setTransform(new DOMMatrix([.5, 0, 0, .5, 0, 0]));
  SPR.row = [1, 2, 3].map(rowSprite); SPR.seedl = [1, 2, 3, 4].map(s => seedlingSprite(s, 'rgba(255,225,140,.8)')); SPR.seedlSet = [1, 2, 3, 4].map(s => seedlingSprite(s, 'rgba(255,150,90,.9)'));
  VIG = mk(W, H, g => { const gr = g.createRadialGradient(540, 900, 380, 540, 960, 1250); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
  const gc = mk(256, 256, g => { const d = g.createImageData(256, 256); const r = rng(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); });
  GRAIN = mctx.createPattern(gc, 'repeat');
}
window.ready = init();
window.renderFrame = t => { render(t); return MAIN.toDataURL('image/jpeg', .92); };
