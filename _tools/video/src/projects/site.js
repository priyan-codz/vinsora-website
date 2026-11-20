const toScreens = (slug, mode, flow, cfg) =>
  flow.map((f) => ({
    step: f.step,
    src: `${slug}/${mode}/${f.file}`,
    caption: f.caption,
    click: f.action === 'click' ? f.clicked?.box ?? null : null,
    scroll: f.action === 'scroll',
    zoom: cfg.zooms?.[f.step] ?? null,
    hold: cfg.holds?.[f.step] ?? (f.step === 1 ? 60 : cfg.zooms?.[f.step] ? 72 : 48),
  }));

const pick = (screens, list) =>
  list.map(([step, hold, mode], i) => {
    const s = screens.find((x) => x.step === step);
    const keep = i > 0 && mode !== 'fade';
    return { ...s, hold, click: keep ? s.click : null, scroll: keep ? s.scroll : false };
  });

export const makeSite = ({ slug, flows, desktop, mobile, ...meta }) => {
  const d = toScreens(slug, 'desktop', flows.desktop, desktop);
  const m = toScreens(slug, 'mobile', flows.mobile, mobile);
  return {
    ...meta,
    native: true,
    full: d,
    preview: pick(d, desktop.preview),
    fullMobile: m,
    previewMobile: pick(m, mobile.preview),
  };
};
