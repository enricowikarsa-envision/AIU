// Line icons (24x24, stroke). Each path carries pathLength="1" so CSS can draw it in.
export const ICONS: Record<string, string> = {
  person: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c0-4 3.3-6.5 7.5-6.5s7.5 2.5 7.5 6.5"/>',
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M9.5 12h6M9.5 15.5h6"/>',
  ban: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  shield: '<path d="M12 3l8 3v6c0 4.8-3.4 8-8 9-4.6-1-8-4.2-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 017 0v3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8.5-8.5M16 6.5l2.5 2.5M14 8.5l2 2"/>',
  scale: '<path d="M12 4v16M6 20h12M5 7h14M7.5 7L4.5 13a3 3 0 006 0zM16.5 7l-3 6a3 3 0 006 0z"/>',
  ship: '<path d="M3 16l2 4h14l2-4zM6 16V10h12v6M12 10V4M9 6.5h6"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 016 0"/>',
  factory: '<path d="M3 20V10l5.5 3.5V10l5.5 3.5V5h6.5v15z"/><path d="M3 20h18"/>',
  truck: '<path d="M2 6.5h11v9.5H2zM13 10h4.5l3.5 3.5V16h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.5 2.5C19.5 15.4 12 20 12 20z"/>',
  phone: '<path d="M5.5 4h3l1.6 4.2-2 1.4a10.5 10.5 0 006.3 6.3l1.4-2 4.2 1.6v3a2 2 0 01-2.1 2A16 16 0 013.5 6.1 2 2 0 015.5 4z"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5z"/>',
  clipboard: '<rect x="5.5" y="4.5" width="13" height="16" rx="2"/><path d="M9 4.5V3.5h6v1M9 10h6M9 13.5h6M9 17h3.5"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.4-3.4a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  chat: '<path d="M4.5 5.5h15v10h-8l-4 3.5v-3.5h-3z"/><path d="M8.5 9.5h7M8.5 12h4.5"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16"/>',
  flow: '<rect x="3.5" y="9.5" width="5" height="5" rx="1"/><rect x="15.5" y="3.5" width="5" height="5" rx="1"/><rect x="15.5" y="15.5" width="5" height="5" rx="1"/><path d="M8.5 12h3.5V6h3.5M12 12v6h3.5"/>',
  cap: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4c1.5 1.6 3.5 2.4 5.5 2.4s4-.8 5.5-2.4v-4M21.5 9.5v5"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4.2 7l7.8 6 7.8-6"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
  linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16.5M8 7.6h.01M11.5 16.5v-6M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1 1 2.1 2.6v3.5"/>',
  chart: '<path d="M3.5 20h17"/><path d="M6.5 17v-5M10.5 17V8M14.5 17v-7M18.5 17V5"/>',
  building: '<path d="M2.5 20.5h19M4.5 20.5V10l5.5-3.5v14M10 20.5V3.5h9.5v17"/><path d="M13 7.5h3.5M13 11h3.5M13 14.5h3.5M6.8 13h1.4M6.8 16.5h1.4"/>',
  megaphone: '<path d="M3.5 10v4h3l8.5 4.5v-13L6.5 10z"/><path d="M6.5 14l1.5 5.5h2.5L9.2 14.9M18 9.2a3.5 3.5 0 010 5.6"/>',
  car: '<path d="M3.5 16v-4l2.2-5h12.6l2.2 5v4z"/><path d="M3.5 16v2.5h3V16M17.5 16v2.5h3V16M7 12.5h.01M17 12.5h.01"/>',
};
export const icon = (k: string, sw = 1.4) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${(ICONS[k] || '').replace(/<(path|circle|rect)/g, '<$1 pathLength="1"')}</svg>`;
export const TRUST_ICONS = ['person', 'doc', 'ban', 'shield', 'lock', 'key'];
export const INDUSTRY_ICONS: Record<string, string> = { insurance: 'shield', legal: 'scale', energy: 'ship', retail: 'bag', manufacturing: 'factory', trading: 'truck', healthcare: 'heart', finance: 'chart', 'real-estate': 'building', media: 'megaphone', automotive: 'car' };
