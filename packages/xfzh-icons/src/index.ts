/** 溪浮札痕线性图标 */
export interface XfIconNode {
  tag: 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon'
  attrs: Record<string, string | number | boolean>
}

export interface XfIconDefinition {
  name: string
  viewBox: string
  nodes: XfIconNode[]
}

function icon(name: string, nodes: XfIconNode[]): XfIconDefinition {
  return { name, viewBox: '0 0 24 24', nodes }
}

export const icons = {
  'arrow-up': icon('arrow-up', [
    { tag: 'path', attrs: {"d":"m5 12 7-7 7 7"} },
    { tag: 'path', attrs: {"d":"M12 19V5"} },
  ]),
  'arrow-down': icon('arrow-down', [
    { tag: 'path', attrs: {"d":"M12 5v14"} },
    { tag: 'path', attrs: {"d":"m19 12-7 7-7-7"} },
  ]),
  'arrow-left': icon('arrow-left', [
    { tag: 'path', attrs: {"d":"m12 19-7-7 7-7"} },
    { tag: 'path', attrs: {"d":"M19 12H5"} },
  ]),
  'arrow-right': icon('arrow-right', [
    { tag: 'path', attrs: {"d":"M5 12h14"} },
    { tag: 'path', attrs: {"d":"m12 5 7 7-7 7"} },
  ]),
  'arrow-up-left': icon('arrow-up-left', [
    { tag: 'path', attrs: {"d":"M7 17V7h10"} },
    { tag: 'path', attrs: {"d":"M17 17 7 7"} },
  ]),
  'arrow-up-right': icon('arrow-up-right', [
    { tag: 'path', attrs: {"d":"M7 7h10v10"} },
    { tag: 'path', attrs: {"d":"M7 17 17 7"} },
  ]),
  'arrow-down-left': icon('arrow-down-left', [
    { tag: 'path', attrs: {"d":"M17 7 7 17"} },
    { tag: 'path', attrs: {"d":"M17 17H7V7"} },
  ]),
  'arrow-down-right': icon('arrow-down-right', [
    { tag: 'path', attrs: {"d":"m7 7 10 10"} },
    { tag: 'path', attrs: {"d":"M17 7v10H7"} },
  ]),
  'chevron-up': icon('chevron-up', [
    { tag: 'path', attrs: {"d":"m18 15-6-6-6 6"} },
  ]),
  'chevron-down': icon('chevron-down', [
    { tag: 'path', attrs: {"d":"m6 9 6 6 6-6"} },
  ]),
  'chevron-left': icon('chevron-left', [
    { tag: 'path', attrs: {"d":"m15 18-6-6 6-6"} },
  ]),
  'chevron-right': icon('chevron-right', [
    { tag: 'path', attrs: {"d":"m9 18 6-6-6-6"} },
  ]),
  'chevrons-up': icon('chevrons-up', [
    { tag: 'path', attrs: {"d":"m17 11-5-5-5 5"} },
    { tag: 'path', attrs: {"d":"m17 18-5-5-5 5"} },
  ]),
  'chevrons-down': icon('chevrons-down', [
    { tag: 'path', attrs: {"d":"m7 6 5 5 5-5"} },
    { tag: 'path', attrs: {"d":"m7 13 5 5 5-5"} },
  ]),
  'chevrons-left': icon('chevrons-left', [
    { tag: 'path', attrs: {"d":"m11 17-5-5 5-5"} },
    { tag: 'path', attrs: {"d":"m18 17-5-5 5-5"} },
  ]),
  'chevrons-right': icon('chevrons-right', [
    { tag: 'path', attrs: {"d":"m6 17 5-5-5-5"} },
    { tag: 'path', attrs: {"d":"m13 17 5-5-5-5"} },
  ]),
  'corner-up-left': icon('corner-up-left', [
    { tag: 'polyline', attrs: {"points":"9 14 4 9 9 4"} },
    { tag: 'path', attrs: {"d":"M20 20v-7a4 4 0 0 0-4-4H4"} },
  ]),
  'corner-up-right': icon('corner-up-right', [
    { tag: 'polyline', attrs: {"points":"15 14 20 9 15 4"} },
    { tag: 'path', attrs: {"d":"M4 20v-7a4 4 0 0 1 4-4h12"} },
  ]),
  'move-up': icon('move-up', [
    { tag: 'path', attrs: {"d":"M8 6L12 2L16 6"} },
    { tag: 'path', attrs: {"d":"M12 2V22"} },
  ]),
  'move-down': icon('move-down', [
    { tag: 'path', attrs: {"d":"M8 18L12 22L16 18"} },
    { tag: 'path', attrs: {"d":"M12 2V22"} },
  ]),
  'undo': icon('undo', [
    { tag: 'path', attrs: {"d":"M9 14 4 9l5-5"} },
    { tag: 'path', attrs: {"d":"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"} },
  ]),
  'redo': icon('redo', [
    { tag: 'path', attrs: {"d":"m15 14 5-5-5-5"} },
    { tag: 'path', attrs: {"d":"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"} },
  ]),
  'plus': icon('plus', [
    { tag: 'path', attrs: {"d":"M5 12h14"} },
    { tag: 'path', attrs: {"d":"M12 5v14"} },
  ]),
  'minus': icon('minus', [
    { tag: 'path', attrs: {"d":"M5 12h14"} },
  ]),
  'close': icon('close', [
    { tag: 'path', attrs: {"d":"M18 6 6 18"} },
    { tag: 'path', attrs: {"d":"m6 6 12 12"} },
  ]),
  'check': icon('check', [
    { tag: 'path', attrs: {"d":"M20 6 9 17l-5-5"} },
  ]),
  'search': icon('search', [
    { tag: 'circle', attrs: {"cx":"11","cy":"11","r":"8"} },
    { tag: 'path', attrs: {"d":"m21 21-4.3-4.3"} },
  ]),
  'pencil': icon('pencil', [
    { tag: 'path', attrs: {"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"} },
    { tag: 'path', attrs: {"d":"m15 5 4 4"} },
  ]),
  'trash': icon('trash', [
    { tag: 'path', attrs: {"d":"M3 6h18"} },
    { tag: 'path', attrs: {"d":"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"} },
    { tag: 'path', attrs: {"d":"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"} },
    { tag: 'line', attrs: {"x1":"10","x2":"10","y1":"11","y2":"17"} },
    { tag: 'line', attrs: {"x1":"14","x2":"14","y1":"11","y2":"17"} },
  ]),
  'copy': icon('copy', [
    { tag: 'rect', attrs: {"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"} },
    { tag: 'path', attrs: {"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"} },
  ]),
  'clipboard': icon('clipboard', [
    { tag: 'rect', attrs: {"width":"8","height":"4","x":"8","y":"2","rx":"1","ry":"1"} },
    { tag: 'path', attrs: {"d":"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"} },
  ]),
  'paste': icon('paste', [
    { tag: 'path', attrs: {"d":"M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z"} },
    { tag: 'path', attrs: {"d":"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10"} },
    { tag: 'path', attrs: {"d":"m17 10 4 4-4 4"} },
  ]),
  'save': icon('save', [
    { tag: 'path', attrs: {"d":"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"} },
    { tag: 'path', attrs: {"d":"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"} },
    { tag: 'path', attrs: {"d":"M7 3v4a1 1 0 0 0 1 1h7"} },
  ]),
  'share': icon('share', [
    { tag: 'circle', attrs: {"cx":"18","cy":"5","r":"3"} },
    { tag: 'circle', attrs: {"cx":"6","cy":"12","r":"3"} },
    { tag: 'circle', attrs: {"cx":"18","cy":"19","r":"3"} },
    { tag: 'line', attrs: {"x1":"8.59","x2":"15.42","y1":"13.51","y2":"17.49"} },
    { tag: 'line', attrs: {"x1":"15.41","x2":"8.59","y1":"6.51","y2":"10.49"} },
  ]),
  'download': icon('download', [
    { tag: 'path', attrs: {"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"} },
    { tag: 'polyline', attrs: {"points":"7 10 12 15 17 10"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12","y1":"15","y2":"3"} },
  ]),
  'upload': icon('upload', [
    { tag: 'path', attrs: {"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"} },
    { tag: 'polyline', attrs: {"points":"17 8 12 3 7 8"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12","y1":"3","y2":"15"} },
  ]),
  'refresh-cw': icon('refresh-cw', [
    { tag: 'path', attrs: {"d":"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"} },
    { tag: 'path', attrs: {"d":"M21 3v5h-5"} },
    { tag: 'path', attrs: {"d":"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"} },
    { tag: 'path', attrs: {"d":"M8 16H3v5"} },
  ]),
  'rotate-ccw': icon('rotate-ccw', [
    { tag: 'path', attrs: {"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"} },
    { tag: 'path', attrs: {"d":"M3 3v5h5"} },
  ]),
  'rotate-cw': icon('rotate-cw', [
    { tag: 'path', attrs: {"d":"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"} },
    { tag: 'path', attrs: {"d":"M21 3v5h-5"} },
  ]),
  'filter': icon('filter', [
    { tag: 'polygon', attrs: {"points":"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"} },
  ]),
  'settings': icon('settings', [
    { tag: 'path', attrs: {"d":"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"3"} },
  ]),
  'sliders': icon('sliders', [
    { tag: 'line', attrs: {"x1":"21","x2":"14","y1":"4","y2":"4"} },
    { tag: 'line', attrs: {"x1":"10","x2":"3","y1":"4","y2":"4"} },
    { tag: 'line', attrs: {"x1":"21","x2":"12","y1":"12","y2":"12"} },
    { tag: 'line', attrs: {"x1":"8","x2":"3","y1":"12","y2":"12"} },
    { tag: 'line', attrs: {"x1":"21","x2":"16","y1":"20","y2":"20"} },
    { tag: 'line', attrs: {"x1":"12","x2":"3","y1":"20","y2":"20"} },
    { tag: 'line', attrs: {"x1":"14","x2":"14","y1":"2","y2":"6"} },
    { tag: 'line', attrs: {"x1":"8","x2":"8","y1":"10","y2":"14"} },
    { tag: 'line', attrs: {"x1":"16","x2":"16","y1":"18","y2":"22"} },
  ]),
  'more': icon('more', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"1"} },
    { tag: 'circle', attrs: {"cx":"19","cy":"12","r":"1"} },
    { tag: 'circle', attrs: {"cx":"5","cy":"12","r":"1"} },
  ]),
  'more-vertical': icon('more-vertical', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"1"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"5","r":"1"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"19","r":"1"} },
  ]),
  'external': icon('external', [
    { tag: 'path', attrs: {"d":"M15 3h6v6"} },
    { tag: 'path', attrs: {"d":"M10 14 21 3"} },
    { tag: 'path', attrs: {"d":"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"} },
  ]),
  'link': icon('link', [
    { tag: 'path', attrs: {"d":"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"} },
    { tag: 'path', attrs: {"d":"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"} },
  ]),
  'unlink': icon('unlink', [
    { tag: 'path', attrs: {"d":"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"} },
    { tag: 'path', attrs: {"d":"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"} },
    { tag: 'line', attrs: {"x1":"8","x2":"8","y1":"2","y2":"5"} },
    { tag: 'line', attrs: {"x1":"2","x2":"5","y1":"8","y2":"8"} },
    { tag: 'line', attrs: {"x1":"16","x2":"16","y1":"19","y2":"22"} },
    { tag: 'line', attrs: {"x1":"19","x2":"22","y1":"16","y2":"16"} },
  ]),
  'lock': icon('lock', [
    { tag: 'rect', attrs: {"width":"18","height":"11","x":"3","y":"11","rx":"2","ry":"2"} },
    { tag: 'path', attrs: {"d":"M7 11V7a5 5 0 0 1 10 0v4"} },
  ]),
  'unlock': icon('unlock', [
    { tag: 'rect', attrs: {"width":"18","height":"11","x":"3","y":"11","rx":"2","ry":"2"} },
    { tag: 'path', attrs: {"d":"M7 11V7a5 5 0 0 1 9.9-1"} },
  ]),
  'eye': icon('eye', [
    { tag: 'path', attrs: {"d":"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"3"} },
  ]),
  'eye-off': icon('eye-off', [
    { tag: 'path', attrs: {"d":"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"} },
    { tag: 'path', attrs: {"d":"M14.084 14.158a3 3 0 0 1-4.242-4.242"} },
    { tag: 'path', attrs: {"d":"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"} },
    { tag: 'path', attrs: {"d":"m2 2 20 20"} },
  ]),
  'zoom-in': icon('zoom-in', [
    { tag: 'circle', attrs: {"cx":"11","cy":"11","r":"8"} },
    { tag: 'line', attrs: {"x1":"21","x2":"16.65","y1":"21","y2":"16.65"} },
    { tag: 'line', attrs: {"x1":"11","x2":"11","y1":"8","y2":"14"} },
    { tag: 'line', attrs: {"x1":"8","x2":"14","y1":"11","y2":"11"} },
  ]),
  'zoom-out': icon('zoom-out', [
    { tag: 'circle', attrs: {"cx":"11","cy":"11","r":"8"} },
    { tag: 'line', attrs: {"x1":"21","x2":"16.65","y1":"21","y2":"16.65"} },
    { tag: 'line', attrs: {"x1":"8","x2":"14","y1":"11","y2":"11"} },
  ]),
  'maximize': icon('maximize', [
    { tag: 'path', attrs: {"d":"M8 3H5a2 2 0 0 0-2 2v3"} },
    { tag: 'path', attrs: {"d":"M21 8V5a2 2 0 0 0-2-2h-3"} },
    { tag: 'path', attrs: {"d":"M3 16v3a2 2 0 0 0 2 2h3"} },
    { tag: 'path', attrs: {"d":"M16 21h3a2 2 0 0 0 2-2v-3"} },
  ]),
  'minimize': icon('minimize', [
    { tag: 'path', attrs: {"d":"M8 3v3a2 2 0 0 1-2 2H3"} },
    { tag: 'path', attrs: {"d":"M21 8h-3a2 2 0 0 1-2-2V3"} },
    { tag: 'path', attrs: {"d":"M3 16h3a2 2 0 0 1 2 2v3"} },
    { tag: 'path', attrs: {"d":"M16 21v-3a2 2 0 0 1 2-2h3"} },
  ]),
  'expand': icon('expand', [
    { tag: 'polyline', attrs: {"points":"15 3 21 3 21 9"} },
    { tag: 'polyline', attrs: {"points":"9 21 3 21 3 15"} },
    { tag: 'line', attrs: {"x1":"21","x2":"14","y1":"3","y2":"10"} },
    { tag: 'line', attrs: {"x1":"3","x2":"10","y1":"21","y2":"14"} },
  ]),
  'collapse': icon('collapse', [
    { tag: 'polyline', attrs: {"points":"4 14 10 14 10 20"} },
    { tag: 'polyline', attrs: {"points":"20 10 14 10 14 4"} },
    { tag: 'line', attrs: {"x1":"14","x2":"21","y1":"10","y2":"3"} },
    { tag: 'line', attrs: {"x1":"3","x2":"10","y1":"21","y2":"14"} },
  ]),
  'move': icon('move', [
    { tag: 'path', attrs: {"d":"M12 2v20"} },
    { tag: 'path', attrs: {"d":"m15 19-3 3-3-3"} },
    { tag: 'path', attrs: {"d":"m19 9 3 3-3 3"} },
    { tag: 'path', attrs: {"d":"M2 12h20"} },
    { tag: 'path', attrs: {"d":"m5 9-3 3 3 3"} },
    { tag: 'path', attrs: {"d":"m9 5 3-3 3 3"} },
  ]),
  'pin': icon('pin', [
    { tag: 'path', attrs: {"d":"M12 17v5"} },
    { tag: 'path', attrs: {"d":"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"} },
  ]),
  'pin-off': icon('pin-off', [
    { tag: 'path', attrs: {"d":"M12 17v5"} },
    { tag: 'path', attrs: {"d":"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89"} },
    { tag: 'path', attrs: {"d":"m2 2 20 20"} },
    { tag: 'path', attrs: {"d":"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11"} },
  ]),
  'scissors': icon('scissors', [
    { tag: 'circle', attrs: {"cx":"6","cy":"6","r":"3"} },
    { tag: 'path', attrs: {"d":"M8.12 8.12 12 12"} },
    { tag: 'path', attrs: {"d":"M20 4 8.12 15.88"} },
    { tag: 'circle', attrs: {"cx":"6","cy":"18","r":"3"} },
    { tag: 'path', attrs: {"d":"M14.8 14.8 20 20"} },
  ]),
  'replace': icon('replace', [
    { tag: 'path', attrs: {"d":"M14 4a2 2 0 0 1 2-2"} },
    { tag: 'path', attrs: {"d":"M16 10a2 2 0 0 1-2-2"} },
    { tag: 'path', attrs: {"d":"M20 2a2 2 0 0 1 2 2"} },
    { tag: 'path', attrs: {"d":"M22 8a2 2 0 0 1-2 2"} },
    { tag: 'path', attrs: {"d":"m3 7 3 3 3-3"} },
    { tag: 'path', attrs: {"d":"M6 10V5a3 3 0 0 1 3-3h1"} },
    { tag: 'rect', attrs: {"x":"2","y":"14","width":"8","height":"8","rx":"2"} },
  ]),
  'info': icon('info', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'path', attrs: {"d":"M12 16v-4"} },
    { tag: 'path', attrs: {"d":"M12 8h.01"} },
  ]),
  'warning': icon('warning', [
    { tag: 'path', attrs: {"d":"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"} },
    { tag: 'path', attrs: {"d":"M12 9v4"} },
    { tag: 'path', attrs: {"d":"M12 17h.01"} },
  ]),
  'success': icon('success', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'path', attrs: {"d":"m9 12 2 2 4-4"} },
  ]),
  'error': icon('error', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'path', attrs: {"d":"m15 9-6 6"} },
    { tag: 'path', attrs: {"d":"m9 9 6 6"} },
  ]),
  'circle-alert': icon('circle-alert', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12","y1":"8","y2":"12"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12.01","y1":"16","y2":"16"} },
  ]),
  'circle-help': icon('circle-help', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'path', attrs: {"d":"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"} },
    { tag: 'path', attrs: {"d":"M12 17h.01"} },
  ]),
  'ban': icon('ban', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'path', attrs: {"d":"m4.9 4.9 14.2 14.2"} },
  ]),
  'badge-check': icon('badge-check', [
    { tag: 'path', attrs: {"d":"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"} },
    { tag: 'path', attrs: {"d":"m9 12 2 2 4-4"} },
  ]),
  'shield': icon('shield', [
    { tag: 'path', attrs: {"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} },
  ]),
  'shield-check': icon('shield-check', [
    { tag: 'path', attrs: {"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} },
    { tag: 'path', attrs: {"d":"m9 12 2 2 4-4"} },
  ]),
  'shield-alert': icon('shield-alert', [
    { tag: 'path', attrs: {"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} },
    { tag: 'path', attrs: {"d":"M12 8v4"} },
    { tag: 'path', attrs: {"d":"M12 16h.01"} },
  ]),
  'user': icon('user', [
    { tag: 'path', attrs: {"d":"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"7","r":"4"} },
  ]),
  'users': icon('users', [
    { tag: 'path', attrs: {"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} },
    { tag: 'circle', attrs: {"cx":"9","cy":"7","r":"4"} },
    { tag: 'path', attrs: {"d":"M22 21v-2a4 4 0 0 0-3-3.87"} },
    { tag: 'path', attrs: {"d":"M16 3.13a4 4 0 0 1 0 7.75"} },
  ]),
  'user-plus': icon('user-plus', [
    { tag: 'path', attrs: {"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} },
    { tag: 'circle', attrs: {"cx":"9","cy":"7","r":"4"} },
    { tag: 'line', attrs: {"x1":"19","x2":"19","y1":"8","y2":"14"} },
    { tag: 'line', attrs: {"x1":"22","x2":"16","y1":"11","y2":"11"} },
  ]),
  'user-minus': icon('user-minus', [
    { tag: 'path', attrs: {"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} },
    { tag: 'circle', attrs: {"cx":"9","cy":"7","r":"4"} },
    { tag: 'line', attrs: {"x1":"22","x2":"16","y1":"11","y2":"11"} },
  ]),
  'user-check': icon('user-check', [
    { tag: 'path', attrs: {"d":"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} },
    { tag: 'circle', attrs: {"cx":"9","cy":"7","r":"4"} },
    { tag: 'polyline', attrs: {"points":"16 11 18 13 22 9"} },
  ]),
  'log-in': icon('log-in', [
    { tag: 'path', attrs: {"d":"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"} },
    { tag: 'polyline', attrs: {"points":"10 17 15 12 10 7"} },
    { tag: 'line', attrs: {"x1":"15","x2":"3","y1":"12","y2":"12"} },
  ]),
  'log-out': icon('log-out', [
    { tag: 'path', attrs: {"d":"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"} },
    { tag: 'polyline', attrs: {"points":"16 17 21 12 16 7"} },
    { tag: 'line', attrs: {"x1":"21","x2":"9","y1":"12","y2":"12"} },
  ]),
  'key': icon('key', [
    { tag: 'path', attrs: {"d":"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"} },
    { tag: 'path', attrs: {"d":"m21 2-9.6 9.6"} },
    { tag: 'circle', attrs: {"cx":"7.5","cy":"15.5","r":"5.5"} },
  ]),
  'fingerprint': icon('fingerprint', [
    { tag: 'path', attrs: {"d":"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"} },
    { tag: 'path', attrs: {"d":"M14 13.12c0 2.38 0 6.38-1 8.88"} },
    { tag: 'path', attrs: {"d":"M17.29 21.02c.12-.6.43-2.3.5-3.02"} },
    { tag: 'path', attrs: {"d":"M2 12a10 10 0 0 1 18-6"} },
    { tag: 'path', attrs: {"d":"M2 16h.01"} },
    { tag: 'path', attrs: {"d":"M21.8 16c.2-2 .131-5.354 0-6"} },
    { tag: 'path', attrs: {"d":"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"} },
    { tag: 'path', attrs: {"d":"M8.65 22c.21-.66.45-1.32.57-2"} },
    { tag: 'path', attrs: {"d":"M9 6.8a6 6 0 0 1 9 5.2v2"} },
  ]),
  'file': icon('file', [
    { tag: 'path', attrs: {"d":"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"} },
    { tag: 'path', attrs: {"d":"M14 2v4a2 2 0 0 0 2 2h4"} },
  ]),
  'file-text': icon('file-text', [
    { tag: 'path', attrs: {"d":"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"} },
    { tag: 'path', attrs: {"d":"M14 2v4a2 2 0 0 0 2 2h4"} },
    { tag: 'path', attrs: {"d":"M10 9H8"} },
    { tag: 'path', attrs: {"d":"M16 13H8"} },
    { tag: 'path', attrs: {"d":"M16 17H8"} },
  ]),
  'file-plus': icon('file-plus', [
    { tag: 'path', attrs: {"d":"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"} },
    { tag: 'path', attrs: {"d":"M14 2v4a2 2 0 0 0 2 2h4"} },
    { tag: 'path', attrs: {"d":"M9 15h6"} },
    { tag: 'path', attrs: {"d":"M12 18v-6"} },
  ]),
  'folder': icon('folder', [
    { tag: 'path', attrs: {"d":"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"} },
  ]),
  'folder-open': icon('folder-open', [
    { tag: 'path', attrs: {"d":"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"} },
  ]),
  'folder-plus': icon('folder-plus', [
    { tag: 'path', attrs: {"d":"M12 10v6"} },
    { tag: 'path', attrs: {"d":"M9 13h6"} },
    { tag: 'path', attrs: {"d":"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"} },
  ]),
  'image': icon('image', [
    { tag: 'rect', attrs: {"width":"18","height":"18","x":"3","y":"3","rx":"2","ry":"2"} },
    { tag: 'circle', attrs: {"cx":"9","cy":"9","r":"2"} },
    { tag: 'path', attrs: {"d":"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"} },
  ]),
  'images': icon('images', [
    { tag: 'path', attrs: {"d":"M18 22H4a2 2 0 0 1-2-2V6"} },
    { tag: 'path', attrs: {"d":"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"8","r":"2"} },
    { tag: 'rect', attrs: {"width":"16","height":"16","x":"6","y":"2","rx":"2"} },
  ]),
  'paperclip': icon('paperclip', [
    { tag: 'path', attrs: {"d":"M13.234 20.252 21 12.3"} },
    { tag: 'path', attrs: {"d":"m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486"} },
  ]),
  'inbox': icon('inbox', [
    { tag: 'polyline', attrs: {"points":"22 12 16 12 14 15 10 15 8 12 2 12"} },
    { tag: 'path', attrs: {"d":"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"} },
  ]),
  'archive': icon('archive', [
    { tag: 'rect', attrs: {"width":"20","height":"5","x":"2","y":"3","rx":"1"} },
    { tag: 'path', attrs: {"d":"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"} },
    { tag: 'path', attrs: {"d":"M10 12h4"} },
  ]),
  'book': icon('book', [
    { tag: 'path', attrs: {"d":"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"} },
  ]),
  'book-open': icon('book-open', [
    { tag: 'path', attrs: {"d":"M12 7v14"} },
    { tag: 'path', attrs: {"d":"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"} },
  ]),
  'bookmark': icon('bookmark', [
    { tag: 'path', attrs: {"d":"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"} },
  ]),
  'clipboard-list': icon('clipboard-list', [
    { tag: 'rect', attrs: {"width":"8","height":"4","x":"8","y":"2","rx":"1","ry":"1"} },
    { tag: 'path', attrs: {"d":"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"} },
    { tag: 'path', attrs: {"d":"M12 11h4"} },
    { tag: 'path', attrs: {"d":"M12 16h4"} },
    { tag: 'path', attrs: {"d":"M8 11h.01"} },
    { tag: 'path', attrs: {"d":"M8 16h.01"} },
  ]),
  'mail': icon('mail', [
    { tag: 'rect', attrs: {"width":"20","height":"16","x":"2","y":"4","rx":"2"} },
    { tag: 'path', attrs: {"d":"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"} },
  ]),
  'mail-open': icon('mail-open', [
    { tag: 'path', attrs: {"d":"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"} },
    { tag: 'path', attrs: {"d":"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"} },
  ]),
  'message-square': icon('message-square', [
    { tag: 'path', attrs: {"d":"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"} },
  ]),
  'message-circle': icon('message-circle', [
    { tag: 'path', attrs: {"d":"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"} },
  ]),
  'phone': icon('phone', [
    { tag: 'path', attrs: {"d":"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"} },
  ]),
  'phone-call': icon('phone-call', [
    { tag: 'path', attrs: {"d":"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"} },
    { tag: 'path', attrs: {"d":"M14.05 2a9 9 0 0 1 8 7.94"} },
    { tag: 'path', attrs: {"d":"M14.05 6A5 5 0 0 1 18 10"} },
  ]),
  'send': icon('send', [
    { tag: 'path', attrs: {"d":"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"} },
    { tag: 'path', attrs: {"d":"m21.854 2.147-10.94 10.939"} },
  ]),
  'bell': icon('bell', [
    { tag: 'path', attrs: {"d":"M10.268 21a2 2 0 0 0 3.464 0"} },
    { tag: 'path', attrs: {"d":"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"} },
  ]),
  'bell-off': icon('bell-off', [
    { tag: 'path', attrs: {"d":"M10.268 21a2 2 0 0 0 3.464 0"} },
    { tag: 'path', attrs: {"d":"M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742"} },
    { tag: 'path', attrs: {"d":"m2 2 20 20"} },
    { tag: 'path', attrs: {"d":"M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05"} },
  ]),
  'at-sign': icon('at-sign', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"4"} },
    { tag: 'path', attrs: {"d":"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"} },
  ]),
  'play': icon('play', [
    { tag: 'polygon', attrs: {"points":"6 3 20 12 6 21 6 3"} },
  ]),
  'pause': icon('pause', [
    { tag: 'rect', attrs: {"x":"14","y":"4","width":"4","height":"16","rx":"1"} },
    { tag: 'rect', attrs: {"x":"6","y":"4","width":"4","height":"16","rx":"1"} },
  ]),
  'square': icon('square', [
    { tag: 'rect', attrs: {"width":"18","height":"18","x":"3","y":"3","rx":"2"} },
  ]),
  'skip-back': icon('skip-back', [
    { tag: 'polygon', attrs: {"points":"19 20 9 12 19 4 19 20"} },
    { tag: 'line', attrs: {"x1":"5","x2":"5","y1":"19","y2":"5"} },
  ]),
  'skip-forward': icon('skip-forward', [
    { tag: 'polygon', attrs: {"points":"5 4 15 12 5 20 5 4"} },
    { tag: 'line', attrs: {"x1":"19","x2":"19","y1":"5","y2":"19"} },
  ]),
  'rewind': icon('rewind', [
    { tag: 'polygon', attrs: {"points":"11 19 2 12 11 5 11 19"} },
    { tag: 'polygon', attrs: {"points":"22 19 13 12 22 5 22 19"} },
  ]),
  'fast-forward': icon('fast-forward', [
    { tag: 'polygon', attrs: {"points":"13 19 22 12 13 5 13 19"} },
    { tag: 'polygon', attrs: {"points":"2 19 11 12 2 5 2 19"} },
  ]),
  'volume': icon('volume', [
    { tag: 'path', attrs: {"d":"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"} },
    { tag: 'path', attrs: {"d":"M16 9a5 5 0 0 1 0 6"} },
    { tag: 'path', attrs: {"d":"M19.364 18.364a9 9 0 0 0 0-12.728"} },
  ]),
  'volume-x': icon('volume-x', [
    { tag: 'path', attrs: {"d":"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"} },
    { tag: 'line', attrs: {"x1":"22","x2":"16","y1":"9","y2":"15"} },
    { tag: 'line', attrs: {"x1":"16","x2":"22","y1":"9","y2":"15"} },
  ]),
  'mic': icon('mic', [
    { tag: 'path', attrs: {"d":"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"} },
    { tag: 'path', attrs: {"d":"M19 10v2a7 7 0 0 1-14 0v-2"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12","y1":"19","y2":"22"} },
  ]),
  'mic-off': icon('mic-off', [
    { tag: 'line', attrs: {"x1":"2","x2":"22","y1":"2","y2":"22"} },
    { tag: 'path', attrs: {"d":"M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"} },
    { tag: 'path', attrs: {"d":"M5 10v2a7 7 0 0 0 12 5"} },
    { tag: 'path', attrs: {"d":"M15 9.34V5a3 3 0 0 0-5.68-1.33"} },
    { tag: 'path', attrs: {"d":"M9 9v3a3 3 0 0 0 5.12 2.12"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12","y1":"19","y2":"22"} },
  ]),
  'camera': icon('camera', [
    { tag: 'path', attrs: {"d":"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"13","r":"3"} },
  ]),
  'video': icon('video', [
    { tag: 'path', attrs: {"d":"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"} },
    { tag: 'rect', attrs: {"x":"2","y":"6","width":"14","height":"12","rx":"2"} },
  ]),
  'film': icon('film', [
    { tag: 'rect', attrs: {"width":"18","height":"18","x":"3","y":"3","rx":"2"} },
    { tag: 'path', attrs: {"d":"M7 3v18"} },
    { tag: 'path', attrs: {"d":"M3 7.5h4"} },
    { tag: 'path', attrs: {"d":"M3 12h18"} },
    { tag: 'path', attrs: {"d":"M3 16.5h4"} },
    { tag: 'path', attrs: {"d":"M17 3v18"} },
    { tag: 'path', attrs: {"d":"M17 7.5h4"} },
    { tag: 'path', attrs: {"d":"M17 16.5h4"} },
  ]),
  'music': icon('music', [
    { tag: 'path', attrs: {"d":"M9 18V5l12-2v13"} },
    { tag: 'circle', attrs: {"cx":"6","cy":"18","r":"3"} },
    { tag: 'circle', attrs: {"cx":"18","cy":"16","r":"3"} },
  ]),
  'headphones': icon('headphones', [
    { tag: 'path', attrs: {"d":"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"} },
  ]),
  'home': icon('home', [
    { tag: 'path', attrs: {"d":"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"} },
    { tag: 'path', attrs: {"d":"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"} },
  ]),
  'menu': icon('menu', [
    { tag: 'line', attrs: {"x1":"4","x2":"20","y1":"12","y2":"12"} },
    { tag: 'line', attrs: {"x1":"4","x2":"20","y1":"6","y2":"6"} },
    { tag: 'line', attrs: {"x1":"4","x2":"20","y1":"18","y2":"18"} },
  ]),
  'layout-grid': icon('layout-grid', [
    { tag: 'rect', attrs: {"width":"7","height":"7","x":"3","y":"3","rx":"1"} },
    { tag: 'rect', attrs: {"width":"7","height":"7","x":"14","y":"3","rx":"1"} },
    { tag: 'rect', attrs: {"width":"7","height":"7","x":"14","y":"14","rx":"1"} },
    { tag: 'rect', attrs: {"width":"7","height":"7","x":"3","y":"14","rx":"1"} },
  ]),
  'layout-list': icon('layout-list', [
    { tag: 'rect', attrs: {"width":"7","height":"7","x":"3","y":"3","rx":"1"} },
    { tag: 'rect', attrs: {"width":"7","height":"7","x":"3","y":"14","rx":"1"} },
    { tag: 'path', attrs: {"d":"M14 4h7"} },
    { tag: 'path', attrs: {"d":"M14 9h7"} },
    { tag: 'path', attrs: {"d":"M14 15h7"} },
    { tag: 'path', attrs: {"d":"M14 20h7"} },
  ]),
  'list': icon('list', [
    { tag: 'path', attrs: {"d":"M3 12h.01"} },
    { tag: 'path', attrs: {"d":"M3 18h.01"} },
    { tag: 'path', attrs: {"d":"M3 6h.01"} },
    { tag: 'path', attrs: {"d":"M8 12h13"} },
    { tag: 'path', attrs: {"d":"M8 18h13"} },
    { tag: 'path', attrs: {"d":"M8 6h13"} },
  ]),
  'list-ordered': icon('list-ordered', [
    { tag: 'path', attrs: {"d":"M10 12h11"} },
    { tag: 'path', attrs: {"d":"M10 18h11"} },
    { tag: 'path', attrs: {"d":"M10 6h11"} },
    { tag: 'path', attrs: {"d":"M4 10h2"} },
    { tag: 'path', attrs: {"d":"M4 6h1v4"} },
    { tag: 'path', attrs: {"d":"M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"} },
  ]),
  'panel-left': icon('panel-left', [
    { tag: 'rect', attrs: {"width":"18","height":"18","x":"3","y":"3","rx":"2"} },
    { tag: 'path', attrs: {"d":"M9 3v18"} },
  ]),
  'columns': icon('columns', [
    { tag: 'rect', attrs: {"width":"18","height":"18","x":"3","y":"3","rx":"2"} },
    { tag: 'path', attrs: {"d":"M12 3v18"} },
  ]),
  'app-window': icon('app-window', [
    { tag: 'rect', attrs: {"x":"2","y":"4","width":"20","height":"16","rx":"2"} },
    { tag: 'path', attrs: {"d":"M10 4v4"} },
    { tag: 'path', attrs: {"d":"M2 8h20"} },
    { tag: 'path', attrs: {"d":"M6 4v4"} },
  ]),
  'calendar': icon('calendar', [
    { tag: 'path', attrs: {"d":"M8 2v4"} },
    { tag: 'path', attrs: {"d":"M16 2v4"} },
    { tag: 'rect', attrs: {"width":"18","height":"18","x":"3","y":"4","rx":"2"} },
    { tag: 'path', attrs: {"d":"M3 10h18"} },
  ]),
  'calendar-days': icon('calendar-days', [
    { tag: 'path', attrs: {"d":"M8 2v4"} },
    { tag: 'path', attrs: {"d":"M16 2v4"} },
    { tag: 'rect', attrs: {"width":"18","height":"18","x":"3","y":"4","rx":"2"} },
    { tag: 'path', attrs: {"d":"M3 10h18"} },
    { tag: 'path', attrs: {"d":"M8 14h.01"} },
    { tag: 'path', attrs: {"d":"M12 14h.01"} },
    { tag: 'path', attrs: {"d":"M16 14h.01"} },
    { tag: 'path', attrs: {"d":"M8 18h.01"} },
    { tag: 'path', attrs: {"d":"M12 18h.01"} },
    { tag: 'path', attrs: {"d":"M16 18h.01"} },
  ]),
  'clock': icon('clock', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'polyline', attrs: {"points":"12 6 12 12 16 14"} },
  ]),
  'history': icon('history', [
    { tag: 'path', attrs: {"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"} },
    { tag: 'path', attrs: {"d":"M3 3v5h5"} },
    { tag: 'path', attrs: {"d":"M12 7v5l4 2"} },
  ]),
  'timer': icon('timer', [
    { tag: 'line', attrs: {"x1":"10","x2":"14","y1":"2","y2":"2"} },
    { tag: 'line', attrs: {"x1":"12","x2":"15","y1":"14","y2":"11"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"14","r":"8"} },
  ]),
  'hourglass': icon('hourglass', [
    { tag: 'path', attrs: {"d":"M5 22h14"} },
    { tag: 'path', attrs: {"d":"M5 2h14"} },
    { tag: 'path', attrs: {"d":"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"} },
    { tag: 'path', attrs: {"d":"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"} },
  ]),
  'heart': icon('heart', [
    { tag: 'path', attrs: {"d":"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"} },
  ]),
  'heart-off': icon('heart-off', [
    { tag: 'line', attrs: {"x1":"2","y1":"2","x2":"22","y2":"22"} },
    { tag: 'path', attrs: {"d":"M16.5 16.5 12 21l-7-7c-1.5-1.45-3-3.2-3-5.5a5.5 5.5 0 0 1 2.14-4.35"} },
    { tag: 'path', attrs: {"d":"M8.76 3.1c1.15.22 2.13.78 3.24 1.9 1.5-1.5 2.74-2 4.5-2A5.5 5.5 0 0 1 22 8.5c0 2.12-1.3 3.78-2.67 5.17"} },
  ]),
  'star': icon('star', [
    { tag: 'path', attrs: {"d":"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"} },
  ]),
  'shopping-cart': icon('shopping-cart', [
    { tag: 'circle', attrs: {"cx":"8","cy":"21","r":"1"} },
    { tag: 'circle', attrs: {"cx":"19","cy":"21","r":"1"} },
    { tag: 'path', attrs: {"d":"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"} },
  ]),
  'shopping-bag': icon('shopping-bag', [
    { tag: 'path', attrs: {"d":"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"} },
    { tag: 'path', attrs: {"d":"M3 6h18"} },
    { tag: 'path', attrs: {"d":"M16 10a4 4 0 0 1-8 0"} },
  ]),
  'credit-card': icon('credit-card', [
    { tag: 'rect', attrs: {"width":"20","height":"14","x":"2","y":"5","rx":"2"} },
    { tag: 'line', attrs: {"x1":"2","x2":"22","y1":"10","y2":"10"} },
  ]),
  'tag': icon('tag', [
    { tag: 'path', attrs: {"d":"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"} },
    { tag: 'circle', attrs: {"cx":"7.5","cy":"7.5","r":".5","fill":"currentColor"} },
  ]),
  'gift': icon('gift', [
    { tag: 'rect', attrs: {"x":"3","y":"8","width":"18","height":"4","rx":"1"} },
    { tag: 'path', attrs: {"d":"M12 8v13"} },
    { tag: 'path', attrs: {"d":"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"} },
    { tag: 'path', attrs: {"d":"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"} },
  ]),
  'wallet': icon('wallet', [
    { tag: 'path', attrs: {"d":"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"} },
    { tag: 'path', attrs: {"d":"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"} },
  ]),
  'percent': icon('percent', [
    { tag: 'line', attrs: {"x1":"19","x2":"5","y1":"5","y2":"19"} },
    { tag: 'circle', attrs: {"cx":"6.5","cy":"6.5","r":"2.5"} },
    { tag: 'circle', attrs: {"cx":"17.5","cy":"17.5","r":"2.5"} },
  ]),
  'monitor': icon('monitor', [
    { tag: 'rect', attrs: {"width":"20","height":"14","x":"2","y":"3","rx":"2"} },
    { tag: 'line', attrs: {"x1":"8","x2":"16","y1":"21","y2":"21"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12","y1":"17","y2":"21"} },
  ]),
  'smartphone': icon('smartphone', [
    { tag: 'rect', attrs: {"width":"14","height":"20","x":"5","y":"2","rx":"2","ry":"2"} },
    { tag: 'path', attrs: {"d":"M12 18h.01"} },
  ]),
  'tablet': icon('tablet', [
    { tag: 'rect', attrs: {"width":"16","height":"20","x":"4","y":"2","rx":"2","ry":"2"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12.01","y1":"18","y2":"18"} },
  ]),
  'laptop': icon('laptop', [
    { tag: 'path', attrs: {"d":"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"} },
  ]),
  'wifi': icon('wifi', [
    { tag: 'path', attrs: {"d":"M12 20h.01"} },
    { tag: 'path', attrs: {"d":"M2 8.82a15 15 0 0 1 20 0"} },
    { tag: 'path', attrs: {"d":"M5 12.859a10 10 0 0 1 14 0"} },
    { tag: 'path', attrs: {"d":"M8.5 16.429a5 5 0 0 1 7 0"} },
  ]),
  'wifi-off': icon('wifi-off', [
    { tag: 'path', attrs: {"d":"M12 20h.01"} },
    { tag: 'path', attrs: {"d":"M8.5 16.429a5 5 0 0 1 7 0"} },
    { tag: 'path', attrs: {"d":"M5 12.859a10 10 0 0 1 5.17-2.69"} },
    { tag: 'path', attrs: {"d":"M19 12.859a10 10 0 0 0-2.007-1.523"} },
    { tag: 'path', attrs: {"d":"M2 8.82a15 15 0 0 1 4.177-2.643"} },
    { tag: 'path', attrs: {"d":"M22 8.82a15 15 0 0 0-11.288-3.764"} },
    { tag: 'path', attrs: {"d":"m2 2 20 20"} },
  ]),
  'bluetooth': icon('bluetooth', [
    { tag: 'path', attrs: {"d":"m7 7 10 10-5 5V2l5 5L7 17"} },
  ]),
  'battery': icon('battery', [
    { tag: 'rect', attrs: {"width":"16","height":"10","x":"2","y":"7","rx":"2","ry":"2"} },
    { tag: 'line', attrs: {"x1":"22","x2":"22","y1":"11","y2":"13"} },
  ]),
  'battery-charging': icon('battery-charging', [
    { tag: 'path', attrs: {"d":"M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"} },
    { tag: 'path', attrs: {"d":"M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"} },
    { tag: 'path', attrs: {"d":"m11 7-3 5h4l-3 5"} },
    { tag: 'line', attrs: {"x1":"22","x2":"22","y1":"11","y2":"13"} },
  ]),
  'printer': icon('printer', [
    { tag: 'path', attrs: {"d":"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"} },
    { tag: 'path', attrs: {"d":"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"} },
    { tag: 'rect', attrs: {"x":"6","y":"14","width":"12","height":"8","rx":"1"} },
  ]),
  'cpu': icon('cpu', [
    { tag: 'rect', attrs: {"width":"16","height":"16","x":"4","y":"4","rx":"2"} },
    { tag: 'rect', attrs: {"width":"6","height":"6","x":"9","y":"9","rx":"1"} },
    { tag: 'path', attrs: {"d":"M15 2v2"} },
    { tag: 'path', attrs: {"d":"M15 20v2"} },
    { tag: 'path', attrs: {"d":"M2 15h2"} },
    { tag: 'path', attrs: {"d":"M2 9h2"} },
    { tag: 'path', attrs: {"d":"M20 15h2"} },
    { tag: 'path', attrs: {"d":"M20 9h2"} },
    { tag: 'path', attrs: {"d":"M9 2v2"} },
    { tag: 'path', attrs: {"d":"M9 20v2"} },
  ]),
  'database': icon('database', [
    { tag: 'path', attrs: {"d":"M3 5V19A9 3 0 0 0 21 19V5"} },
    { tag: 'path', attrs: {"d":"M3 12A9 3 0 0 0 21 12"} },
  ]),
  'server': icon('server', [
    { tag: 'rect', attrs: {"width":"20","height":"8","x":"2","y":"2","rx":"2","ry":"2"} },
    { tag: 'rect', attrs: {"width":"20","height":"8","x":"2","y":"14","rx":"2","ry":"2"} },
    { tag: 'line', attrs: {"x1":"6","x2":"6.01","y1":"6","y2":"6"} },
    { tag: 'line', attrs: {"x1":"6","x2":"6.01","y1":"18","y2":"18"} },
  ]),
  'globe': icon('globe', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'path', attrs: {"d":"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"} },
    { tag: 'path', attrs: {"d":"M2 12h20"} },
  ]),
  'map-pin': icon('map-pin', [
    { tag: 'path', attrs: {"d":"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"10","r":"3"} },
  ]),
  'map': icon('map', [
    { tag: 'path', attrs: {"d":"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"} },
    { tag: 'path', attrs: {"d":"M15 5.764v15"} },
    { tag: 'path', attrs: {"d":"M9 3.236v15"} },
  ]),
  'compass': icon('compass', [
    { tag: 'path', attrs: {"d":"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
  ]),
  'type': icon('type', [
    { tag: 'polyline', attrs: {"points":"4 7 4 4 20 4 20 7"} },
    { tag: 'line', attrs: {"x1":"9","x2":"15","y1":"20","y2":"20"} },
    { tag: 'line', attrs: {"x1":"12","x2":"12","y1":"4","y2":"20"} },
  ]),
  'bold': icon('bold', [
    { tag: 'path', attrs: {"d":"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"} },
  ]),
  'italic': icon('italic', [
    { tag: 'line', attrs: {"x1":"19","x2":"10","y1":"4","y2":"4"} },
    { tag: 'line', attrs: {"x1":"14","x2":"5","y1":"20","y2":"20"} },
    { tag: 'line', attrs: {"x1":"15","x2":"9","y1":"4","y2":"20"} },
  ]),
  'underline': icon('underline', [
    { tag: 'path', attrs: {"d":"M6 4v6a6 6 0 0 0 12 0V4"} },
    { tag: 'line', attrs: {"x1":"4","x2":"20","y1":"20","y2":"20"} },
  ]),
  'strikethrough': icon('strikethrough', [
    { tag: 'path', attrs: {"d":"M16 4H9a3 3 0 0 0-2.83 4"} },
    { tag: 'path', attrs: {"d":"M14 12a4 4 0 0 1 0 8H6"} },
    { tag: 'line', attrs: {"x1":"4","x2":"20","y1":"12","y2":"12"} },
  ]),
  'align-left': icon('align-left', [
    { tag: 'path', attrs: {"d":"M15 12H3"} },
    { tag: 'path', attrs: {"d":"M17 18H3"} },
    { tag: 'path', attrs: {"d":"M21 6H3"} },
  ]),
  'align-center': icon('align-center', [
    { tag: 'path', attrs: {"d":"M17 12H7"} },
    { tag: 'path', attrs: {"d":"M19 18H5"} },
    { tag: 'path', attrs: {"d":"M21 6H3"} },
  ]),
  'align-right': icon('align-right', [
    { tag: 'path', attrs: {"d":"M21 12H9"} },
    { tag: 'path', attrs: {"d":"M21 18H7"} },
    { tag: 'path', attrs: {"d":"M21 6H3"} },
  ]),
  'align-justify': icon('align-justify', [
    { tag: 'path', attrs: {"d":"M3 12h18"} },
    { tag: 'path', attrs: {"d":"M3 18h18"} },
    { tag: 'path', attrs: {"d":"M3 6h18"} },
  ]),
  'quote': icon('quote', [
    { tag: 'path', attrs: {"d":"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"} },
    { tag: 'path', attrs: {"d":"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"} },
  ]),
  'sun': icon('sun', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"4"} },
    { tag: 'path', attrs: {"d":"M12 2v2"} },
    { tag: 'path', attrs: {"d":"M12 20v2"} },
    { tag: 'path', attrs: {"d":"m4.93 4.93 1.41 1.41"} },
    { tag: 'path', attrs: {"d":"m17.66 17.66 1.41 1.41"} },
    { tag: 'path', attrs: {"d":"M2 12h2"} },
    { tag: 'path', attrs: {"d":"M20 12h2"} },
    { tag: 'path', attrs: {"d":"m6.34 17.66-1.41 1.41"} },
    { tag: 'path', attrs: {"d":"m19.07 4.93-1.41 1.41"} },
  ]),
  'moon': icon('moon', [
    { tag: 'path', attrs: {"d":"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"} },
  ]),
  'cloud': icon('cloud', [
    { tag: 'path', attrs: {"d":"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"} },
  ]),
  'cloud-rain': icon('cloud-rain', [
    { tag: 'path', attrs: {"d":"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"} },
    { tag: 'path', attrs: {"d":"M16 14v6"} },
    { tag: 'path', attrs: {"d":"M8 14v6"} },
    { tag: 'path', attrs: {"d":"M12 16v6"} },
  ]),
  'cloud-sun': icon('cloud-sun', [
    { tag: 'path', attrs: {"d":"M12 2v2"} },
    { tag: 'path', attrs: {"d":"m4.93 4.93 1.41 1.41"} },
    { tag: 'path', attrs: {"d":"M20 12h2"} },
    { tag: 'path', attrs: {"d":"m19.07 4.93-1.41 1.41"} },
    { tag: 'path', attrs: {"d":"M15.947 12.65a4 4 0 0 0-5.925-4.128"} },
    { tag: 'path', attrs: {"d":"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"} },
  ]),
  'snowflake': icon('snowflake', [
    { tag: 'path', attrs: {"d":"m10 20-1.25-2.5L6 18"} },
    { tag: 'path', attrs: {"d":"M10 4 8.75 6.5 6 6"} },
    { tag: 'path', attrs: {"d":"m14 20 1.25-2.5L18 18"} },
    { tag: 'path', attrs: {"d":"m14 4 1.25 2.5L18 6"} },
    { tag: 'path', attrs: {"d":"m17 21-3-6h-4"} },
    { tag: 'path', attrs: {"d":"m17 3-3 6 1.5 3"} },
    { tag: 'path', attrs: {"d":"M2 12h6.5L10 9"} },
    { tag: 'path', attrs: {"d":"m20 10-1.5 2 1.5 2"} },
    { tag: 'path', attrs: {"d":"M22 12h-6.5L14 15"} },
    { tag: 'path', attrs: {"d":"m4 10 1.5 2L4 14"} },
    { tag: 'path', attrs: {"d":"m7 21 3-6-1.5-3"} },
    { tag: 'path', attrs: {"d":"m7 3 3 6h4"} },
  ]),
  'zap': icon('zap', [
    { tag: 'path', attrs: {"d":"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"} },
  ]),
  'flame': icon('flame', [
    { tag: 'path', attrs: {"d":"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"} },
  ]),
  'droplet': icon('droplet', [
    { tag: 'path', attrs: {"d":"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"} },
  ]),
  'leaf': icon('leaf', [
    { tag: 'path', attrs: {"d":"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"} },
    { tag: 'path', attrs: {"d":"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"} },
  ]),
  'sparkles': icon('sparkles', [
    { tag: 'path', attrs: {"d":"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"} },
    { tag: 'path', attrs: {"d":"M20 3v4"} },
    { tag: 'path', attrs: {"d":"M22 5h-4"} },
    { tag: 'path', attrs: {"d":"M4 17v2"} },
    { tag: 'path', attrs: {"d":"M5 18H3"} },
  ]),
  'code': icon('code', [
    { tag: 'polyline', attrs: {"points":"16 18 22 12 16 6"} },
    { tag: 'polyline', attrs: {"points":"8 6 2 12 8 18"} },
  ]),
  'code-xml': icon('code-xml', [
    { tag: 'path', attrs: {"d":"m18 16 4-4-4-4"} },
    { tag: 'path', attrs: {"d":"m6 8-4 4 4 4"} },
    { tag: 'path', attrs: {"d":"m14.5 4-5 16"} },
  ]),
  'terminal': icon('terminal', [
    { tag: 'polyline', attrs: {"points":"4 17 10 11 4 5"} },
    { tag: 'line', attrs: {"x1":"12","x2":"20","y1":"19","y2":"19"} },
  ]),
  'bug': icon('bug', [
    { tag: 'path', attrs: {"d":"m8 2 1.88 1.88"} },
    { tag: 'path', attrs: {"d":"M14.12 3.88 16 2"} },
    { tag: 'path', attrs: {"d":"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"} },
    { tag: 'path', attrs: {"d":"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"} },
    { tag: 'path', attrs: {"d":"M12 20v-9"} },
    { tag: 'path', attrs: {"d":"M6.53 9C4.6 8.8 3 7.1 3 5"} },
    { tag: 'path', attrs: {"d":"M6 13H2"} },
    { tag: 'path', attrs: {"d":"M3 21c0-2.1 1.7-3.9 3.8-4"} },
    { tag: 'path', attrs: {"d":"M20.97 5c0 2.1-1.6 3.8-3.5 4"} },
    { tag: 'path', attrs: {"d":"M22 13h-4"} },
    { tag: 'path', attrs: {"d":"M17.2 17c2.1.1 3.8 1.9 3.8 4"} },
  ]),
  'git-branch': icon('git-branch', [
    { tag: 'line', attrs: {"x1":"6","x2":"6","y1":"3","y2":"15"} },
    { tag: 'circle', attrs: {"cx":"18","cy":"6","r":"3"} },
    { tag: 'circle', attrs: {"cx":"6","cy":"18","r":"3"} },
    { tag: 'path', attrs: {"d":"M18 9a9 9 0 0 1-9 9"} },
  ]),
  'git-commit': icon('git-commit', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"3"} },
    { tag: 'line', attrs: {"x1":"3","x2":"9","y1":"12","y2":"12"} },
    { tag: 'line', attrs: {"x1":"15","x2":"21","y1":"12","y2":"12"} },
  ]),
  'package': icon('package', [
    { tag: 'path', attrs: {"d":"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"} },
    { tag: 'path', attrs: {"d":"M12 22V12"} },
    { tag: 'path', attrs: {"d":"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"} },
    { tag: 'path', attrs: {"d":"m7.5 4.27 9 5.15"} },
  ]),
  'box': icon('box', [
    { tag: 'path', attrs: {"d":"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"} },
    { tag: 'path', attrs: {"d":"m3.3 7 8.7 5 8.7-5"} },
    { tag: 'path', attrs: {"d":"M12 22V12"} },
  ]),
  'layers': icon('layers', [
    { tag: 'path', attrs: {"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"} },
    { tag: 'path', attrs: {"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"} },
    { tag: 'path', attrs: {"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"} },
  ]),
  'puzzle': icon('puzzle', [
    { tag: 'path', attrs: {"d":"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"} },
  ]),
  'flask': icon('flask', [
    { tag: 'path', attrs: {"d":"M10 2v7.31"} },
    { tag: 'path', attrs: {"d":"M14 9.3V2"} },
    { tag: 'path', attrs: {"d":"M8.5 2h7"} },
    { tag: 'path', attrs: {"d":"M14 9.3a6.5 6.5 0 1 1-4 0"} },
    { tag: 'path', attrs: {"d":"M5.52 16h12.96"} },
  ]),
  'component': icon('component', [
    { tag: 'path', attrs: {"d":"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"} },
    { tag: 'path', attrs: {"d":"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"} },
    { tag: 'path', attrs: {"d":"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"} },
    { tag: 'path', attrs: {"d":"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"} },
  ]),
  'palette': icon('palette', [
    { tag: 'circle', attrs: {"cx":"13.5","cy":"6.5","r":".5","fill":"currentColor"} },
    { tag: 'circle', attrs: {"cx":"17.5","cy":"10.5","r":".5","fill":"currentColor"} },
    { tag: 'circle', attrs: {"cx":"8.5","cy":"7.5","r":".5","fill":"currentColor"} },
    { tag: 'circle', attrs: {"cx":"6.5","cy":"12.5","r":".5","fill":"currentColor"} },
    { tag: 'path', attrs: {"d":"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"} },
  ]),
  'brush': icon('brush', [
    { tag: 'path', attrs: {"d":"m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"} },
    { tag: 'path', attrs: {"d":"M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"} },
  ]),
  'pipette': icon('pipette', [
    { tag: 'path', attrs: {"d":"m2 22 1-1h3l9-9"} },
    { tag: 'path', attrs: {"d":"M3 21v-3l9-9"} },
    { tag: 'path', attrs: {"d":"m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"} },
  ]),
  'wand-sparkles': icon('wand-sparkles', [
    { tag: 'path', attrs: {"d":"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"} },
    { tag: 'path', attrs: {"d":"m14 7 3 3"} },
    { tag: 'path', attrs: {"d":"M5 6v4"} },
    { tag: 'path', attrs: {"d":"M19 14v4"} },
    { tag: 'path', attrs: {"d":"M10 2v2"} },
    { tag: 'path', attrs: {"d":"M7 8H3"} },
    { tag: 'path', attrs: {"d":"M21 16h-4"} },
    { tag: 'path', attrs: {"d":"M11 3H9"} },
  ]),
  'wrench': icon('wrench', [
    { tag: 'path', attrs: {"d":"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"} },
  ]),
  'hammer': icon('hammer', [
    { tag: 'path', attrs: {"d":"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"} },
    { tag: 'path', attrs: {"d":"m18 15 4-4"} },
    { tag: 'path', attrs: {"d":"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"} },
  ]),
  'lightbulb': icon('lightbulb', [
    { tag: 'path', attrs: {"d":"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} },
    { tag: 'path', attrs: {"d":"M9 18h6"} },
    { tag: 'path', attrs: {"d":"M10 22h4"} },
  ]),
  'flag': icon('flag', [
    { tag: 'path', attrs: {"d":"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"} },
    { tag: 'line', attrs: {"x1":"4","x2":"4","y1":"22","y2":"15"} },
  ]),
  'award': icon('award', [
    { tag: 'path', attrs: {"d":"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"} },
    { tag: 'circle', attrs: {"cx":"12","cy":"8","r":"6"} },
  ]),
  'trophy': icon('trophy', [
    { tag: 'path', attrs: {"d":"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"} },
    { tag: 'path', attrs: {"d":"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"} },
    { tag: 'path', attrs: {"d":"M4 22h16"} },
    { tag: 'path', attrs: {"d":"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"} },
    { tag: 'path', attrs: {"d":"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"} },
    { tag: 'path', attrs: {"d":"M18 2H6v7a6 6 0 0 0 12 0V2Z"} },
  ]),
  'crown': icon('crown', [
    { tag: 'path', attrs: {"d":"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"} },
    { tag: 'path', attrs: {"d":"M5 21h14"} },
  ]),
  'gem': icon('gem', [
    { tag: 'path', attrs: {"d":"M6 3h12l4 6-10 13L2 9Z"} },
    { tag: 'path', attrs: {"d":"M11 3 8 9l4 13 4-13-3-6"} },
    { tag: 'path', attrs: {"d":"M2 9h20"} },
  ]),
  'rocket': icon('rocket', [
    { tag: 'path', attrs: {"d":"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"} },
    { tag: 'path', attrs: {"d":"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"} },
    { tag: 'path', attrs: {"d":"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"} },
    { tag: 'path', attrs: {"d":"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"} },
  ]),
  'plane': icon('plane', [
    { tag: 'path', attrs: {"d":"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"} },
  ]),
  'car': icon('car', [
    { tag: 'path', attrs: {"d":"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"} },
    { tag: 'circle', attrs: {"cx":"7","cy":"17","r":"2"} },
    { tag: 'path', attrs: {"d":"M9 17h6"} },
    { tag: 'circle', attrs: {"cx":"17","cy":"17","r":"2"} },
  ]),
  'building': icon('building', [
    { tag: 'path', attrs: {"d":"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"} },
    { tag: 'path', attrs: {"d":"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"} },
    { tag: 'path', attrs: {"d":"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"} },
    { tag: 'path', attrs: {"d":"M10 6h4"} },
    { tag: 'path', attrs: {"d":"M10 10h4"} },
    { tag: 'path', attrs: {"d":"M10 14h4"} },
    { tag: 'path', attrs: {"d":"M10 18h4"} },
  ]),
  'store': icon('store', [
    { tag: 'path', attrs: {"d":"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"} },
    { tag: 'path', attrs: {"d":"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"} },
    { tag: 'path', attrs: {"d":"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"} },
    { tag: 'path', attrs: {"d":"M2 7h20"} },
    { tag: 'path', attrs: {"d":"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"} },
  ]),
  'coffee': icon('coffee', [
    { tag: 'path', attrs: {"d":"M10 2v2"} },
    { tag: 'path', attrs: {"d":"M14 2v2"} },
    { tag: 'path', attrs: {"d":"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"} },
    { tag: 'path', attrs: {"d":"M6 2v2"} },
  ]),
  'utensils': icon('utensils', [
    { tag: 'path', attrs: {"d":"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"} },
    { tag: 'path', attrs: {"d":"M7 2v20"} },
    { tag: 'path', attrs: {"d":"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"} },
  ]),
  'power': icon('power', [
    { tag: 'path', attrs: {"d":"M12 2v10"} },
    { tag: 'path', attrs: {"d":"M18.4 6.6a9 9 0 1 1-12.77.04"} },
  ]),
  'activity': icon('activity', [
    { tag: 'path', attrs: {"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"} },
  ]),
  'chart-column': icon('chart-column', [
    { tag: 'path', attrs: {"d":"M3 3v16a2 2 0 0 0 2 2h16"} },
    { tag: 'path', attrs: {"d":"M18 17V9"} },
    { tag: 'path', attrs: {"d":"M13 17V5"} },
    { tag: 'path', attrs: {"d":"M8 17v-3"} },
  ]),
  'chart-line': icon('chart-line', [
    { tag: 'path', attrs: {"d":"M3 3v16a2 2 0 0 0 2 2h16"} },
    { tag: 'path', attrs: {"d":"m19 9-5 5-4-4-3 3"} },
  ]),
  'chart-pie': icon('chart-pie', [
    { tag: 'path', attrs: {"d":"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"} },
    { tag: 'path', attrs: {"d":"M21.21 15.89A10 10 0 1 1 8 2.83"} },
  ]),
  'trending-up': icon('trending-up', [
    { tag: 'polyline', attrs: {"points":"22 7 13.5 15.5 8.5 10.5 2 17"} },
    { tag: 'polyline', attrs: {"points":"16 7 22 7 22 13"} },
  ]),
  'trending-down': icon('trending-down', [
    { tag: 'polyline', attrs: {"points":"22 17 13.5 8.5 8.5 13.5 2 7"} },
    { tag: 'polyline', attrs: {"points":"16 17 22 17 22 11"} },
  ]),
  'loading': icon('loading', [
    { tag: 'path', attrs: {"d":"M21 12a9 9 0 1 1-6.219-8.56"} },
  ]),
  'hash': icon('hash', [
    { tag: 'line', attrs: {"x1":"4","x2":"20","y1":"9","y2":"9"} },
    { tag: 'line', attrs: {"x1":"4","x2":"20","y1":"15","y2":"15"} },
    { tag: 'line', attrs: {"x1":"10","x2":"8","y1":"3","y2":"21"} },
    { tag: 'line', attrs: {"x1":"16","x2":"14","y1":"3","y2":"21"} },
  ]),
  'circle-plus': icon('circle-plus', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'path', attrs: {"d":"M8 12h8"} },
    { tag: 'path', attrs: {"d":"M12 8v8"} },
  ]),
  'circle-minus': icon('circle-minus', [
    { tag: 'circle', attrs: {"cx":"12","cy":"12","r":"10"} },
    { tag: 'path', attrs: {"d":"M8 12h8"} },
  ]),
} as const satisfies Record<string, XfIconDefinition>

export type XfIconName = keyof typeof icons

export const iconGroups: { group: string; names: XfIconName[] }[] = [
  { group: '方向', names: ['arrow-up', 'arrow-down', 'arrow-left', 'arrow-right', 'arrow-up-left', 'arrow-up-right', 'arrow-down-left', 'arrow-down-right', 'chevron-up', 'chevron-down', 'chevron-left', 'chevron-right', 'chevrons-up', 'chevrons-down', 'chevrons-left', 'chevrons-right', 'corner-up-left', 'corner-up-right', 'move-up', 'move-down', 'undo', 'redo'] },
  { group: '操作', names: ['plus', 'minus', 'close', 'check', 'search', 'pencil', 'trash', 'copy', 'clipboard', 'paste', 'save', 'share', 'download', 'upload', 'refresh-cw', 'rotate-ccw', 'rotate-cw', 'filter', 'settings', 'sliders', 'more', 'more-vertical', 'external', 'link', 'unlink', 'lock', 'unlock', 'eye', 'eye-off', 'zoom-in', 'zoom-out', 'maximize', 'minimize', 'expand', 'collapse', 'move', 'pin', 'pin-off', 'scissors', 'replace'] },
  { group: '提示', names: ['info', 'warning', 'success', 'error', 'circle-alert', 'circle-help', 'ban', 'badge-check', 'shield', 'shield-check', 'shield-alert'] },
  { group: '用户', names: ['user', 'users', 'user-plus', 'user-minus', 'user-check', 'log-in', 'log-out', 'key', 'fingerprint'] },
  { group: '文件', names: ['file', 'file-text', 'file-plus', 'folder', 'folder-open', 'folder-plus', 'image', 'images', 'paperclip', 'inbox', 'archive', 'book', 'book-open', 'bookmark', 'clipboard-list'] },
  { group: '交流', names: ['mail', 'mail-open', 'message-square', 'message-circle', 'phone', 'phone-call', 'send', 'bell', 'bell-off', 'at-sign'] },
  { group: '媒体', names: ['play', 'pause', 'square', 'skip-back', 'skip-forward', 'rewind', 'fast-forward', 'volume', 'volume-x', 'mic', 'mic-off', 'camera', 'video', 'film', 'music', 'headphones'] },
  { group: '布局', names: ['home', 'menu', 'layout-grid', 'layout-list', 'list', 'list-ordered', 'panel-left', 'columns', 'app-window'] },
  { group: '时间', names: ['calendar', 'calendar-days', 'clock', 'history', 'timer', 'hourglass'] },
  { group: '商务', names: ['heart', 'heart-off', 'star', 'shopping-cart', 'shopping-bag', 'credit-card', 'tag', 'gift', 'wallet', 'percent'] },
  { group: '设备', names: ['monitor', 'smartphone', 'tablet', 'laptop', 'wifi', 'wifi-off', 'bluetooth', 'battery', 'battery-charging', 'printer', 'cpu', 'database', 'server', 'globe', 'map-pin', 'map', 'compass'] },
  { group: '编辑', names: ['type', 'bold', 'italic', 'underline', 'strikethrough', 'align-left', 'align-center', 'align-right', 'align-justify', 'quote'] },
  { group: '天气', names: ['sun', 'moon', 'cloud', 'cloud-rain', 'cloud-sun', 'snowflake', 'zap', 'flame', 'droplet', 'leaf', 'sparkles'] },
  { group: '开发', names: ['code', 'code-xml', 'terminal', 'bug', 'git-branch', 'git-commit', 'package', 'box', 'layers', 'puzzle', 'component', 'flask'] },
  { group: '其他', names: ['palette', 'brush', 'pipette', 'wand-sparkles', 'wrench', 'hammer', 'lightbulb', 'flag', 'award', 'trophy', 'crown', 'gem', 'rocket', 'plane', 'car', 'building', 'store', 'coffee', 'utensils', 'power', 'activity', 'chart-column', 'chart-line', 'chart-pie', 'trending-up', 'trending-down', 'loading', 'hash', 'circle-plus', 'circle-minus'] },
]

export function getIcon(name: string): XfIconDefinition | undefined {
  return icons[name as XfIconName]
}

export const iconNames = Object.keys(icons) as XfIconName[]
