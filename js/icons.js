// Small line drawings for the memory shelf, on a 48 × 48 field.
const P = {
  key: '<circle cx="15" cy="24" r="8"/><path d="M23 24H43M36 24v8M42 24v6"/>',
  cup: '<path d="M10 16h22v14a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8zM32 20h4a5 5 0 0 1 0 11h-4M16 6v5M22 6v5"/>',
  umbrella: '<path d="M5 25a19 17 0 0 1 38 0zM24 5v3M24 25v14a4 4 0 0 1-8 0"/>',
  fish: '<path d="M6 24c6-12 20-13 28 0-8 13-22 12-28 0zM34 24l9-8v16z"/><circle cx="14" cy="22" r="1.500"/>',
  house: '<path d="M6 24 24 8l18 16M11 21v20h26V21M20 41V29h8v12"/>',
  candle: '<path d="M17 20h14v22H17zM24 20v-4M24 16c-5-4 0-8 0-12 1 4 5 7 0 12zM10 42h28"/>',
  leaf: '<path d="M8 40C6 18 20 8 41 7c0 22-10 34-28 28M8 40c6-12 14-18 24-24"/>',
  bell: '<path d="M10 35c5-4 3-20 14-22 11 2 9 18 14 22zM24 13V7M20 40a4 4 0 0 0 8 0"/>',
  boat: '<path d="M6 32h36l-6 9H12zM23 32V6L9 28h14M27 32V12l12 16H27"/>',
  glasses: '<circle cx="13" cy="27" r="8"/><circle cx="35" cy="27" r="8"/><path d="M21 26c2-2 4-2 6 0M5 25l3-11M43 25l-3-11"/>',
  clock: '<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 5"/>',
  book: '<path d="M24 13C18 8 10 8 5 10v28c5-2 13-2 19 3 6-5 14-5 19-3V10c-5-2-13-2-19 3zM24 13v28"/>',
  apple: '<path d="M24 15c-8-6-18 0-16 12 2 10 9 16 16 12 7 4 14-2 16-12 2-12-8-18-16-12zM24 15c0-5 2-8 6-10"/>',
  star: '<path d="m24 5 5.500 13 14 1.200-10.700 9.200 3.300 13.700L24 34.700l-12.100 7.400 3.300-13.700L4.500 19.200l14-1.200z"/>',
  hat: '<path d="M4 34c12 7 28 7 40 0-4-2-8-3-8-3l-3-18c-6-3-12-3-18 0l-3 18s-4 1-8 3zM12.500 28c8 3 15 3 23 0"/>',
  cactus: '<path d="M19 42V11a5 5 0 0 1 10 0v31M19 31h-4a6 6 0 0 1-6-6v-5M29 27h4a6 6 0 0 0 6-6v-5M12 42h24"/>',
  scissors: '<circle cx="12" cy="36" r="6"/><circle cx="36" cy="36" r="6"/><path d="M16 31 34 6M32 31 14 6"/>',
  lamp: '<path d="M16 7h16l7 17H9zM24 24v16M14 41h20"/>',
};
export const ICONS = Object.fromEntries(Object.entries(P).map(([k, d]) => [k, `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`]));
