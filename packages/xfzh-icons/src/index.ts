export interface XfIconDefinition {
  name: string
  viewBox: string
  paths: string[]
}

const vb = '0 0 24 24'

function icon(name: string, ...paths: string[]): XfIconDefinition {
  return { name, viewBox: vb, paths }
}

export const icons = {
  plus: icon('plus', 'M12 5v14', 'M5 12h14'),
  minus: icon('minus', 'M5 12h14'),
  close: icon('close', 'M6 6l12 12', 'M18 6L6 18'),
  check: icon('check', 'M5 12l5 5L19 7'),
  'chevron-down': icon('chevron-down', 'M6 9l6 6 6-6'),
  'chevron-up': icon('chevron-up', 'M6 15l6-6 6 6'),
  'chevron-left': icon('chevron-left', 'M15 6l-6 6 6 6'),
  'chevron-right': icon('chevron-right', 'M9 6l6 6-6 6'),
  search: icon('search', 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12z', 'M16 16l4 4'),
  user: icon('user', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M5 20a7 7 0 0 1 14 0'),
  info: icon(
    'info',
    'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z',
    'M12 11v5',
    'M12 8h.01',
  ),
  warning: icon('warning', 'M12 4l9 16H3L12 4z', 'M12 10v4', 'M12 17h.01'),
  success: icon(
    'success',
    'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z',
    'M8 12l3 3 5-6',
  ),
  error: icon(
    'error',
    'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z',
    'M9 9l6 6',
    'M15 9l-6 6',
  ),
  sun: icon(
    'sun',
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    'M12 3v2',
    'M12 19v2',
    'M5 12H3',
    'M21 12h-2',
    'M6.2 6.2l1.4 1.4',
    'M16.4 16.4l1.4 1.4',
    'M6.2 17.8l1.4-1.4',
    'M16.4 7.6l1.4-1.4',
  ),
  moon: icon('moon', 'M17 14.5A7 7 0 0 1 9.5 7 7 7 0 1 0 17 14.5z'),
  copy: icon('copy', 'M8 8h10v12H8z', 'M6 16H5V4h11v1'),
  link: icon('link', 'M10 13a5 5 0 0 0 7.5.5l1.5-1.5a5 5 0 0 0-7-7L11 6', 'M14 11a5 5 0 0 0-7.5-.5L5 12a5 5 0 0 0 7 7l1.5-1.5'),
  menu: icon('menu', 'M4 7h16', 'M4 12h16', 'M4 17h16'),
  home: icon('home', 'M4 11l8-7 8 7', 'M6 10v9h12v-9'),
  code: icon('code', 'M8 8l-4 4 4 4', 'M16 8l4 4-4 4', 'M13 6l-2 12'),
  book: icon('book', 'M5 5h10a3 3 0 0 1 3 3v11H8a3 3 0 0 0-3 3V5z', 'M5 19h10'),
  palette: icon(
    'palette',
    'M12 4a8 8 0 0 1 0 16h-1.2a2 2 0 0 1-2-2.4 2.4 2.4 0 0 1 2.4-2h.8a2 2 0 0 0 0-4h-.5',
    'M8 9h.01',
    'M10.5 7h.01',
    'M14 7h.01',
    'M16.5 9h.01',
  ),
  'arrow-right': icon('arrow-right', 'M5 12h14', 'M13 6l6 6-6 6'),
  'arrow-left': icon('arrow-left', 'M19 12H5', 'M11 6l-6 6 6 6'),
  external: icon('external', 'M10 6H6v12h12v-4', 'M12 12l7-7', 'M15 5h5v5'),
  more: icon('more', 'M6 12h.01', 'M12 12h.01', 'M18 12h.01'),
  eye: icon('eye', 'M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z', 'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'),
  calendar: icon('calendar', 'M6 6h12v13H6z', 'M6 10h12', 'M9 4v4', 'M15 4v4'),
  upload: icon('upload', 'M12 16V7', 'M8 11l4-4 4 4', 'M5 19h14'),
  download: icon('download', 'M12 8v9', 'M8 13l4 4 4-4', 'M5 19h14'),
  filter: icon('filter', 'M4 6h16l-6 7v5l-4 2v-7L4 6z'),
  settings: icon(
    'settings',
    'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    'M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.5-1 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1-1.5 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H8.5a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V8.5a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  ),
  star: icon('star', 'M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.8 7.2 18.9l.9-5.4-3.9-3.8 5.4-.8z'),
  loading: icon(
    'loading',
    'M12 4a8 8 0 1 1-8 8',
  ),
} as const satisfies Record<string, XfIconDefinition>

export type XfIconName = keyof typeof icons

export function getIcon(name: string): XfIconDefinition | undefined {
  return icons[name as XfIconName]
}

export const iconNames = Object.keys(icons) as XfIconName[]
