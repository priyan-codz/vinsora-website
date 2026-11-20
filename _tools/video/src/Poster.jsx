import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/PlusJakartaSans';

const { fontFamily } = loadFont('normal', { weights: ['400', '600', '800'] });

const INK = '#111111';
const LIME = '#B6F23A';

const Browser = ({ src, x, y, w, ratio = 1080 / 1920, url }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, borderRadius: 18, overflow: 'hidden', background: '#1c1c1e', boxShadow: '0 40px 90px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08)' }}>
    <div style={{ height: 44, display: 'flex', alignItems: 'center', gap: 9, padding: '0 18px' }}>
      {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
        <div key={c} style={{ width: 13, height: 13, borderRadius: '50%', background: c }} />
      ))}
      <div style={{ marginLeft: 18, flex: 1, maxWidth: w * 0.42, height: 24, borderRadius: 999, background: '#2c2c2e', color: '#8e8e93', fontSize: 14, display: 'flex', alignItems: 'center', paddingLeft: 14 }}>{url}</div>
    </div>
    <Img src={staticFile(src)} style={{ display: 'block', width: w, height: w * ratio, objectFit: 'cover', objectPosition: 'top' }} />
  </div>
);

const Phone = ({ src, x, y, w }) => {
  const bezel = Math.round(w * 0.045);
  const inner = w - bezel * 2;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, padding: bezel, borderRadius: w * 0.16, background: '#0a0a0a', boxShadow: '0 40px 90px rgba(0,0,0,0.6), 0 0 0 2px #3a3a3c' }}>
      <div style={{ position: 'relative', width: inner, height: inner * (1920 / 1080), borderRadius: w * 0.12, overflow: 'hidden' }}>
        <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: inner * 0.025, left: '50%', transform: 'translateX(-50%)', width: inner * 0.3, height: inner * 0.075, borderRadius: 999, background: '#000' }} />
      </div>
    </div>
  );
};

const Backdrop = ({ glow }) => (
  <>
    <AbsoluteFill style={{ background: INK }} />
    <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${glow}, rgba(182,242,58,0.22), rgba(182,242,58,0) 55%)` }} />
  </>
);

const Label = ({ kind, size }) => (
  <div style={{ alignSelf: 'flex-start', border: `2px solid ${LIME}`, color: LIME, borderRadius: 999, padding: `${size * 0.35}px ${size}px`, fontSize: size, fontWeight: 800, letterSpacing: size * 0.18 }}>{kind}</div>
);

const Watch = ({ size }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.55, color: '#d6d6d2', fontSize: size, fontWeight: 600 }}>
    <div style={{ width: size * 1.9, height: size * 1.9, borderRadius: '50%', background: LIME, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 0, height: 0, borderTop: `${size * 0.42}px solid transparent`, borderBottom: `${size * 0.42}px solid transparent`, borderLeft: `${size * 0.66}px solid ${INK}`, marginLeft: size * 0.14 }} />
    </div>
    Watch walkthrough
  </div>
);

export const Poster = ({ meta, vertical }) => {
  const p = meta.poster;
  const kind = meta.kind ?? 'DESKTOP APP';
  if (!vertical) {
    return (
      <AbsoluteFill style={{ fontFamily }}>
        <Backdrop glow="78% 40%" />
        <div style={{ position: 'absolute', left: 120, top: 0, bottom: 0, width: 500, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34 }}>
          <Label kind={kind} size={22} />
          <div style={{ color: '#fff', fontSize: 92, fontWeight: 800, lineHeight: 1.0, letterSpacing: -3 }}>{meta.title}</div>
          <Watch size={30} />
        </div>
        <Browser src={p.main} x={790} y={230} w={1010} url={p.url} />
        {p.phone && <Phone src={p.phone} x={700} y={440} w={280} />}
        {p.second && <Browser src={p.second} x={690} y={575} w={540} url={p.url} />}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Backdrop glow="50% 62%" />
      <div style={{ position: 'absolute', left: 90, right: 90, top: 270, display: 'flex', flexDirection: 'column', gap: 34 }}>
        <Label kind={kind} size={24} />
        <div style={{ color: '#fff', fontSize: 108, fontWeight: 800, lineHeight: 1.0, letterSpacing: -3 }}>{meta.title}</div>
        <Watch size={32} />
      </div>
      <Browser src={p.main} x={70} y={740} w={940} url={p.url} />
      {p.phone && <Phone src={p.phone} x={580} y={1000} w={400} />}
      {p.second && <Browser src={p.second} x={250} y={1200} w={760} url={p.url} />}
    </AbsoluteFill>
  );
};
