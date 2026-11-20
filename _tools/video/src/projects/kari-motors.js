import desktop from '../../public/kari-motors/desktop/flow.json';
import mobile from '../../public/kari-motors/mobile/flow.json';
import { makeSite } from './site';

export const kariMotors = makeSite({
  slug: 'kari-motors',
  title: 'Speedway Website',
  subtitle: 'A cinematic website redesign for a motorsport race circuit',
  tags: ['React', 'Vite', 'Tailwind CSS'],
  kind: 'WEBSITE',
  flows: { desktop, mobile },
  desktop: {
    zooms: { 2: { x: 850, y: 340, w: 965, h: 640 } },
    preview: [[1, 40], [2, 56], [3, 48], [7, 36]],
  },
  mobile: {
    preview: [[1, 50], [2, 44], [3, 56], [6, 48]],
  },
});
