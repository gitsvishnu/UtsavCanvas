export type UiLanguage = 'en' | 'hi' | 'mr' | 'gu' | 'ta' | 'te';

export type BannerLanguage = 'en' | 'hi' | 'mr' | 'gu' | 'ta' | 'te' | 'kn' | 'bn';

export type OccasionCategory =
  | 'BIRTHDAY'
  | 'WEDDING'
  | 'ANNIVERSARY'
  | 'MILESTONE'
  | 'FESTIVAL'
  | 'TRIBUTE';

export type WishTone = 'warm' | 'traditional' | 'funny' | 'poetic' | 'respectful';

export type AspectRatioKey = '9:16' | '1:1' | '4:5';

export type PhotoCutoutMode = 'original' | 'ai-cutout' | 'feathered';

export type HeroFrameShape = 'circle' | 'arch' | 'rounded' | 'portrait-blend';

export type BgPatternStyle = 'none' | 'sunburst' | 'mandala' | 'confetti' | 'stripes';

export type EventStickerId =
  | 'cake'
  | 'balloons'
  | 'party-popper'
  | 'crown'
  | 'diya'
  | 'kalash'
  | 'rings'
  | 'garland'
  | 'lotus'
  | 'ribbon-badge';

export interface ActiveStickerItem {
  id: string;
  stickerId: EventStickerId;
  label: string;
  x: number;
  y: number;
  scale: number;
}

export type BannerLayoutId =
  | 'classic-center'
  | 'leader-hierarchy'
  | 'wishers-strip'
  | 'multi-collage'
  | 'split-editorial'
  | 'royal-arch'
  | 'celebration-poster';

export interface BannerLayoutMeta {
  id: BannerLayoutId;
  label: string;
  description: string;
  supportsMultiWishers: boolean;
  supportsTopLeaders?: boolean;
  isPro?: boolean;
}

export const BANNER_LAYOUTS: BannerLayoutMeta[] = [
  {
    id: 'classic-center',
    label: 'Classic Portrait',
    description: 'Centered hero portrait & event icons',
    supportsMultiWishers: false
  },
  {
    id: 'leader-hierarchy',
    label: 'Leader Hierarchy',
    description: 'Superior leaders on top, You in center, Team below',
    supportsMultiWishers: true,
    supportsTopLeaders: true
  },
  {
    id: 'wishers-strip',
    label: 'Wishers Strip',
    description: 'Hero photo + multiple wisher photos',
    supportsMultiWishers: true
  },
  {
    id: 'split-editorial',
    label: 'Split Card',
    description: 'Clean side-by-side portrait & wish',
    supportsMultiWishers: false
  },
  {
    id: 'royal-arch',
    label: 'Royal Arch',
    description: 'Mandap arch crest & wishers row',
    supportsMultiWishers: true
  },
  {
    id: 'multi-collage',
    label: 'Photo Collage',
    description: 'Hero + multi-photo memory cards',
    supportsMultiWishers: true,
    isPro: true
  },
  {
    id: 'celebration-poster',
    label: 'Grand Poster',
    description: 'Bold flex poster + top & bottom wishers',
    supportsMultiWishers: true,
    supportsTopLeaders: true,
    isPro: true
  }
];

export type MotifStyle =
  | 'marigold-toran'
  | 'royal-mandala'
  | 'haldi-floral'
  | 'diwali-diyas'
  | 'lotus-arch'
  | 'crescent-lantern'
  | 'serene-jasmine'
  | 'confetti-sparkles'
  | 'mehendi-paisley'
  | 'holi-splashes'
  | 'sangeet-spotlight'
  | 'ganesh-aura'
  | 'ribbon-celebration'
  | 'saffron-flex';

export interface AspectRatioSpec {
  key: AspectRatioKey;
  label: string;
  shortLabel: string;
  stageWidth: number;
  stageHeight: number;
  exportWidth: number;
  exportHeight: number;
  pixelRatio: number;
}

