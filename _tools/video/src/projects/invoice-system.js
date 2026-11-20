import flow from '../../public/invoice-system/flow.json';

const box = (step) => flow[step - 1].clicked?.box ?? null;
const img = (step) => `invoice-system/${flow[step - 1].file}`;

const captions = {
  1: 'Revenue, unpaid balance and work orders at a glance',
  2: 'Filter unpaid invoices in one click',
  3: 'Open any job as a print-ready document',
  4: 'Switch between Estimate and Invoice instantly',
  5: "Click 'Create Invoice' to bill a new job",
  6: 'Add customer and vehicle details, totals update automatically',
  7: 'Set business details once, used on every invoice',
  8: 'Manage spare parts and prices',
  9: 'Keep a labour list for faster billing',
};

const zooms = {
  1: { x: 224, y: 254, w: 1472, h: 126 },
  3: { x: 366, y: 602, w: 1190, h: 255 },
  6: { x: 278, y: 237, w: 900, h: 475 },
};

const zoomsVertical = {
  1: { x: 224, y: 254, w: 972, h: 126 },
  3: { x: 1155, y: 602, w: 401, h: 255 },
  6: { x: 278, y: 237, w: 900, h: 180 },
};

const holds ={ 1: 60, 2: 40, 3: 72, 4: 40, 5: 35, 6: 72, 7: 45, 8: 45, 9: 45 };

const screen = (step, opts = {}) => ({
  src: img(step),
  caption: captions[step],
  zoom: zooms[step] ?? null,
  zoomV: zoomsVertical[step] ?? null,
  focusX: [5, 6].includes(step) ? 740 : 960,
  click: step === 1 ? null : box(step),
  hold: holds[step],
  ...opts,
});

export const invoiceSystem = {
  title: 'Invoice System',
  subtitle: 'Offline billing and inventory app for a motorbike service shop',
  tags: ['React', 'Electron', 'Tailwind CSS'],
  full: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((s) => screen(s)),
  preview: [
    screen(2, { click: null, hold: 36 }),
    screen(3, { hold: 66 }),
    screen(6, { click: null, hold: 66 }),
    screen(8, { hold: 36 }),
  ],
};
