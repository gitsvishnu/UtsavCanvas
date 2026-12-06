import type { BannerLanguage, OccasionCategory, UiLanguage } from '../types/banner';

export interface LanguageOption {
  code: BannerLanguage;
  nativeLabel: string;
  englishLabel: string;
  fontFamily: string;
  headlineFont: string;
}

export const BANNER_LANGUAGES: LanguageOption[] = [
  {
    code: 'en',
    nativeLabel: 'English',
    englishLabel: 'English',
    fontFamily: '"Playfair Display", "Noto Sans Devanagari", serif',
    headlineFont: '"Playfair Display", Georgia, serif'
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    englishLabel: 'Hindi',
    fontFamily: '"Noto Sans Devanagari", "Khand", sans-serif',
    headlineFont: '"Rozha One", "Noto Sans Devanagari", serif'
  },
  {
    code: 'mr',
    nativeLabel: 'मराठी',
    englishLabel: 'Marathi',
    fontFamily: '"Noto Sans Devanagari", "Khand", sans-serif',
    headlineFont: '"Rozha One", "Khand", "Noto Sans Devanagari", serif'
  },
  {
    code: 'gu',
    nativeLabel: 'ગુજરાતી',
    englishLabel: 'Gujarati',
    fontFamily: '"Noto Sans Gujarati", "Baloo Bhai 2", sans-serif',
    headlineFont: '"Baloo Bhai 2", "Noto Sans Gujarati", sans-serif'
  },
  {
    code: 'ta',
    nativeLabel: 'தமிழ்',
    englishLabel: 'Tamil',
    fontFamily: '"Noto Serif Tamil", serif',
    headlineFont: '"Noto Serif Tamil", serif'
  },
  {
    code: 'te',
    nativeLabel: 'తెలుగు',
    englishLabel: 'Telugu',
    fontFamily: '"Noto Sans Telugu", sans-serif',
    headlineFont: '"Noto Sans Telugu", sans-serif'
  },
  {
    code: 'kn',
    nativeLabel: 'ಕನ್ನಡ',
    englishLabel: 'Kannada',
    fontFamily: '"Noto Sans Kannada", sans-serif',
    headlineFont: '"Noto Sans Kannada", sans-serif'
  },
  {
    code: 'bn',
    nativeLabel: 'বাংলা',
    englishLabel: 'Bengali',
    fontFamily: '"Noto Sans Bengali", sans-serif',
    headlineFont: '"Noto Sans Bengali", sans-serif'
  }
];

export const UI_LANGUAGE_OPTIONS: { code: UiLanguage; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' }
];

export interface UiStrings {
  appName: string;
  tagline: string;
  uiLangLabel: string;
  bannerLangLabel: string;
  senderProfile: string;
  editProfile: string;
  senderPlaceholder: string;
  cityPlaceholder: string;
  saveProfile: string;
  allOccasions: string;
  vipBadge: string;
  unlockVipTitle: string;
  unlockVipMessage: string;
  watchAdUnlock: string;
  cancel: string;
  createInTenSec: string;
  backToGallery: string;
  quickEdit: string;
  shuffleWish: string;
  selectPhoto: string;
  addWisherPhoto: string;
  wishersTitle: string;
  layoutLabel: string;
  photoModeOriginal: string;
  photoModeAiCutout: string;
  photoModeFeathered: string;
  removingBg: string;
  aspectRatio: string;
  removeWatermark: string;
  watermarkRemoved: string;
  exportShare: string;
  exporting: string;
  headline: string;
  recipientName: string;
  wishText: string;
  eventDateVenue: string;
  senderFooter: string;
  occasions: Record<OccasionCategory, string>;
}

