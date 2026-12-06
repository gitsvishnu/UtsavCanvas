/**
 * Generates crisp, CORS-safe SVG Data URL portraits for instant 1-tap demo previews
 * of Superior Leaders, Main Member (You), and Junior Leaders / Wishers.
 */
function makePortraitDataUrl(
  initials: string,
  shirtColor: string,
  bgTop: string,
  bgBottom: string,
  skinColor = '#E7B68E',
  hairColor = '#231F20',
  hasSpectacles = false,
  hasTilak = false
): string {
  const specsMarkup = hasSpectacles
    ? `<rect x="40" y="42" width="16" height="10" rx="3" fill="none" stroke="#1E293B" stroke-width="2"/>
       <rect x="64" y="42" width="16" height="10" rx="3" fill="none" stroke="#1E293B" stroke-width="2"/>
       <line x1="56" y1="47" x2="64" y2="47" stroke="#1E293B" stroke-width="2"/>`
    : '';
  const tilakMarkup = hasTilak
    ? `<ellipse cx="60" cy="34" rx="2.2" ry="5" fill="#EF4444"/>`
    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBottom}"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#g)"/>
    <!-- Shoulders & Kurta/Blazer -->
    <path d="M18 120 C20 88, 36 80, 60 80 C84 80, 100 88, 102 120 Z" fill="${shirtColor}"/>
    <!-- Saffron/Gold Collar Sash -->
    <path d="M48 80 L60 104 L72 80 Z" fill="#FFF7E6" opacity="0.9"/>
    <!-- Neck -->
    <rect x="52" y="68" width="16" height="16" rx="6" fill="${skinColor}"/>
    <!-- Head -->
    <circle cx="60" cy="48" r="24" fill="${skinColor}"/>
    <!-- Hair -->
    <path d="M36 46 C36 24, 84 24, 84 46 C78 34, 42 34, 36 46 Z" fill="${hairColor}"/>
    <!-- Eyes & Smile -->
    <circle cx="49" cy="47" r="2.3" fill="#1F2937"/>
    <circle cx="71" cy="47" r="2.3" fill="#1F2937"/>
    <path d="M51 58 Q60 65 69 58" fill="none" stroke="#7C2D12" stroke-width="2.2" stroke-linecap="round"/>
    ${specsMarkup}
    ${tilakMarkup}
    <text x="60" y="114" font-family="Arial, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle" opacity="0.75">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const DEMO_HERO_PORTRAIT = makePortraitDataUrl(
  'YOU',
  '#B45309',
  '#4A1200',
  '#1E0800',
  '#E0AC82',
  '#1C1917',
  false,
  true
);

export const DEMO_TOP_LEADER_PORTRAITS = [
  makePortraitDataUrl('L1', '#1E3A8A', '#0F172A', '#1E293B', '#DBA57A', '#6B7280', true, true),
  makePortraitDataUrl('L2', '#9A3412', '#271005', '#431407', '#E2AE84', '#374151', false, true),
  makePortraitDataUrl('L3', '#831843', '#310A1E', '#500724', '#EAB996', '#1F2937', true, true)
];

export const DEMO_WISHER_PORTRAITS = [
  makePortraitDataUrl('W1', '#065F46', '#052E16', '#064E3B', '#E0AC82', '#18181B', false, false),
  makePortraitDataUrl('W2', '#6B21A8', '#2E1065', '#4C1D95', '#E8B894', '#1F2937', false, false),
  makePortraitDataUrl('W3', '#0369A1', '#082F49', '#0C4A6E', '#DDA87E', '#27272A', true, false),
  makePortraitDataUrl('W4', '#B91C1C', '#450A0A', '#7F1D1D', '#E2AE84', '#1C1917', false, true),
  makePortraitDataUrl('W5', '#4338CA', '#1E1B4B', '#312E81', '#E7B68E', '#1F2937', false, false)
];
