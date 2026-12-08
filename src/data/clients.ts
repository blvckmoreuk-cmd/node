// Shared client data: the home page carousels and the portfolio page Clients section both read
// from here so they stay in sync.

// Artist / label names carousel (fixed order, duplicated for the loop).
export const names = [
  'Casmalia', 'Solara', 'Morry', 'Akonite', 'Covert', 'HiFeelings', 'Dankstreet', 'Denno', 'Slinki', 'UKF',
  'Unique Vibes', 'Motive', 'Teks LV', 'Joe Allen', 'TerryBoy', 'Sohl', 'ElTacoFiesta', 'Gold Digger',
  '3000 Bass', 'DMC', 'Mwangi', 'Karellos', 'Wilmore',
  'JayC', 'Evan Plunkett', 'Doozy', 'Dan Toher', 'DJ Bal-T', 'A-Niche', 'Act On', 'Will Paine', 'Noel Da Costa', 'Blvckmore', 'Eloquin', 'Vales', 'Juulz', 'Conor Gorman', 'Kid Towerz',
];

// "Trusted by" logo carousel. `alt` is the accessible text shown on the home
// page; `name` is the full label/brand name used on the clients page.
export const trusted: { src: string; alt: string; name: string; width: number; height: number; url?: string }[] = [
  { src: '/logos/3000.jpg', alt: '3000 Bass logo', name: '3000 Bass', width: 272, height: 281 },
  { src: '/logos/awd.jpg', alt: 'All Ways Dance logo', name: 'All Ways Dance', width: 348, height: 189 },
  { src: '/logos/ukf.jpg', alt: 'UKF logo', name: 'UKF', width: 272, height: 281 },
  { src: '/logos/gs.jpg', alt: 'Garage Shared logo', name: 'Garage Shared', width: 269, height: 229 },
  { src: '/logos/gd.jpg', alt: 'Gold Digger logo', name: 'Gold Digger', width: 328, height: 240 },
  { src: '/logos/uv.jpg', alt: 'Unique Vibes logo', name: 'Unique Vibes', width: 181, height: 243 },
  { src: '/logos/motive.jpg', alt: 'Motive logo', name: 'Motive', width: 423, height: 130 },
  { src: '/logos/so-skint.png', alt: 'So Skint logo', name: 'So Skint', width: 400, height: 238 },
];

// Every unique client name, A-Z (case-insensitive, de-duplicated).
const unique = new Map<string, string>();
for (const n of [...names, ...trusted.map((t) => t.name)]) {
  const key = n.trim().toLowerCase();
  if (!unique.has(key)) unique.set(key, n.trim());
}
export const allClients: string[] = [...unique.values()].sort((a, b) =>
  a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true }),
);

// Optional public links for clients, keyed by display name (exact match with the names above).
// Only add URLs that have been confirmed; unlisted clients render as plain text.
export const clientUrls: Record<string, string> = {};

export const allClientItems: { name: string; url?: string }[] = allClients.map((name) => ({
  name,
  url: clientUrls[name] ?? trusted.find((t) => t.name === name)?.url,
}));