const EN_STRINGS: UiStrings = {
  appName: 'UtsavCanvas',
  tagline: 'Cultural event banners in 10 seconds',
  uiLangLabel: 'App UI',
  bannerLangLabel: 'Banner Language',
  senderProfile: 'Sender Profile',
  editProfile: 'Edit Profile',
  senderPlaceholder: 'e.g. From: The Kulkarni Family',
  cityPlaceholder: 'e.g. Pune, Maharashtra',
  saveProfile: 'Save Profile',
  allOccasions: 'All',
  vipBadge: 'VIP',
  unlockVipTitle: 'Unlock VIP Template',
  unlockVipMessage: 'Watch a short video ad to unlock this premium cultural template for free.',
  watchAdUnlock: 'Watch Ad & Unlock',
  cancel: 'Cancel',
  createInTenSec: 'Tap any template to customize & share on WhatsApp',
  backToGallery: 'Templates',
  quickEdit: 'Quick Edit',
  shuffleWish: 'Shuffle Wish',
  selectPhoto: 'Add / Change Photo',
  addWisherPhoto: 'Add Wisher',
  wishersTitle: 'Wishers / Family Photos',
  layoutLabel: 'Layout Style',
  photoModeOriginal: 'Original',
  photoModeAiCutout: 'AI Cutout',
  photoModeFeathered: 'Soft Fade',
  removingBg: 'Removing background locally...',
  aspectRatio: 'Size',
  removeWatermark: 'Remove Watermark (Ad)',
  watermarkRemoved: 'Watermark Removed',
  exportShare: 'Export & Share',
  exporting: 'Preparing HD Banner...',
  headline: 'Headline / Greeting',
  recipientName: 'Honoree / Couple / Title',
  wishText: 'Wish / Shayari / Shloka',
  eventDateVenue: 'Date / Venue / Occasion Note',
  senderFooter: 'From / Sender Footer',
  occasions: {
    BIRTHDAY: 'Birthday',
    WEDDING: 'Wedding',
    ANNIVERSARY: 'Anniversary',
    MILESTONE: 'Milestone',
    FESTIVAL: 'Festival',
    TRIBUTE: 'Tribute'
  }
};

