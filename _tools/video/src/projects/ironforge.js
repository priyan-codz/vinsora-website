import desktop from '../../public/ironforge/desktop/flow.json';
import mobile from '../../public/ironforge/mobile/flow.json';
import { makeSite } from './site';

export const ironforge = makeSite({
  slug: 'ironforge',
  title: 'IronForge Fitness',
  subtitle: 'A bold multi-page website for a modern gym',
  tags: ['HTML', 'CSS', 'JavaScript'],
  kind: 'WEBSITE',
  flows: { desktop, mobile },
  desktop: {
    zooms: { 5: { x: 715, y: 415, w: 490, h: 470 } },
    preview: [[1, 40], [3, 44], [5, 60], [6, 36]],
  },
  mobile: {
    preview: [[1, 50], [2, 48], [3, 50], [4, 50]],
  },
});
