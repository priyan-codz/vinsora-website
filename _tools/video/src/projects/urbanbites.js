import desktop from '../../public/urbanbites/desktop/flow.json';
import mobile from '../../public/urbanbites/mobile/flow.json';
import { makeSite } from './site';

export const urbanbites = makeSite({
  slug: 'urbanbites',
  title: 'UrbanBites Cafe',
  subtitle: 'A warm, responsive website for a city cafe',
  tags: ['HTML', 'CSS', 'JavaScript'],
  kind: 'WEBSITE',
  flows: { desktop, mobile },
  desktop: {
    zooms: { 4: { x: 180, y: 455, w: 1560, h: 510 } },
    preview: [[1, 40], [3, 40], [4, 60], [5, 40]],
  },
  mobile: {
    preview: [[1, 40], [2, 40], [3, 50], [4, 50]],
  },
});