export const UI_STRINGS: Record<UiLanguage, UiStrings> = {
  en: EN_STRINGS,
  hi: {
    ...EN_STRINGS,
    tagline: '10 सेकंड में भारतीय उत्सव बैनर बनाएं',
    uiLangLabel: 'ऐप भाषा',
    bannerLangLabel: 'बैनर भाषा',
    senderProfile: 'प्रेषक प्रोफ़ाइल',
    editProfile: 'प्रोफ़ाइल बदलें',
    senderPlaceholder: 'जैसे: प्रेषक: कुलकर्णी परिवार',
    cityPlaceholder: 'जैसे: पुणे, महाराष्ट्र',
    saveProfile: 'सहेजें',
    allOccasions: 'सभी',
    unlockVipTitle: 'VIP टेम्पलेट अनलॉक करें',
    unlockVipMessage: 'यह प्रीमियम टेम्पलेट मुफ़्त में अनलॉक करने के लिए छोटा वीडियो विज्ञापन देखें।',
    watchAdUnlock: 'विज्ञापन देखें व अनलॉक करें',
    cancel: 'रद्द करें',
    createInTenSec: 'व्हाट्सएप पर शेयर करने के लिए टेम्पलेट चुनें',
    backToGallery: 'टेम्पलेट्स',
    quickEdit: 'त्वरित संपादन',
    shuffleWish: 'शुभकामना बदलें',
    selectPhoto: 'फ़ोटो चुनें',
    addWisherPhoto: 'शुभेच्छु जोड़ें',
    wishersTitle: 'शुभेच्छु / परिवार फ़ोटो',
    layoutLabel: 'लेआउट शैली',
    photoModeOriginal: 'मूल फ़ोटो',
    photoModeAiCutout: 'AI कटआउट',
    photoModeFeathered: 'सॉफ्ट फ़ेड',
    removingBg: 'बैकग्राउंड हटाया जा रहा है...',
    aspectRatio: 'आकार',
    removeWatermark: 'वॉटरमार्क हटाएं (विज्ञापन)',
    watermarkRemoved: 'वॉटरमार्क हटाया गया',
    exportShare: 'शेयर करें',
    exporting: 'HD बैनर बन रहा है...',
    headline: 'शीर्षक',
    recipientName: 'नाम / सम्माननीय व्यक्ति',
    wishText: 'शुभकामना संदेश / शायरी',
    eventDateVenue: 'तारीख़ / स्थान',
    senderFooter: 'प्रेषक (नीचे का नाम)',
    occasions: {
      BIRTHDAY: 'जन्मदिन',
      WEDDING: 'विवाह',
      ANNIVERSARY: 'सालगिरह',
      MILESTONE: 'शुभ अवसर',
      FESTIVAL: 'त्योहार',
      TRIBUTE: 'श्रद्धांजलि'
    }
  },
  mr: {
    ...EN_STRINGS,
    tagline: '१० सेकंदांत मराठी व भारतीय शुभेच्छा बॅनर',
    uiLangLabel: 'अ‍ॅप भाषा',
    bannerLangLabel: 'बॅनर भाषा',
    senderProfile: 'प्रेषक प्रोफाइल',
    editProfile: 'प्रोफाइल बदला',
    senderPlaceholder: 'उदा. शुभेच्छुक: कुलकर्णी परिवार',
    cityPlaceholder: 'उदा. पुणे, महाराष्ट्र',
    saveProfile: 'जतन करा',
    allOccasions: 'सर्व',
    unlockVipTitle: 'VIP डिझाइन अनलॉक करा',
    unlockVipMessage: 'हे प्रीमियम डिझाइन मोफत अनलॉक करण्यासाठी एक छोटी जाहिरात पहा.',
    watchAdUnlock: 'जाहिरात पहा व अनलॉक करा',
    cancel: 'रद्द करा',
    createInTenSec: 'व्हाट्सअ‍ॅपवर शेअर करण्यासाठी डिझाइन निवडा',
    backToGallery: 'डिझाइन्स',
    quickEdit: 'झटपट बदल',
    shuffleWish: 'शुभेच्छा बदला',
    selectPhoto: 'फोटो निवडा',
    addWisherPhoto: 'शुभेच्छुक जोडा',
    wishersTitle: 'शुभेच्छुक / परिवार फोटो',
    layoutLabel: 'लेआउट प्रकार',
    photoModeOriginal: 'मूळ फोटो',
    photoModeAiCutout: 'AI कटआउट',
    photoModeFeathered: 'सॉफ्ट फेड',
    removingBg: 'बॅकग्राउंड काढत आहे...',
    aspectRatio: 'आकार',
    removeWatermark: 'वॉटरमार्क काढा (जाहिरात)',
    watermarkRemoved: 'वॉटरमार्क काढला',
    exportShare: 'शेअर करा',
    exporting: 'HD बॅनर तयार होत आहे...',
    headline: 'मुख्य शीर्षक',
    recipientName: 'नाव / वधू-वर',
    wishText: 'शुभेच्छा संदेश',
    eventDateVenue: 'दिनांक / ठिकाण',
    senderFooter: 'शुभेच्छुक',
    occasions: {
      BIRTHDAY: 'वाढदिवस',
      WEDDING: 'लग्नसमारंभ',
      ANNIVERSARY: 'वाढदिवस लग्नाचा',
      MILESTONE: 'शुभ कार्य',
      FESTIVAL: 'सण-उत्सव',
      TRIBUTE: 'भावपूर्ण श्रद्धांजली'
    }
  },
  gu: {
    ...EN_STRINGS,
    tagline: '૧૦ સેકન્ડમાં સુંદર ઉત્સવ બેનર બનાવો',
    uiLangLabel: 'એપ ભાષા',
    bannerLangLabel: 'બેનર ભાષા',
    senderProfile: 'પ્રેષક પ્રોફાઇલ',
    editProfile: 'પ્રોફાઇલ બદલો',
    senderPlaceholder: 'દા.ત. શુભેચ્છક: પટેલ પરિવાર',
    cityPlaceholder: 'દા.ત. અમદાવાદ, ગુજરાત',
    saveProfile: 'સાચવો',
    allOccasions: 'બધા',
    unlockVipTitle: 'VIP ટેમ્પલેટ અનલોક કરો',
    unlockVipMessage: 'આ પ્રીમિયમ ટેમ્પલેટ મફતમાં અનલોક કરવા માટે નાનો વિડિયો જુઓ.',
    watchAdUnlock: 'જાહેરાત જુઓ અને અનલોક કરો',
    cancel: 'રદ કરો',
    createInTenSec: 'વોટ્સએપ પર શેર કરવા માટે ડિઝાઇન પસંદ કરો',
    backToGallery: 'ટેમ્પલેટ્સ',
    quickEdit: 'ઝડપી ફેરફાર',
    shuffleWish: 'શુભેચ્છા બદલો',
    selectPhoto: 'ફોટો પસંદ કરો',
    addWisherPhoto: 'શુભેચ્છક ઉમેરો',
    wishersTitle: 'શુભેચ્છક / પરિવાર ફોટા',
    layoutLabel: 'લેઆઉટ શૈલી',
    photoModeOriginal: 'મૂળ ફોટો',
    photoModeAiCutout: 'AI કટઆઉટ',
    photoModeFeathered: 'સોફ્ટ ફેડ',
    removingBg: 'બેકગ્રાઉન્ડ દૂર થઈ રહ્યું છે...',
    aspectRatio: 'સાઈઝ',
    removeWatermark: 'વોટરમાર્ક હટાવો (જાહેરાત)',
    watermarkRemoved: 'વોટરમાર્ક દૂર થયો',
    exportShare: 'શેર કરો',
    exporting: 'HD બેનર તૈયાર થઈ રહ્યું છે...',
    headline: 'મુખ્ય શીર્ષક',
    recipientName: 'નામ / વર-વધૂ',
    wishText: 'શુભેચ્છા સંદેશ',
    eventDateVenue: 'તારીખ / સ્થળ',
    senderFooter: 'શુભેચ્છક (નીચેનું નામ)',
    occasions: {
      BIRTHDAY: 'જન્મદિવસ',
      WEDDING: 'લગ્ન',
      ANNIVERSARY: 'લગ્નતિથિ',
      MILESTONE: 'શુભ પ્રસંગ',
      FESTIVAL: 'તહેવાર',
      TRIBUTE: 'શ્રદ્ધાંજલિ'
    }
  },
  ta: {
    ...EN_STRINGS,
    tagline: '10 வினாடிகளில் தமிழ் வாழ்த்து பேனர்',
    uiLangLabel: 'ஆப் மொழி',
    bannerLangLabel: 'பேனர் மொழி',
    senderProfile: 'அனுப்புநர் விவரம்',
    editProfile: 'திருத்து',
    senderPlaceholder: 'எ.கா. அன்புடன்: சுந்தரம் குடும்பத்தினர்',
    cityPlaceholder: 'எ.கா. சென்னை, தமிழ்நாடு',
    saveProfile: 'சேமி',
    allOccasions: 'அனைத்தும்',
    unlockVipTitle: 'VIP டெம்ப்ளேட்டைத் திறக்கவும்',
    unlockVipMessage: 'இந்த பிரீமியம் வடிவமைப்பை இலவசமாகத் திறக்க ஒரு சிறிய விளம்பரத்தைப் பார்க்கவும்.',
    watchAdUnlock: 'விளம்பரம் பார்த்து திறக்கவும்',
    cancel: 'ரத்து செய்',
    createInTenSec: 'வாட்ஸ்அப்பில் பகிர டெம்ப்ளேட்டைத் தேர்ந்தெடுக்கவும்',
    backToGallery: 'வடிவமைப்புகள்',
    quickEdit: 'விரைவு திருத்தம்',
    shuffleWish: 'வாழ்த்து மாற்று',
    selectPhoto: 'புகைப்படம் சேர்க்க',
    addWisherPhoto: 'வாழ்த்துநர் சேர்க்க',
    wishersTitle: 'வாழ்த்துநர் / குடும்பப் படங்கள்',
    layoutLabel: 'அமைப்பு முறை',
    photoModeOriginal: 'அசல் படம்',
    photoModeAiCutout: 'AI கட்அவுட்',
    photoModeFeathered: 'மென்மையான மங்கல்',
    removingBg: 'பின்னணி நீக்கப்படுகிறது...',
    aspectRatio: 'அளவு',
    removeWatermark: 'வாட்டர்மார்க் நீக்கு (விளம்பரம்)',
    watermarkRemoved: 'வாட்டர்மார்க் நீக்கப்பட்டது',
    exportShare: 'பகிரவும்',
    exporting: 'HD பேனர் தயாராகிறது...',
    headline: 'தலைப்பு / வாழ்த்து',
    recipientName: 'பெயர் / மணமக்கள்',
    wishText: 'வாழ்த்துச் செய்தி',
    eventDateVenue: 'தேதி / இடம்',
    senderFooter: 'அனுப்புநர் பெயர்',
    occasions: {
      BIRTHDAY: 'பிறந்தநாள்',
      WEDDING: 'திருமணம்',
      ANNIVERSARY: 'திருமண நாள்',
      MILESTONE: 'சுப நிகழ்வு',
      FESTIVAL: 'பண்டிகை',
      TRIBUTE: 'அஞ்சலி'
    }
  },
  te: {
    ...EN_STRINGS,
    tagline: '10 సెకన్లలో పండుగ & శుభాకాంక్షల బ్యానర్',
    uiLangLabel: 'యాప్ భాష',
    bannerLangLabel: 'బ్యానర్ భాష',
    senderProfile: 'పంపినవారు',
    editProfile: 'మార్చు',
    senderPlaceholder: 'ఉదా. శుభాకాంక్షలతో: రావు కుటుంబం',
    cityPlaceholder: 'ఉదా. హైదరాబాద్, తెలంగాణ',
    saveProfile: 'సేవ్ చేయండి',
    allOccasions: 'అన్నీ',
    unlockVipTitle: 'VIP టెంప్లేట్ అన్‌లాక్ చేయండి',
    unlockVipMessage: 'ఈ ప్రీమియం టెంప్లేట్‌ను ఉచితంగా అన్‌లాక్ చేయడానికి చిన్న వీడియో యాడ్ చూడండి.',
    watchAdUnlock: 'యాడ్ చూసి అన్‌లాక్ చేయండి',
    cancel: 'రద్దు చేయండి',
    createInTenSec: 'వాట్సాప్‌లో షేర్ చేయడానికి టెంప్లేట్ ఎంచుకోండి',
    backToGallery: 'టెంప్లేట్లు',
    quickEdit: 'త్వరిత మార్పు',
    shuffleWish: 'శుభాకాంక్ష మార్చు',
    selectPhoto: 'ఫోటో ఎంచుకోండి',
    addWisherPhoto: 'సభ్యుడిని జోడించు',
    wishersTitle: 'శుభాకాంక్షలు తెలిపేవారు',
    layoutLabel: 'లేఅవుట్ శైలి',
    photoModeOriginal: 'అసలు ఫోటో',
    photoModeAiCutout: 'AI కట్అవుట్',
    photoModeFeathered: 'సాఫ్ట్ ఫేడ్',
    removingBg: 'బ్యాక్‌గ్రౌండ్ తొలగించబడుతోంది...',
    aspectRatio: 'సైజు',
    removeWatermark: 'వాటర్‌మార్క్ తొలగించు (యాడ్)',
    watermarkRemoved: 'వాటర్‌మార్క్ తొలగించబడింది',
    exportShare: 'షేర్ చేయండి',
    exporting: 'HD బ్యానర్ సిద్ధమవుతోంది...',
    headline: 'శీర్షిక / శుభాకాంక్ష',
    recipientName: 'పేరు / వధూవరులు',
    wishText: 'శుభాకాంక్షల సందేశం',
    eventDateVenue: 'తేదీ / వేదిక',
    senderFooter: 'పంపినవారు (క్రింది పేరు)',
    occasions: {
      BIRTHDAY: 'పుట్టినరోజు',
      WEDDING: 'వివాహం',
      ANNIVERSARY: 'వార్షికోత్సవం',
      MILESTONE: 'శుభకార్యం',
      FESTIVAL: 'పండుగ',
      TRIBUTE: 'నివాళి'
    }
  }
};

export function getBannerLanguageMeta(code: BannerLanguage): LanguageOption {
  return BANNER_LANGUAGES.find((l) => l.code === code) ?? BANNER_LANGUAGES[0];
}