export const ASPECT_RATIOS: Record<AspectRatioKey, AspectRatioSpec> = {
  '9:16': {
    key: '9:16',
    label: 'WhatsApp Status (9:16)',
    shortLabel: '9:16 Status',
    stageWidth: 360,
    stageHeight: 640,
    exportWidth: 1080,
    exportHeight: 1920,
    pixelRatio: 3
  },
  '1:1': {
    key: '1:1',
    label: 'Square Post (1:1)',
    shortLabel: '1:1 Square',
    stageWidth: 360,
    stageHeight: 360,
    exportWidth: 1080,
    exportHeight: 1080,
    pixelRatio: 3
  },
  '4:5': {
    key: '4:5',
    label: 'Instagram Feed (4:5)',
    shortLabel: '4:5 Feed',
    stageWidth: 360,
    stageHeight: 450,
    exportWidth: 1080,
    exportHeight: 1350,
    pixelRatio: 3
  }
};

export interface WisherPhotoSlot {
  id: string;
  name: string;
  role?: string;
  photoUrl: string | null;
}

export interface UserProfile {
  senderName: string;
  city: string;
  uiLanguage: UiLanguage;
  defaultBannerLanguage: BannerLanguage;
  unlockedTemplateIds: string[];
  unlockedProLayouts: boolean;
  geminiApiKey?: string;
}

export interface LocalizedTemplateContent {
  headline: string;
  subHeadline: string;
  recipientPlaceholder: string;
  recipientRolePlaceholder?: string;
  wishText: string;
  eventDatePlaceholder: string;
  topLeadersHeading?: string;
  wishersHeading?: string;
}

export interface BannerThemePalette {
  id?: string;
  name?: string;
  bgGradientStart: string;
  bgGradientMid: string;
  bgGradientEnd: string;
  accentPrimary: string;
  accentSecondary: string;
  headlineColor: string;
  bodyTextColor: string;
  footerBgColor: string;
  footerTextColor: string;
  frameStrokeColor: string;
  badgeBgColor: string;
  badgeTextColor: string;
}

