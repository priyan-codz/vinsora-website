import fs from 'fs';
import path from 'path';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const slug = process.argv[2];
const dir = path.join(here, 'projects', slug);
const copy = JSON.parse(fs.readFileSync(path.join(dir, 'copy.json'), 'utf8'));
const voice = fs.existsSync(path.join(dir, 'voice.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'voice.json'), 'utf8')) : null;
const audio = fs.existsSync(path.join(dir, 'audio.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'audio.json'), 'utf8')) : null;

const r = (n) => Math.round(n * 1000) / 1000;
const px = (n) => Math.round(n * 10) / 10;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const ARROW = '<svg viewBox="0 0 40 56" width="46" height="64"><path d="M4 3 L4 45 L14.5 35.5 L21.5 51.5 L29 48.2 L22 32.5 L36 32.5 Z" fill="#111111" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/></svg>';

function words(text, cls, accentFirst) {
  return text.split(' ').map((w, i) => `<span class="${cls}${accentFirst && i === 0 ? ' acc' : ''}">${esc(w)}</span>`).join(' ');
}

function build(variant) {
  const { mode, W, H, full } = variant;
  const mobile = H > W;
  const pan = mobile && !!copy.portraitFromDesktop;
  const touch = mobile && !pan;
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'footage', pan ? 'desktop' : mode, 'clips.json'), 'utf8'));
  const chain = full ? meta.map((m) => ({ name: m.name })) : copy.preview[mode];
  const clips = chain.map((c) => {
    const m = meta.find((x) => x.name === c.name);
    const from = c.from ?? 0;
    const dur = (c.upto ?? m.dur) - from;
    return { ...m, from, dur, events: m.events.map((e) => ({ ...e, t: r(e.t - from) })).filter((e) => e.t >= -0.01 && e.t < dur - 0.05) };
  });
  const k = pan ? H / clips[0].h : W / clips[0].w;
  const CW = clips[0].w * k;
  const CH = clips[0].h * k;
  const C = { x: W / 2, y: H / 2 };
  let t = 0;
  clips.forEach((c) => { c.S = r(t); t += c.dur; c.E = r(t); });
  const E = r(t);
  const T = full ? r(E + 3.8) : E;

  const js = [];
  const html = [];
  const sfx = [];
  const ctr = (b, fx = 0.5, fy = 0.5) => ({ x: (b.x + b.w * fx) * k, y: (b.y + b.h * fy) * k });
  const camFor = (p, s, pull) => {
    const q = { x: p.x + (C.x - p.x) * pull, y: p.y + (C.y - p.y) * pull };
    const x = Math.min(0, Math.max(W - s * CW, q.x - s * p.x));
    const y = Math.min(0, Math.max(H - s * CH, q.y - s * p.y));
    return { s, x, y };
  };
  const panFor = (x) => ({ s: 1, x: Math.min(0, Math.max(W - CW, C.x - x)), y: 0 });
  let rest = { s: 1, x: 0, y: 0 };
  if (pan) {
    const f = clips.flatMap((c) => c.events).find((e) => e.box && e.type !== 'scroll');
    rest = panFor(f ? (f.box.x + f.box.w / 2) * k : CW / 2);
  }
  const map = (cam, p) => ({ x: cam.x + cam.s * p.x, y: cam.y + cam.s * p.y });
  const camTo = (cam, at, dur, ease) => js.push(`tl.to("#cam", { x: ${px(cam.x)}, y: ${px(cam.y)}, scale: ${r(cam.s)}, duration: ${dur}, ease: "${ease}" }, ${r(at)});`);
  const camSet = (cam, at) => js.push(`tl.set("#cam", { x: ${px(cam.x)}, y: ${px(cam.y)}, scale: ${r(cam.s)} }, ${r(at)});`);

  const introDur = full ? 4.1 : 0;
  const win0 = mobile ? { s: 0.66, x: (W - W * 0.66) / 2, y: H - H * 0.66 - 110 } : { s: 0.6, x: W - W * 0.6 - 90, y: (H - H * 0.6) / 2 };

  clips.forEach((c, i) => {
    html.push(`<video id="v-${c.name}" class="clip shot" data-start="${c.S}" data-duration="${r(c.dur)}"${c.from ? ` data-media-start="${c.from}"` : ''} data-track-index="0" src="${c.file}" muted playsinline></video>`);
  });

  if (full) {
    js.push(`tl.set("#win", { x: ${px(win0.x)}, y: ${px(win0.y)}, scale: ${win0.s}, borderRadius: 28 }, 0);`);
    js.push(`tl.fromTo(".tw", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.13, stagger: 0.067, ease: "power4.out" }, 0.12);`);
    js.push(`tl.fromTo("#t-kind-fill", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "expo.out" }, 0.45);`);
    js.push(`tl.fromTo("#t-kind-text", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.6);`);
    js.push(`tl.fromTo(".lw", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.13, stagger: 0.05, ease: "power4.out" }, 0.75);`);
    js.push(`tl.to("#panel-in", { opacity: 0, filter: "blur(8px)", x: -40, duration: 0.25, ease: "power3.in" }, 3.4);`);
    js.push(`tl.to("#win", { x: 0, y: 0, scale: 1, borderRadius: 0, duration: 0.62, ease: "power2.inOut" }, 3.45);`);
    sfx.push({ kind: 'whoosh', at: 3.72 });
    const kindText = copy.kind;
    html.push(`<div id="panel" class="clip" data-start="0" data-duration="${introDur}" data-track-index="2"><div id="panel-in">
      <h1 id="t-title">${copy.title.map((l) => `<span class="tl">${words(l, 'tw')}</span>`).join('')}</h1>
      <div id="t-kind"><span id="t-kind-fill"></span><span id="t-kind-text">${esc(kindText)}</span></div>
      <p id="t-line">${words(copy.line, 'lw')}</p>
    </div></div>`);
  } else {
    js.push(`tl.set("#win", { x: 0, y: 0, scale: 1, borderRadius: 0 }, 0);`);
  }
  if (pan) js.push(`tl.set("#cam", { x: ${px(rest.x)}, y: 0, scale: 1 }, 0);`);

  if (full) {
    clips.forEach((c, i) => {
      const text = copy.captions?.[mode]?.[c.name] ?? (i === 0 ? null : c.caption);
      if (!text) return;
      const a = r(Math.max(c.S + 0.35, i === 0 ? introDur + 0.3 : 0));
      const b = r(c.E - 0.12);
      if (b - a < 1.2) return;
      html.push(`<div id="cap-${c.name}" class="clip cap${!mobile && copy.captionRight?.includes(c.name) ? ' cap-right' : ''}" data-start="${a}" data-duration="${r(b - a)}" data-track-index="1"><div class="capbox" id="capb-${c.name}">${words(text, `cw cw-${c.name}`, true)}</div></div>`);
      js.push(`tl.fromTo(".cw-${c.name}", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.13, stagger: 0.067, ease: "power4.out" }, ${a});`);
      js.push(`tl.fromTo("#capb-${c.name}", { opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(6px)", duration: 0.18, ease: "power3.in", immediateRender: false }, ${r(b - 0.2)});`);
    });
  }

  const pointer = [];
  clips.forEach((c, i) => {
    if (i > 0) {
      const settle = { s: 1.05, x: 1.05 * rest.x - 0.05 * C.x, y: 1.05 * rest.y - 0.05 * C.y };
      camSet(settle, c.S);
      camTo(rest, c.S, 0.55, 'expo.out');
    }
    const evs = c.events.filter((e) => e.type !== 'scroll');
    evs.forEach((e, j) => {
      const at = c.S + e.t;
      if (pan && e.box && !(e.type === 'click' && e.t <= 0.05)) {
        const nr = panFor(ctr(e.box).x);
        if (Math.abs(nr.x - rest.x) > 60) {
          camTo(nr, Math.max(c.S + 0.05, at - 0.75), 0.6, 'power2.inOut');
          rest = nr;
        }
      }
      if (e.type === 'mark') {
        const b = e.box;
        const bw = b.w * k, bh = b.h * k;
        const s = Math.min(1.75, (0.8 * W) / bw, (0.8 * H) / bh);
        if (s < 1.15) return;
        const p = ctr(b);
        const z = camFor(p, s, 1);
        const next = evs.slice(j + 1).find((x) => x.type === 'hover' || x.type === 'click');
        const hold = next ? Math.min(c.S + next.t - 1.0, at + 2.2) : Math.min(c.E - 0.3, at + 2.2);
        const pc = ctr(b, 0.7, 0.42);
        pointer.push({ kind: 'point', at: at - 0.05, pc, scr: map(rest, pc), camTo: z, zoomAt: at, zoomDur: 0.6, outAt: hold, outDur: 0.55 });
        camTo(z, at, 0.6, 'power2.inOut');
        camTo(rest, hold, 0.55, 'power2.inOut');
        return;
      }
      if (e.type === 'hover') {
        const p = ctr(e.box);
        const clickNext = evs.slice(j + 1).find((x) => x.type === 'click');
        const navClick = !clickNext || clickNext.t > e.t + 1.5;
        pointer.push({ kind: 'hover', at, p, scr: map(rest, p) });
        if (navClick && i < clips.length - 1) {
          const gap = c.E - at;
          if (!touch && gap >= 0.7) {
            const z = camFor(p, 1.28, 0.3);
            camTo(z, at + 0.05, Math.min(0.5, gap - 0.2), 'power2.inOut');
            pointer.push({ kind: 'push', at: at + 0.05, dur: Math.min(0.5, gap - 0.2), p, cam: z });
          }
          pointer.push({ kind: 'click', at: c.E, p, scr: map(rest, p), nav: true });
        }
      }
      if (e.type === 'click' && e.t > 0.05) pointer.push({ kind: 'click', at, p: ctr(e.box), scr: map(rest, ctr(e.box)) });
    });
  });

  if (!touch) {
    const moves = [];
    let pos = { x: W + 80, y: H * 0.82 };
    let first = null;
    const startMin = full ? introDur - 0.1 : 0.4;
    pointer.forEach((pt) => {
      if (pt.kind === 'hover' || pt.kind === 'point') {
        const target = pt.scr;
        const prevEnd = moves.length ? moves[moves.length - 1].end : startMin;
        const dist = Math.hypot(target.x - pos.x, target.y - pos.y);
        const want = Math.min(0.95, Math.max(0.55, dist / 1400));
        const start = Math.max(prevEnd + 0.05, pt.at - want);
        if (first === null) first = start;
        const dur = Math.max(0.3, pt.at - start);
        js.push(`tl.to("#cur", { x: ${px(target.x)}, y: ${px(target.y)}, duration: ${r(dur)}, ease: "power3.inOut" }, ${r(start)});`);
        pos = target;
        moves.push({ end: start + dur });
        if (pt.kind === 'point') {
          const zp = map(pt.camTo, pt.pc);
          js.push(`tl.to("#cur", { x: ${px(zp.x)}, y: ${px(zp.y)}, duration: ${pt.zoomDur}, ease: "power2.inOut" }, ${r(pt.zoomAt)});`);
          js.push(`tl.to("#cur", { x: ${px(target.x)}, y: ${px(target.y)}, duration: ${pt.outDur}, ease: "power2.inOut" }, ${r(pt.outAt)});`);
          moves.push({ end: pt.outAt + pt.outDur });
        }
      } else if (pt.kind === 'push') {
        const zp = map(pt.cam, pt.p);
        js.push(`tl.to("#cur", { x: ${px(zp.x)}, y: ${px(zp.y)}, duration: ${r(pt.dur)}, ease: "power2.inOut" }, ${r(pt.at)});`);
        moves.push({ end: pt.at + pt.dur });
        pos = zp;
      } else if (pt.kind === 'click') {
        js.push(`tl.to("#cur-g", { scale: 0.82, duration: 0.08, ease: "power2.out" }, ${r(pt.at - 0.1)});`);
        js.push(`tl.to("#cur-g", { scale: 1, duration: 0.16, ease: "power2.out" }, ${r(pt.at + 0.02)});`);
        sfx.push({ kind: 'click', at: pt.at - 0.04 });
        if (pt.nav) {
          const sp = { x: C.x + 1.05 * (pt.scr.x - C.x), y: C.y + 1.05 * (pt.scr.y - C.y) };
          js.push(`tl.set("#cur", { x: ${px(sp.x)}, y: ${px(sp.y)} }, ${r(pt.at)});`);
          js.push(`tl.to("#cur", { x: ${px(pt.scr.x)}, y: ${px(pt.scr.y)}, duration: 0.55, ease: "expo.out" }, ${r(pt.at)});`);
          moves.push({ end: pt.at + 0.55 });
          pos = pt.scr;
        }
      }
    });
    if (first !== null) {
      const curStart = r(Math.max(0, first));
      js.unshift(`tl.set("#cur", { x: ${W + 80}, y: ${px(H * 0.82)} }, 0);`);
      if (full) {
        const cta = mobile ? { x: W / 2 + 175, y: 1062 } : { x: W / 2 + 185, y: 684 };
        js.push(`tl.to("#cur", { x: ${cta.x}, y: ${cta.y}, duration: 0.8, ease: "power3.inOut" }, ${r(E + 1.75)});`);
        js.push(`tl.to("#cur-g", { scale: 0.82, duration: 0.08, ease: "power2.out" }, ${r(E + 2.62)});`);
        js.push(`tl.to("#cur-g", { scale: 1, duration: 0.16, ease: "power2.out" }, ${r(E + 2.74)});`);
        js.push(`tl.set("#cta", { backgroundColor: "#A3DE22" }, ${r(E + 2.55)});`);
        sfx.push({ kind: 'click', at: E + 2.68 });
      }
      html.push(`<div id="cursor" class="clip" data-start="${curStart}" data-duration="${r(T - curStart)}" data-track-index="3"><div id="cur"><div id="cur-g">${ARROW}</div></div></div>`);
    }
  } else {
    const taps = pointer.filter((p) => p.kind === 'click');
    if (full) taps.push({ at: E + 2.7, p: { x: W / 2, y: 1062 }, end: true });
    taps.forEach((tp, n) => {
      const a = r(tp.at - 0.3);
      html.push(`<div id="tap-${n}" class="clip tap" data-start="${a}" data-duration="${r(Math.min(0.75, T - a))}" data-track-index="3"><div id="tapd-${n}" class="tapdot" style="left:${px(tp.p.x - 42)}px;top:${px(tp.p.y - 42)}px"></div></div>`);
      js.push(`tl.fromTo("#tapd-${n}", { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.out" }, ${a});`);
      js.push(`tl.to("#tapd-${n}", { scale: 0.82, duration: 0.08, ease: "power2.out" }, ${r(tp.at - 0.06)});`);
      js.push(`tl.to("#tapd-${n}", { opacity: 0, scale: 1, duration: 0.25, ease: "power2.in" }, ${r(tp.at + 0.12)});`);
      sfx.push({ kind: 'click', at: tp.at - 0.02 });
      if (tp.end) js.push(`tl.set("#cta", { backgroundColor: "#A3DE22" }, ${r(tp.at - 0.05)});`);
    });
  }

  if (full) {
    html.push(`<div id="end" class="clip" data-start="${E}" data-duration="${r(T - E)}" data-track-index="2"><div id="flood"></div><div id="lock"><div id="mark"><span>V</span></div><div id="word-wrap"><div id="word">VINSORA</div></div></div><p id="end-line">${words('Websites, software &amp; business automation'.replace('&amp;', '&'), 'ew')}</p><div id="cta-wrap"><div id="cta"><span>Start a similar project</span><span id="cta-badge"><svg viewBox="0 0 24 24" width="${mobile ? 30 : 26}" height="${mobile ? 30 : 26}"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="#B6F23A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div></div></div>`);
    js.push(`tl.fromTo("#flood", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power3.inOut" }, ${E});`);
    js.push(`tl.to("#win", { scale: 0.94, x: ${px(W * 0.03)}, y: ${px(H * 0.03)}, duration: 0.5, ease: "power3.in" }, ${E});`);
    js.push(`tl.fromTo("#mark", { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.7)" }, ${r(E + 0.45)});`);
    js.push(`tl.fromTo("#word", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.out" }, ${r(E + 0.72)});`);
    js.push(`tl.fromTo(".ew", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.13, stagger: 0.06, ease: "power4.out" }, ${r(E + 1.15)});`);
    js.push(`tl.fromTo("#cta", { opacity: 0, scale: 0.94, filter: "blur(6px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.35, ease: "expo.out" }, ${r(E + 1.55)});`);
    sfx.push({ kind: 'whoosh', at: E + 0.22 });
    sfx.push({ kind: 'pop', at: E + 0.62 });
  }

  const audioTags = [];
  const vo = voice && full ? voice[mode] : null;
  const duck = vo ? 0.7 : 1;
  if (vo) vo.forEach((l, n) => audioTags.push(`<audio id="vo-${n}" class="clip" data-start="${l.at}" data-duration="${l.dur}" data-track-index="8" src="${l.src}" data-volume="1"></audio>`));
  if (audio && full) {
    if (audio.music) audioTags.push(`<audio id="music" class="clip" data-start="0" data-duration="${T}" data-track-index="5" src="${audio.music.src}" data-media-start="${audio.music.from ?? 0}" data-volume="${audio.music.volume ?? 0.55}" data-fade-in="0.4" data-fade-out="1.5"></audio>`);
    const counts = {};
    sfx.forEach((s, n) => {
      const list = audio.sfx?.[s.kind];
      if (!list || !list.length) return;
      counts[s.kind] = (counts[s.kind] ?? -1) + 1;
      const f = list[counts[s.kind] % list.length];
      const at = r(Math.max(0, s.at - (f.peak ?? 0) + 1 / 30));
      audioTags.push(`<audio id="sfx-${n}" class="clip" data-start="${at}" data-duration="${f.dur}" data-track-index="${s.kind === 'pop' ? 7 : 6}" src="${f.src}" data-volume="${r((f.volume ?? 0.8) * duck)}"></audio>`);
    });
  }

  const D = mobile
    ? { title: 92, kind: 34, line: 36, cap: 50, panelL: 70, panelT: 120, panelW: W - 140, capL: 56, capB: 150, mark: 124, markFont: 76, word: 96, endLine: 38, cta: 40, lockGap: 34 }
    : { title: 88, kind: 28, line: 32, cap: 44, panelL: 90, panelT: 0, panelW: win0.x - 90 - 60, capL: 72, capB: 72, mark: 132, markFont: 80, word: 120, endLine: 34, cta: 34, lockGap: 30 };

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      @font-face { font-family: "Plus Jakarta Sans"; src: url("assets/fonts/PlusJakartaSans.woff2") format("woff2"); font-weight: 200 800; font-style: normal; }
      :root { --ground: #F2F2F0; --ink: #111111; --accent: #B6F23A; --muted: #6B6B6B; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: var(--ground); }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: var(--ground); font-family: "Plus Jakarta Sans", sans-serif; color: var(--ink); }
      #win { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; overflow: hidden; transform-origin: 0 0; background: #111; box-shadow: 0 24px 60px rgba(17,17,17,0.18); z-index: 1; }
      #cam { position: absolute; left: 0; top: 0; width: ${px(CW)}px; height: ${px(CH)}px; transform-origin: 0 0; }
      .shot { position: absolute; left: 0; top: 0; width: ${px(CW)}px; height: ${px(CH)}px; object-fit: cover; }
      #panel { position: absolute; left: ${D.panelL}px; top: ${mobile ? D.panelT + 'px' : '0'}; width: ${D.panelW}px; height: ${mobile ? 'auto' : H + 'px'}; display: flex; flex-direction: column; justify-content: center; z-index: 2; }
      #t-title { font-size: ${D.title}px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.02; }
      .tl { display: block; }
      .tw, .lw, .cw, .ew { display: inline-block; }
      #t-kind { position: relative; display: inline-block; align-self: flex-start; margin-top: ${mobile ? 26 : 30}px; padding: 8px 16px; font-size: ${D.kind}px; font-weight: 800; letter-spacing: 0.01em; }
      #t-kind-fill { position: absolute; inset: 0; background: var(--accent); border-radius: 8px; transform-origin: 0 50%; }
      #t-kind-text { position: relative; }
      #t-line { margin-top: ${mobile ? 18 : 22}px; font-size: ${D.line}px; font-weight: 500; line-height: 1.3; color: #3a3a3a; }
      .cap { position: absolute; left: ${D.capL}px; bottom: ${D.capB}px; z-index: 3; }
      .cap-right { left: auto; right: ${D.capL}px; }
      .capbox { background: #F2F2F0; color: var(--ink); font-size: ${D.cap}px; font-weight: 800; letter-spacing: -0.01em; padding: ${mobile ? '22px 32px' : '18px 30px'}; border-radius: 14px; white-space: nowrap; box-shadow: 0 12px 30px rgba(0,0,0,0.25); }
      .acc { background: var(--accent); padding: 0 10px; border-radius: 8px; }
      #cursor { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; z-index: 6; pointer-events: none; }
      #cur { position: absolute; left: -4px; top: -3px; }
      #cur-g { transform-origin: 4px 3px; filter: drop-shadow(0 6px 10px rgba(0,0,0,0.35)); }
      .tap { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; z-index: 6; }
      .tapdot { position: absolute; width: 84px; height: 84px; border-radius: 50%; background: rgba(255,255,255,0.38); border: 3px solid #ffffff; box-shadow: 0 6px 18px rgba(0,0,0,0.35); }
      #end { position: absolute; inset: 0; z-index: 5; }
      #flood { position: absolute; inset: 0; background: var(--ink); }
      #lock { position: absolute; left: 0; right: 0; top: ${mobile ? 700 : 360}px; display: flex; align-items: center; justify-content: center; gap: ${D.lockGap}px; }
      #mark { width: ${D.mark}px; height: ${D.mark}px; border-radius: ${Math.round(D.mark * 0.22)}px; background: var(--accent); display: grid; place-items: center; font-size: ${D.markFont}px; font-weight: 800; color: var(--ink); }
      #word { font-size: ${D.word}px; font-weight: 800; letter-spacing: 0.04em; color: #ffffff; }
      #end-line { position: absolute; left: 0; right: 0; top: ${mobile ? 900 : 530}px; text-align: center; font-size: ${D.endLine}px; font-weight: 500; color: #A3A3A3; }
      #cta-wrap { position: absolute; left: 0; right: 0; top: ${mobile ? 1010 : 640}px; display: flex; justify-content: center; }
      #cta { display: flex; align-items: center; gap: 18px; background: var(--accent); color: var(--ink); font-size: ${D.cta}px; font-weight: 800; padding: ${mobile ? '18px 18px 18px 40px' : '14px 14px 14px 34px'}; border-radius: 999px; }
      #cta-badge { width: ${mobile ? 64 : 56}px; height: ${mobile ? 64 : 56}px; border-radius: 50%; background: var(--ink); display: grid; place-items: center; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${T}" data-width="${W}" data-height="${H}">
      <div id="win"><div id="cam">
        ${html.filter((h) => h.startsWith('<video')).join('\n        ')}
      </div></div>
      ${html.filter((h) => !h.startsWith('<video')).join('\n      ')}
      ${audioTags.join('\n      ')}
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      ${js.join('\n      ')}
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`;
}

const variants = [
  { name: 'full', mode: 'desktop', W: 1920, H: 1080, full: true },
  { name: 'mobile', mode: 'mobile', W: 1080, H: 1920, full: true },
  { name: 'preview', mode: 'desktop', W: 1920, H: 1080, full: false },
  { name: 'preview-mobile', mode: 'mobile', W: 1080, H: 1920, full: false },
];
const only = process.argv[3];
for (const v of variants) {
  if (only && only !== v.name) continue;
  const fm = v.H > v.W && copy.portraitFromDesktop ? 'desktop' : v.mode;
  const src = path.join(dir, 'footage', fm);
  if (!fs.existsSync(path.join(src, 'clips.json'))) continue;
  const out = path.join(dir, v.name);
  const foot = path.join(out, 'assets', 'footage', fm);
  fs.mkdirSync(foot, { recursive: true });
  fs.mkdirSync(path.join(out, 'assets', 'fonts'), { recursive: true });
  fs.copyFileSync(path.join(here, 'shared', 'fonts', 'PlusJakartaSans.woff2'), path.join(out, 'assets', 'fonts', 'PlusJakartaSans.woff2'));
  fs.copyFileSync(path.join(here, 'shared', 'hyperframes.json'), path.join(out, 'hyperframes.json'));
  for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.mp4'))) fs.copyFileSync(path.join(src, f), path.join(foot, f));
  if (audio && v.full) {
    fs.mkdirSync(path.join(out, 'assets', 'audio'), { recursive: true });
    for (const f of fs.readdirSync(path.join(here, 'shared', 'audio'))) fs.copyFileSync(path.join(here, 'shared', 'audio', f), path.join(out, 'assets', 'audio', f));
  }
  if (voice && v.full && voice[v.mode]) {
    fs.mkdirSync(path.join(out, 'assets', 'voice'), { recursive: true });
    for (const l of voice[v.mode]) fs.copyFileSync(path.join(here, l.src.replace('assets/', '')), path.join(out, l.src));
  }
  fs.writeFileSync(path.join(out, 'index.html'), build(v));
  console.log('wrote', v.name);
}
