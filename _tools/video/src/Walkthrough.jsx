import React from 'react';
import { AbsoluteFill, Img, interpolate, Easing, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/PlusJakartaSans';

const { fontFamily } = loadFont('normal', { weights: ['400', '600', '800'] });

export const FPS = 30;
const M = 18;
const SF = 18;
const P = 6;
const F = 12;
const INK = '#111111';
const PAPER = '#F2F2F0';
const LIME = '#B6F23A';
const clampOpt = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const ease = Easing.bezier(0.45, 0, 0.2, 1);

export const buildTimeline = (screens, { intro = 0, outro = 0, loop = false, rest, sw = 1920, sh = 1080 }) => {
  let t = intro;
  let pos = rest;
  const items = [];
  const moves = [];
  const scrolls = [];
  screens.forEach((s, i) => {
    let start;
    let captionAt;
    if (i === 0) {
      start = 0;
      captionAt = intro;
    } else if (s.click) {
      const to = { x: s.click.x + s.click.w / 2, y: s.click.y + s.click.h / 2 };
      moves.push({ from: pos, to, start: t, end: t + M, box: s.click });
      pos = to;
      captionAt = t;
      start = t + M + P;
      t = start + F;
    } else if (s.scroll) {
      scrolls.push({ start: t, end: t + SF });
      captionAt = t;
      start = t;
      t += SF;
    } else {
      captionAt = t;
      start = t;
      t += F;
    }
    const holdStart = t;
    t += s.hold;
    items.push({ ...s, start, captionAt, holdStart, holdEnd: t });
  });
  return { items, moves, scrolls, screensEnd: t, total: loop ? t + F : t + outro, intro, loop, rest, sw, sh };
};

const cursorAt = (frame, tl) => {
  let p = tl.rest;
  for (const m of tl.moves) {
    if (frame < m.start) break;
    const k = ease(interpolate(frame, [m.start, m.end], [0, 1], clampOpt));
    p = { x: m.from.x + (m.to.x - m.from.x) * k, y: m.from.y + (m.to.y - m.from.y) * k };
  }
  return p;
};

const followKeys = (tl) => {
  const keys = [{ f: 0, x: tl.items[0].focusX ?? tl.sw / 2 }];
  const last = () => keys[keys.length - 1].x;
  tl.items.forEach((it, i) => {
    if (i === 0) return;
    const m = tl.moves.find((mm) => mm.end + P === it.start);
    if (m) {
      keys.push({ f: m.start, x: last() });
      keys.push({ f: m.end + P, x: m.to.x });
    }
    keys.push({ f: it.holdStart + 8, x: last() });
    keys.push({ f: it.holdStart + 28, x: it.focusX ?? tl.sw / 2 });
  });
  return keys;
};

const followAt = (frame, keys) => {
  if (frame <= keys[0].f) return keys[0].x;
  for (let i = 1; i < keys.length; i++) {
    if (frame <= keys[i].f) {
      const k = ease(interpolate(frame, [keys[i - 1].f, keys[i].f], [0, 1], clampOpt));
      return keys[i - 1].x + (keys[i].x - keys[i - 1].x) * k;
    }
  }
  return keys[keys.length - 1].x;
};

const cameraAt = (frame, tl, view) => {
  const SW = tl.sw;
  const SH = tl.sh;
  let z = 0;
  let region = null;
  for (const it of tl.items) {
    const r = view.follow ? it.zoomV ?? it.zoom : it.zoom;
    if (r && frame >= it.holdStart && frame <= it.holdEnd) {
      const a = interpolate(frame, [it.holdStart + 4, it.holdStart + 22], [0, 1], clampOpt);
      const b = interpolate(frame, [it.holdEnd - 18, it.holdEnd], [1, 0], clampOpt);
      z = ease(Math.min(a, b));
      region = r;
    }
  }
  const follow = view.follow ? { x: followAt(frame, followKeys(tl)), y: SH / 2 } : { x: SW / 2, y: SH / 2 };
  let s = view.base;
  let c = follow;
  if (region) {
    const fitScale = Math.min(view.w / region.w, view.h / region.h) * 0.9;
    const zs = fitScale < view.base ? Math.max(fitScale, view.w / SW) : Math.min(Math.max(fitScale, view.base * 1.15), view.base * 1.9);
    s = view.base + (zs - view.base) * z;
    const rc = { x: region.x + region.w / 2, y: region.y + region.h / 2 };
    c = { x: follow.x + (rc.x - follow.x) * z, y: follow.y + (rc.y - follow.y) * z };
  }
  const fit = (v, size, full) => {
    const half = size / (2 * s);
    return half >= full / 2 ? full / 2 : Math.min(Math.max(v, half), full - half);
  };
  return { s, cx: fit(c.x, view.w, SW), cy: fit(c.y, view.h, SH), z, region };
};

const Cursor = ({ x, y, scale }) => (
  <svg
    width={44}
    height={44}
    viewBox="0 0 24 24"
    style={{ position: 'absolute', left: x - 6, top: y - 3, transform: `scale(${scale})`, transformOrigin: '6px 3px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.35))' }}
  >
    <path d="M5 2.5 L5 20 L9.6 15.6 L12.6 22 L15.4 20.8 L12.5 14.5 L19 14.5 Z" fill="#fff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const Touch = ({ x, y, scale }) => (
  <div style={{ position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: '50%', background: 'rgba(255,255,255,0.45)', border: '4px solid #fff', boxShadow: '0 6px 18px rgba(0,0,0,0.35)', transform: `scale(${scale})` }} />
);

const ScrollHint = ({ tl, view }) => {
  const frame = useCurrentFrame();
  return tl.scrolls.map((sc, i) => {
    const o = interpolate(frame, [sc.start - 8, sc.start, sc.end, sc.end + 8], [0, 1, 1, 0], clampOpt);
    if (o <= 0) return null;
    if (view.touch) {
      const k = ease(interpolate(frame, [sc.start - 6, sc.end], [0, 1], clampOpt));
      const y = view.h * (0.7 - 0.32 * k);
      return <div key={i} style={{ position: 'absolute', left: view.w * 0.72 - 34, top: y - 34, width: 68, height: 68, borderRadius: '50%', background: 'rgba(255,255,255,0.45)', border: '4px solid #fff', boxShadow: '0 6px 18px rgba(0,0,0,0.35)', opacity: o }} />;
    }
    const bob = Math.sin((frame - sc.start) / 3) * 6;
    return (
      <div key={i} style={{ position: 'absolute', right: 70, top: view.h / 2 - 40, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(17,17,17,0.9)', color: '#fff', borderRadius: 999, padding: '18px 32px', fontSize: 34, fontWeight: 700, opacity: o }}>
        Scroll
        <div style={{ color: LIME, fontSize: 30, transform: `translateY(${bob}px)` }}>↓</div>
      </div>
    );
  });
};

const Stage = ({ tl, view }) => {
  const SW = tl.sw;
  const SH = tl.sh;
  const frame = useCurrentFrame();
  const cursor = cursorAt(frame, tl);
  const cam = cameraAt(frame, tl, view);
  const first = tl.moves[0];
  let cursorOpacity = first ? interpolate(frame, [first.start - 10, first.start], [0, 1], clampOpt) : 0;
  if (tl.loop) cursorOpacity *= interpolate(frame, [tl.screensEnd, tl.screensEnd + F], [1, 0], clampOpt);
  if (view.touch) cursorOpacity = Math.max(0, ...tl.moves.map((m) => interpolate(frame, [m.start - 8, m.start, m.end + P + 8, m.end + P + 18], [0, 1, 1, 0], clampOpt)));
  let press = 1;
  for (const m of tl.moves) {
    if (frame >= m.end && frame < m.end + P + 4) press = interpolate(frame, [m.end, m.end + 3, m.end + P + 4], [1, 0.82, 1], clampOpt);
  }
  return (
    <div style={{ position: 'absolute', left: view.x, top: view.y, width: view.w, height: view.h, overflow: 'hidden', background: '#fff', borderRadius: view.radius ?? 0 }}>
      <div style={{ position: 'absolute', width: SW, height: SH, transformOrigin: '0 0', transform: `translate(${view.w / 2 - cam.cx * cam.s}px, ${view.h / 2 - cam.cy * cam.s}px) scale(${cam.s})` }}>
        {tl.items.map((it, i) => {
          const next = tl.items[i + 1];
          let y = 0;
          let opacity = i === 0 ? 1 : interpolate(frame, [it.start, it.start + F], [0, 1], clampOpt);
          if (it.scroll) {
            const k = ease(interpolate(frame, [it.start, it.start + SF], [0, 1], clampOpt));
            opacity = k;
            y = SH * 0.12 * (1 - k);
          }
          if (next?.scroll && frame >= next.start) y = -SH * 0.06 * ease(interpolate(frame, [next.start, next.start + SF], [0, 1], clampOpt));
          if (opacity <= 0) return null;
          return <Img key={i} src={staticFile(it.src)} style={{ position: 'absolute', left: 0, top: 0, width: SW, height: SH, opacity, transform: `translateY(${y}px)` }} />;
        })}
        {tl.loop && (
          <Img src={staticFile(tl.items[0].src)} style={{ position: 'absolute', inset: 0, width: SW, height: SH, opacity: interpolate(frame, [tl.screensEnd, tl.screensEnd + F], [0, 1], clampOpt) }} />
        )}
        {cam.region && cam.z > 0 && (
          <div style={{ position: 'absolute', left: cam.region.x - 10, top: cam.region.y - 10, width: cam.region.w + 20, height: cam.region.h + 20, border: `${4 / cam.s}px solid ${LIME}`, borderRadius: 14, opacity: cam.z, boxShadow: `0 0 0 ${3000}px rgba(17,17,17,${0.28 * cam.z})` }} />
        )}
        {tl.moves.map((m, i) => {
          const o = interpolate(frame, [m.end - 6, m.end, m.end + P + F, m.end + P + F + 6], [0, 1, 1, 0], clampOpt);
          const r = interpolate(frame, [m.end, m.end + 20], [0, 70], clampOpt);
          const ro = interpolate(frame, [m.end, m.end + 20], [0.75, 0], clampOpt);
          if (o === 0 && ro === 0) return null;
          return (
            <React.Fragment key={i}>
              <div style={{ position: 'absolute', left: m.box.x - 8, top: m.box.y - 8, width: m.box.w + 16, height: m.box.h + 16, border: `3px solid ${LIME}`, borderRadius: 12, opacity: o, boxShadow: `0 0 24px ${LIME}88` }} />
              {frame >= m.end && <div style={{ position: 'absolute', left: m.to.x - r, top: m.to.y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: LIME, opacity: ro }} />}
            </React.Fragment>
          );
        })}
        {cursorOpacity > 0 && (
          <div style={{ opacity: cursorOpacity }}>
            {view.touch ? <Touch x={cursor.x} y={cursor.y} scale={press} /> : <Cursor x={cursor.x} y={cursor.y} scale={press / Math.max(1, cam.s / view.base)} />}
          </div>
        )}
      </div>
      <ScrollHint tl={tl} view={view} />
    </div>
  );
};

const captionOpacity = (frame, tl, i) => {
  const it = tl.items[i];
  const next = tl.items[i + 1]?.captionAt ?? tl.screensEnd;
  const startIn = i === 0 && tl.loop ? -8 : it.captionAt;
  let o = interpolate(frame, [startIn, startIn + 8, next - 6, next], [0, 1, 1, 0], clampOpt);
  if (i === 0 && tl.loop) o = Math.max(o, interpolate(frame, [tl.screensEnd, tl.screensEnd + 8], [0, 1], clampOpt));
  return o;
};

const Captions = ({ tl, layout, showCount }) => {
  const frame = useCurrentFrame();
  const n = tl.items.length;
  return tl.items.map((it, i) => {
    const o = captionOpacity(frame, tl, i);
    if (o <= 0) return null;
    const badge = (
      <div style={{ flex: 'none', width: layout.badge, height: layout.badge, borderRadius: '50%', background: LIME, color: INK, fontWeight: 800, fontSize: layout.badge * 0.42, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {showCount ? i + 1 : '›'}
      </div>
    );
    return (
      <div key={i} style={{ position: 'absolute', left: 0, right: 0, ...layout.pos, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${(1 - o) * 14}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, maxWidth: layout.max, background: layout.bg, borderRadius: layout.radius, padding: layout.pad, boxShadow: layout.bg === 'transparent' ? 'none' : '0 12px 40px rgba(0,0,0,0.25)' }}>
          {badge}
          <div style={{ color: '#fff', fontSize: layout.size, fontWeight: 700, lineHeight: 1.25 }}>{it.caption}</div>
          {showCount && <div style={{ flex: 'none', color: '#8a8a86', fontSize: layout.size * 0.6, fontWeight: 600, marginLeft: 6 }}>{i + 1}/{n}</div>}
        </div>
      </div>
    );
  });
};

const Card = ({ meta, start, end, mode, vertical }) => {
  const frame = useCurrentFrame();
  const o = mode === 'intro' ? interpolate(frame, [end - F, end], [1, 0], clampOpt) : interpolate(frame, [start, start + F], [0, 1], clampOpt);
  if (o <= 0) return null;
  const rise = mode === 'intro' ? interpolate(frame, [0, 18], [24, 0], { ...clampOpt, easing: ease }) : interpolate(frame, [start, start + 18], [24, 0], { ...clampOpt, easing: ease });
  const title = vertical ? 104 : 120;
  return (
    <AbsoluteFill style={{ background: INK, opacity: o, alignItems: 'center', justifyContent: 'center', padding: vertical ? 80 : 160 }}>
      <div style={{ transform: `translateY(${rise}px)`, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <div style={{ color: LIME, fontSize: 26, fontWeight: 800, letterSpacing: 6 }}>{mode === 'intro' ? 'PROJECT WALKTHROUGH' : 'LIKE WHAT YOU SEE?'}</div>
        <div style={{ color: '#fff', fontSize: title, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>{mode === 'intro' ? meta.title : "Let's build yours."}</div>
        {mode !== 'intro' && (
          <div style={{ color: '#b9b9b4', fontSize: vertical ? 38 : 40, lineHeight: 1.35, maxWidth: vertical ? 900 : 1400 }}>{`${meta.title}, built for a real client.`}</div>
        )}
        {mode !== 'intro' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: LIME, color: INK, borderRadius: 999, padding: '14px 14px 14px 36px', fontSize: 34, fontWeight: 800, marginTop: 12 }}>
            Start a Project
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: INK, color: LIME, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>→</div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Walkthrough = ({ meta, tl, vertical, native, showCount }) => {
  if (native) {
    return (
      <AbsoluteFill style={{ background: INK, fontFamily }}>
        <Stage tl={tl} view={{ x: 0, y: 0, w: 1080, h: 1920, base: 1, follow: false, touch: true }} />
        <Captions tl={tl} showCount={showCount} layout={{ pos: { bottom: 110 }, max: 980, bg: 'rgba(17,17,17,0.94)', radius: 40, pad: '20px 30px 20px 20px', size: 38, badge: 56 }} />
        {tl.intro > 0 && <Card meta={meta} start={0} end={tl.intro} mode="intro" vertical />}
        {!tl.loop && tl.total > tl.screensEnd && <Card meta={meta} start={tl.screensEnd} end={tl.total} mode="outro" vertical />}
      </AbsoluteFill>
    );
  }
  if (!vertical) {
    return (
      <AbsoluteFill style={{ background: PAPER, fontFamily }}>
        <Stage tl={tl} view={{ x: 0, y: 0, w: 1920, h: 1080, base: 1, follow: false }} />
        <Captions tl={tl} showCount={showCount} layout={{ pos: { bottom: 48 }, max: 1500, bg: 'rgba(17,17,17,0.94)', radius: 999, pad: '18px 34px 18px 18px', size: 34, badge: 52 }} />
        {tl.intro > 0 && <Card meta={meta} start={0} end={tl.intro} mode="intro" />}
        {!tl.loop && tl.total > tl.screensEnd && <Card meta={meta} start={tl.screensEnd} end={tl.total} mode="outro" />}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: INK, fontFamily }}>
      <div style={{ position: 'absolute', left: 64, right: 64, top: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: '#fff', fontSize: 54, fontWeight: 800, letterSpacing: -1 }}>{meta.title}</div>
        <div style={{ color: LIME, fontSize: 24, fontWeight: 800, letterSpacing: 4 }}>{meta.kind ?? 'DESKTOP APP'}</div>
      </div>
      <Stage tl={tl} view={{ x: 0, y: 236, w: 1080, h: 1404, base: 1.2, follow: true }} />
      <Captions tl={tl} showCount={showCount} layout={{ pos: { top: 1640, height: 280, alignItems: 'center' }, max: 960, bg: 'transparent', radius: 0, pad: 0, size: 46, badge: 64 }} />
      {tl.intro > 0 && <Card meta={meta} start={0} end={tl.intro} mode="intro" vertical />}
      {!tl.loop && tl.total > tl.screensEnd && <Card meta={meta} start={tl.screensEnd} end={tl.total} mode="outro" vertical />}
    </AbsoluteFill>
  );
};