export const PALETTE_PRESETS: Array<BannerThemePalette & { id: string; name: string }> = [
  {
    id: 'saffron-royal',
    name: 'Bhagwa & Gold',
    bgGradientStart: '#4A1200',
    bgGradientMid: '#9B2C00',
    bgGradientEnd: '#2B0900',
    accentPrimary: '#FFD166',
    accentSecondary: '#FF8C00',
    headlineColor: '#FFE8A3',
    bodyTextColor: '#FFF8EC',
    footerBgColor: '#FF9F1C',
    footerTextColor: '#260800',
    frameStrokeColor: '#FFD166',
    badgeBgColor: '#D62828',
    badgeTextColor: '#FFFFFF'
  },
  {
    id: 'sapphire-leader',
    name: 'Royal Blue',
    bgGradientStart: '#0B1D51',
    bgGradientMid: '#183A8A',
    bgGradientEnd: '#071236',
    accentPrimary: '#FFD166',
    accentSecondary: '#4CC9F0',
    headlineColor: '#FFE680',
    bodyTextColor: '#F4F8FF',
    footerBgColor: '#FFD166',
    footerTextColor: '#0A1845',
    frameStrokeColor: '#4CC9F0',
    badgeBgColor: '#EF476F',
    badgeTextColor: '#FFFFFF'
  },
  {
    id: 'maroon-paithani',
    name: 'Maroon Silk',
    bgGradientStart: '#3A0A2A',
    bgGradientMid: '#6E123B',
    bgGradientEnd: '#24051A',
    accentPrimary: '#FFB830',
    accentSecondary: '#FF6B35',
    headlineColor: '#FFE08A',
    bodyTextColor: '#FFF5EA',
    footerBgColor: '#FFB830',
    footerTextColor: '#2A081C',
    frameStrokeColor: '#F5C451',
    badgeBgColor: '#FF6B35',
    badgeTextColor: '#FFFFFF'
  },
  {
    id: 'emerald-uttsav',
    name: 'Emerald Gold',
    bgGradientStart: '#0B3B24',
    bgGradientMid: '#15603B',
    bgGradientEnd: '#072617',
    accentPrimary: '#FCD34D',
    accentSecondary: '#6EE7B7',
    headlineColor: '#FDE68A',
    bodyTextColor: '#ECFDF5',
    footerBgColor: '#FCD34D',
    footerTextColor: '#062C1A',
    frameStrokeColor: '#FCD34D',
    badgeBgColor: '#047857',
    badgeTextColor: '#FFFFFF'
  },
  {
    id: 'tricolor-pride',
    name: 'Tiranga Pride',
    bgGradientStart: '#132A4A',
    bgGradientMid: '#1E467A',
    bgGradientEnd: '#0D3B28',
    accentPrimary: '#FF9933',
    accentSecondary: '#138808',
    headlineColor: '#FFFFFF',
    bodyTextColor: '#F1F5F9',
    footerBgColor: '#FF9933',
    footerTextColor: '#0F172A',
    frameStrokeColor: '#FFFFFF',
    badgeBgColor: '#138808',
    badgeTextColor: '#FFFFFF'
  },
  {
    id: 'ivory-shanti',
    name: 'Ivory Classic',
    bgGradientStart: '#F7F3EA',
    bgGradientMid: '#EFE7D6',
    bgGradientEnd: '#E5DAC3',
    accentPrimary: '#8C6D32',
    accentSecondary: '#A88B4A',
    headlineColor: '#3E2B14',
    bodyTextColor: '#3D352B',
    footerBgColor: '#5B4323',
    footerTextColor: '#FAF4E8',
    frameStrokeColor: '#B59449',
    badgeBgColor: '#7A5C2E',
    badgeTextColor: '#FFF9EE'
  }
];

export interface BannerTemplate {
  id: string;
  slug: string;
  name: string;
  occasion: OccasionCategory;
  subOccasion: string;
  defaultTone: WishTone;
  defaultLayout: BannerLayoutId;
  isVip: boolean;
  motif: MotifStyle;
  palette: BannerThemePalette;
  headlineFontByLang: Partial<Record<BannerLanguage, string>>;
  bodyFontByLang: Partial<Record<BannerLanguage, string>>;
  photoFrameShape: 'circle' | 'arch' | 'rounded' | 'portrait-blend';
  defaultCutoutMode: PhotoCutoutMode;
  localized: Record<BannerLanguage, LocalizedTemplateContent>;
}

export interface WishItem {
  id: string;
  occasion: OccasionCategory;
  subOccasion?: string;
  language: BannerLanguage;
  tone: WishTone;
  text: string;
}

export interface BannerEditorState {
  templateId: string;
  language: BannerLanguage;
  aspectRatio: AspectRatioKey;
  layoutId: BannerLayoutId;
  tone: WishTone;
  headline: string;
  subHeadline: string;
  recipientName: string;
  recipientRole: string;
  wishText: string;
  eventMeta: string;
  senderFooter: string;
  topLeadersHeading: string;
  wishersHeading: string;
  customPalette: BannerThemePalette | null;
  heroFrameShape: HeroFrameShape;
  bgPattern: BgPatternStyle;
  showCelebrationIcons: boolean;
  stickers: ActiveStickerItem[];
  fontScaleOffset: number; // -3 to +4
  photoZoomMultiplier: number;
  photoOriginalUrl: string | null;
  photoCutoutUrl: string | null;
  photoFeatheredUrl: string | null;
  cutoutMode: PhotoCutoutMode;
  topLeaders: WisherPhotoSlot[]; // Superior leaders BEFORE you
  wishers: WisherPhotoSlot[]; // Lower leaders / team / wishers AFTER you
  watermarkRemoved: boolean;
}
