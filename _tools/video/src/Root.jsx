import React from 'react';
import { Composition } from 'remotion';
import { Walkthrough, buildTimeline, FPS } from './Walkthrough';
import { Poster } from './Poster';
import { invoiceSystem } from './projects/invoice-system';
import { kariMotors } from './projects/kari-motors';
import { ironforge } from './projects/ironforge';
import { urbanbites } from './projects/urbanbites';

const projects = { 'invoice-system': invoiceSystem, 'kari-motors': kariMotors, ironforge, urbanbites };

const posters = {
  'invoice-system': { main: 'invoice-system/01-dashboard.png', second: 'invoice-system/03-invoice-preview.png', url: 'invoice-system.demo' },
  'kari-motors': { main: 'kari-motors/desktop/01-hero.png', phone: 'kari-motors/mobile/01-hero.png', url: 'speedway-website.demo' },
  ironforge: { main: 'ironforge/desktop/01-home.png', phone: 'ironforge/mobile/01-home.png', url: 'ironforge-fitness.demo' },
  urbanbites: { main: 'urbanbites/desktop/01-home.png', phone: 'urbanbites/mobile/01-home.png', url: 'urbanbites-cafe.demo' },
};

const wideRest = { x: 1150, y: 760 };
const full = { intro: 54, outro: 66 };

const variantsFor = (meta) => [
  { id: 'full', w: 1920, h: 1080, key: 'full', opts: { ...full, rest: wideRest }, props: { showCount: true } },
  { id: 'preview', w: 1920, h: 1080, key: 'preview', opts: { loop: true, rest: wideRest }, props: { showCount: false } },
  meta.native
    ? { id: 'full-mobile', w: 1080, h: 1920, key: 'fullMobile', opts: { ...full, rest: { x: 700, y: 1300 }, sw: 1080, sh: 1920 }, props: { native: true, showCount: true } }
    : { id: 'full-mobile', w: 1080, h: 1920, key: 'full', opts: { ...full, rest: { x: 1300, y: 520 } }, props: { vertical: true, showCount: true } },
  meta.native
    ? { id: 'preview-mobile', w: 1080, h: 1920, key: 'previewMobile', opts: { loop: true, rest: { x: 700, y: 1300 }, sw: 1080, sh: 1920 }, props: { native: true, showCount: false } }
    : { id: 'preview-mobile', w: 1080, h: 1920, key: 'preview', opts: { loop: true, rest: { x: 1300, y: 520 } }, props: { vertical: true, showCount: false } },
];

export const Root = () => (
  <>
    {Object.entries(projects).flatMap(([slug, meta]) =>
      variantsFor(meta).map((v) => {
        const tl = buildTimeline(meta[v.key], v.opts);
        return (
          <Composition
            key={`${slug}-${v.id}`}
            id={`${slug}-${v.id}`}
            component={Walkthrough}
            durationInFrames={tl.total}
            fps={FPS}
            width={v.w}
            height={v.h}
            defaultProps={{ meta, tl, ...v.props }}
          />
        );
      })
    )}
    {Object.entries(projects).flatMap(([slug, meta]) =>
      [false, true].map((vertical) => (
        <Composition
          key={`${slug}-poster${vertical ? '-mobile' : ''}`}
          id={`${slug}-poster${vertical ? '-mobile' : ''}`}
          component={Poster}
          durationInFrames={1}
          fps={FPS}
          width={vertical ? 1080 : 1920}
          height={vertical ? 1920 : 1080}
          defaultProps={{ meta: { ...meta, poster: posters[slug] }, vertical }}
        />
      ))
    )}
  </>
);
