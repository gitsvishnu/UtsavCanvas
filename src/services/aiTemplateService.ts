import { loadHtmlImage } from './bgRemovalService';
import { getNextWish } from '../data/wishesBank';
import {
  PALETTE_PRESETS,
  type BannerLanguage,
  type BannerLayoutId,
  type BannerTemplate,
  type BannerThemePalette,
  type BgPatternStyle,
  type LocalizedTemplateContent,
  type MotifStyle,
  type OccasionCategory,
  type WishTone
} from '../types/banner';

export interface AiTemplatePromptInput {
  promptText: string;
  occasion: OccasionCategory;
  language: BannerLanguage;
  tone: WishTone;
  layoutHint?: BannerLayoutId;
  geminiApiKey?: string;
}

export interface AiGeneratedTemplateResult {
  template: BannerTemplate;
  bgPattern: BgPatternStyle;
  source: 'gemini' | 'on-device-ai';
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

function darkenHex(r: number, g: number, b: number, factor: number): string {
  return rgbToHex(r * factor, g * factor, b * factor);
}

/**
 * On-device computer-vision helper: samples pixels from the user's uploaded photo
 * to synthesize a harmonious dark/royal gradient + contrasting gold/accent palette.
 */
export async function extractAiPaletteFromPhoto(
  imageSrc: string
): Promise<BannerThemePalette> {
  const img = await loadHtmlImage(imageSrc);
  const canvas = document.createElement('canvas');
  const sampleSize = 36;
  canvas.width = sampleSize;
  canvas.height = sampleSize;

  const ctx = canvas.getContext('2d');
  if (!ctx) return PALETTE_PRESETS[0];

  ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
  const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);

  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let count = 0;
  let bestSat = -1;
  let accentR = 255;
  let accentG = 195;
  let accentB = 48;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 120) continue; // Skip transparent cutout background pixels
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    rSum += r;
    gSum += g;
    bSum += b;
    count += 1;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    if (sat > bestSat && max > 90) {
      bestSat = sat;
      accentR = r;
      accentG = g;
      accentB = b;
    }
  }

  if (count === 0) return PALETTE_PRESETS[0];

  const avgR = rSum / count;
  const avgG = gSum / count;
  const avgB = bSum / count;

  const accentHex =
    bestSat > 0.28
      ? rgbToHex(Math.min(255, accentR + 30), Math.min(255, accentG + 30), accentB)
      : '#FFD166';

  return {
    id: `photo-ai-${Date.now()}`,
    name: 'AI Photo Match',
    bgGradientStart: darkenHex(avgR, avgG, avgB, 0.34),
    bgGradientMid: darkenHex(avgR, avgG, avgB, 0.56),
    bgGradientEnd: darkenHex(avgR, avgG, avgB, 0.22),
    accentPrimary: accentHex,
    accentSecondary: '#FFE08A',
    headlineColor: '#FFF3C4',
    bodyTextColor: '#FFFFFF',
    footerBgColor: accentHex,
    footerTextColor: '#1B0B2E',
    frameStrokeColor: accentHex,
    badgeBgColor: darkenHex(accentR, accentG, accentB, 0.65),
    badgeTextColor: '#FFFFFF'
  };
}

function inferLayoutFromPrompt(
  prompt: string,
  occasion: OccasionCategory,
  hint?: BannerLayoutId
): BannerLayoutId {
  if (hint) return hint;
  const p = prompt.toLowerCase();
  if (
    p.includes('leader') ||
    p.includes('party') ||
    p.includes('senior') ||
    p.includes('karyakarta') ||
    p.includes('mandal') ||
    p.includes('political') ||
    p.includes('नेता') ||
    p.includes('नेते')
  ) {
    return 'leader-hierarchy';
  }
  if (p.includes('collage') || p.includes('grid') || p.includes('memories')) {
    return 'multi-collage';
  }
  if (p.includes('wisher') || p.includes('friends') || p.includes('family') || p.includes('squad')) {
    return 'wishers-strip';
  }
  if (p.includes('arch') || p.includes('royal') || occasion === 'WEDDING') {
    return 'royal-arch';
  }
  if (p.includes('split') || occasion === 'TRIBUTE') {
    return 'split-editorial';
  }
  return 'classic-center';
}

function inferPaletteFromPrompt(
  prompt: string,
  occasion: OccasionCategory
): BannerThemePalette {
  const p = prompt.toLowerCase();
  if (p.includes('saffron') || p.includes('bhagwa') || p.includes('orange') || p.includes('भगवा')) {
    return PALETTE_PRESETS[0];
  }
  if (p.includes('blue') || p.includes('sapphire') || p.includes('royal')) {
    return PALETTE_PRESETS[1];
  }
  if (p.includes('maroon') || p.includes('pink') || p.includes('paithani') || p.includes('silk')) {
    return PALETTE_PRESETS[2];
  }
  if (p.includes('green') || p.includes('emerald') || p.includes('mehendi')) {
    return PALETTE_PRESETS[3];
  }
  if (p.includes('tiranga') || p.includes('tricolor') || p.includes('republic') || p.includes('independence')) {
    return PALETTE_PRESETS[4];
  }
  if (p.includes('white') || p.includes('ivory') || p.includes('peace') || occasion === 'TRIBUTE') {
    return PALETTE_PRESETS[5];
  }
  if (occasion === 'BIRTHDAY') return PALETTE_PRESETS[2];
  if (occasion === 'FESTIVAL') return PALETTE_PRESETS[0];
  return PALETTE_PRESETS[1];
}

function inferMotifFromPrompt(prompt: string, occasion: OccasionCategory): MotifStyle {
  const p = prompt.toLowerCase();
  if (p.includes('leader') || p.includes('party') || p.includes('mandal')) return 'saffron-flex';
  if (p.includes('diwali') || p.includes('diya')) return 'diwali-diyas';
  if (p.includes('eid') || p.includes('moon')) return 'crescent-lantern';
  if (p.includes('holi') || p.includes('color')) return 'holi-splashes';
  if (p.includes('mehendi')) return 'mehendi-paisley';
  if (p.includes('haldi')) return 'haldi-floral';
  if (occasion === 'BIRTHDAY') return 'confetti-sparkles';
  if (occasion === 'WEDDING') return 'royal-mandala';
  if (occasion === 'TRIBUTE') return 'serene-jasmine';
  return 'marigold-toran';
}

function buildLocalizedDefaults(
  lang: BannerLanguage,
  content: LocalizedTemplateContent
): Record<BannerLanguage, LocalizedTemplateContent> {
  const fallback: LocalizedTemplateContent = { ...content };
  return {
    en: lang === 'en' ? content : fallback,
    hi: lang === 'hi' ? content : fallback,
    mr: lang === 'mr' ? content : fallback,
    gu: lang === 'gu' ? content : fallback,
    ta: lang === 'ta' ? content : fallback,
    te: lang === 'te' ? content : fallback,
    kn: lang === 'kn' ? content : fallback,
    bn: lang === 'bn' ? content : fallback
  };
}

function getDefaultHeadlines(
  occasion: OccasionCategory,
  language: BannerLanguage
): { headline: string; subHeadline: string; recipient: string; meta: string } {
  const map: Record<
    OccasionCategory,
    Partial<Record<BannerLanguage, { headline: string; subHeadline: string; recipient: string; meta: string }>>
  > = {
    BIRTHDAY: {
      en: { headline: 'Happy Birthday!', subHeadline: 'AI Custom Celebration', recipient: 'Honoree Name', meta: 'Celebrating Joy & Success' },
      hi: { headline: 'जन्मदिन की हार्दिक बधाई!', subHeadline: 'विशेष शुभकामना संदेश', recipient: 'माननीय नाम', meta: 'उत्तम स्वास्थ्य एवं दीर्घायु की कामना' },
      mr: { headline: 'वाढदिवसाच्या हार्दिक शुभेच्छा!', subHeadline: 'विशेष अभिष्टचिंतन', recipient: 'माननीय नाव', meta: 'उदंड आयुष्य व उत्तम आरोग्य लाभो' },
      gu: { headline: 'જન્મદિવસની હાર્દિક શુભેચ્છા!', subHeadline: 'ખાસ શુભેચ્છા સંદેશ', recipient: 'માનનીય નામ', meta: 'સુખ અને સમૃદ્ધિની શુભકામના' },
      ta: { headline: 'இனிய பிறந்தநாள் வாழ்த்துக்கள்!', subHeadline: 'சிறப்பு வாழ்த்து', recipient: 'பெயர்', meta: 'நல்லாசியும் மகிழ்ச்சியும்' },
      te: { headline: 'జన్మదిన శుభాకాంక్షలు!', subHeadline: 'ప్రత్యేక శుభాకాంక్ష', recipient: 'పేరు', meta: 'ఆయురారోగ్య ఐశ్వర్యాలు' },
      kn: { headline: 'ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು!', subHeadline: 'ವಿಶೇಷ ಶುಭಾಶಯ', recipient: 'ಹೆಸರು', meta: 'ಶುಭ ಹಾರೈಕೆಗಳು' },
      bn: { headline: 'শুভ জন্মদিন!', subHeadline: 'বিশেষ শুভেচ্ছা বার্তা', recipient: 'নাম', meta: 'সুস্বাস্থ্য ও আনন্দ কামনা' }
    },
    WEDDING: {
      en: { headline: 'Shubh Vivah', subHeadline: 'Save The Date', recipient: 'Bride & Groom', meta: 'With Blessings & Love' },
      hi: { headline: 'शुभ विवाह निमंत्रण', subHeadline: 'सस्नेह आमंत्रण', recipient: 'वर एवं वधू', meta: 'सपरिवार पधारने का आग्रह' },
      mr: { headline: 'मंगल परिणय सोहळा', subHeadline: 'सस्नेह निमंत्रण', recipient: 'वधू आणि वर', meta: 'शुभ आशीर्वादासाठी उपस्थित राहावे' }
    },
    ANNIVERSARY: {
      en: { headline: 'Happy Anniversary!', subHeadline: 'Milestone of Love', recipient: 'Lovely Couple', meta: 'Forever Together' },
      hi: { headline: 'विवाह वर्षगांठ मुबारक!', subHeadline: 'अटूट बंधन', recipient: 'युगल जोड़ी', meta: 'सदा सुखी रहें' },
      mr: { headline: 'लग्नाच्या वाढदिवसाच्या शुभेच्छा!', subHeadline: 'सहजीवनाचा आनंदोत्सव', recipient: 'सौ. व श्री.', meta: 'अखंड स्नेह आणि आनंद' }
    },
    MILESTONE: {
      en: { headline: 'Warm Congratulations!', subHeadline: 'Auspicious Milestone', recipient: 'Family / Venture', meta: 'New Beginnings & Prosperity' },
      hi: { headline: 'हार्दिक बधाई एवं शुभकामनाएँ!', subHeadline: 'मंगल अवसर', recipient: 'परिवार / प्रतिष्ठान', meta: 'सुख और समृद्धि की कामना' },
      mr: { headline: 'मनःपूर्वक अभिनंदन व शुभेच्छा!', subHeadline: 'शुभ प्रसंग', recipient: 'परिवार / प्रतिष्ठान', meta: 'यश व भरभराटीच्या शुभेच्छा' }
    },
    FESTIVAL: {
      en: { headline: 'Festive Greetings!', subHeadline: 'Peace & Prosperity', recipient: 'Warm Wishes', meta: 'Celebrating Together' },
      hi: { headline: 'पावन पर्व की शुभकामनाएँ!', subHeadline: 'मंगलमय उत्सव', recipient: 'हार्दिक बधाई', meta: 'सुख-शांति की कामना' },
      mr: { headline: 'मंगलमय सणाच्या शुभेच्छा!', subHeadline: 'आनंदोत्सव', recipient: 'सस्नेह शुभेच्छा', meta: 'सुख, शांती व समृद्धी' }
    },
    TRIBUTE: {
      en: { headline: 'In Loving Memory', subHeadline: 'Humble Tribute', recipient: 'Respected Soul', meta: 'Om Shanti' },
      hi: { headline: 'भावपूर्ण श्रद्धांजलि', subHeadline: 'विनम्र नमन', recipient: 'पुण्यात्मा', meta: 'ॐ शांति' },
      mr: { headline: 'भावपूर्ण श्रद्धांजली', subHeadline: 'विनम्र अभिवादन', recipient: 'पुण्यस्मरण', meta: 'ॐ शांती' }
    }
  };

  const langMap = map[occasion];
  return (
    langMap[language] ??
    langMap.en ?? {
      headline: 'Special Celebration',
      subHeadline: 'Custom Banner',
      recipient: 'Honoree',
      meta: 'Warm Wishes'
    }
  );
}

/**
 * Generates a complete custom BannerTemplate from a natural-language prompt.
 * Uses Gemini API when an optional API key is provided, or an intelligent
 * on-device cultural semantic engine when running 100% offline/free.
 */
export async function generateAiCustomTemplate(
  input: AiTemplatePromptInput
): Promise<AiGeneratedTemplateResult> {
  const { promptText, occasion, language, tone, layoutHint, geminiApiKey } = input;

  const baseLayout = inferLayoutFromPrompt(promptText, occasion, layoutHint);
  const basePalette = inferPaletteFromPrompt(promptText, occasion);
  const baseMotif = inferMotifFromPrompt(promptText, occasion);
  const defaults = getDefaultHeadlines(occasion, language);
  const seedWish = getNextWish({
    occasion,
    language,
    tone,
    currentWishText: ''
  }).text;

  const bgPattern: BgPatternStyle =
    baseLayout === 'leader-hierarchy'
      ? 'sunburst'
      : occasion === 'BIRTHDAY'
        ? 'confetti'
        : 'mandala';

  // Optional Gemini cloud enhancement if user supplied their own Gemini API key
  if (geminiApiKey && geminiApiKey.trim().length > 10) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        geminiApiKey.trim()
      )}`;
      const systemPrompt = `You design Indian cultural & event greeting banners. Given user prompt "${promptText}", occasion "${occasion}", language code "${language}", tone "${tone}", return ONLY valid JSON with keys:
{
  "name": "short template title in English",
  "headline": "concise greeting in language ${language}",
  "subHeadline": "short badge text in language ${language}",
  "recipientPlaceholder": "honoree/couple/leader name placeholder in language ${language}",
  "recipientRolePlaceholder": "short role/designation if applicable else empty string",
  "wishText": "2-sentence culturally rich wish in language ${language}",
  "eventDatePlaceholder": "short occasion/date note in language ${language}",
  "bgStart": "#hex",
  "bgMid": "#hex",
  "bgEnd": "#hex",
  "accent": "#hex"
}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });
      if (res.ok) {
        const json = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText) as Record<string, string>;
          const aiPalette: BannerThemePalette = {
            ...basePalette,
            bgGradientStart: parsed.bgStart || basePalette.bgGradientStart,
            bgGradientMid: parsed.bgMid || basePalette.bgGradientMid,
            bgGradientEnd: parsed.bgEnd || basePalette.bgGradientEnd,
            accentPrimary: parsed.accent || basePalette.accentPrimary,
            frameStrokeColor: parsed.accent || basePalette.frameStrokeColor
          };
          const localizedContent: LocalizedTemplateContent = {
            headline: parsed.headline || defaults.headline,
            subHeadline: parsed.subHeadline || defaults.subHeadline,
            recipientPlaceholder: parsed.recipientPlaceholder || defaults.recipient,
            recipientRolePlaceholder: parsed.recipientRolePlaceholder || '',
            wishText: parsed.wishText || seedWish,
            eventDatePlaceholder: parsed.eventDatePlaceholder || defaults.meta
          };
          const tpl: BannerTemplate = {
            id: `custom-ai-${Date.now()}`,
            slug: `custom-ai-${Date.now()}`,
            name: parsed.name || `AI ${occasion} Banner`,
            occasion,
            subOccasion: 'AI Generated Custom',
            defaultTone: tone,
            defaultLayout: baseLayout,
            isVip: false,
            motif: baseMotif,
            palette: aiPalette,
            headlineFontByLang: {
              en: 'Playfair Display',
              hi: 'Rozha One',
              mr: 'Rozha One',
              gu: 'Baloo Bhai 2',
              ta: 'Noto Serif Tamil',
              te: 'Noto Sans Telugu',
              kn: 'Noto Sans Kannada',
              bn: 'Noto Sans Bengali'
            },
            bodyFontByLang: {
              en: 'Playfair Display',
              hi: 'Noto Sans Devanagari',
              mr: 'Noto Sans Devanagari',
              gu: 'Noto Sans Gujarati',
              ta: 'Noto Serif Tamil',
              te: 'Noto Sans Telugu',
              kn: 'Noto Sans Kannada',
              bn: 'Noto Sans Bengali'
            },
            photoFrameShape: baseLayout === 'royal-arch' ? 'arch' : 'circle',
            defaultCutoutMode: 'feathered',
            localized: buildLocalizedDefaults(language, localizedContent)
          };
          return { template: tpl, bgPattern, source: 'gemini' };
        }
      }
    } catch (err) {
      console.warn('[AI Template] Gemini fallback to on-device composer:', err);
    }
  }

  // On-device AI Semantic Template Synthesis (100% offline/instant)
  const cleanTitle =
    promptText.trim().length > 3
      ? promptText.trim().slice(0, 32)
      : `AI ${occasion.charAt(0) + occasion.slice(1).toLowerCase()} Design`;

  const localizedContent: LocalizedTemplateContent = {
    headline: defaults.headline,
    subHeadline: defaults.subHeadline,
    recipientPlaceholder: defaults.recipient,
    recipientRolePlaceholder:
      baseLayout === 'leader-hierarchy'
        ? language === 'mr'
          ? 'पदाधिकारी / समाजसेवक'
          : language === 'hi'
            ? 'पदाधिकारी / जनसेवक'
            : 'Leader / Member'
        : '',
    wishText: seedWish,
    eventDatePlaceholder: defaults.meta
  };

  const template: BannerTemplate = {
    id: `custom-ai-${Date.now()}`,
    slug: `custom-ai-${Date.now()}`,
    name: cleanTitle,
    occasion,
    subOccasion: 'AI Custom Template',
    defaultTone: tone,
    defaultLayout: baseLayout,
    isVip: false,
    motif: baseMotif,
    palette: basePalette,
    headlineFontByLang: {
      en: 'Playfair Display',
      hi: 'Rozha One',
      mr: 'Rozha One',
      gu: 'Baloo Bhai 2',
      ta: 'Noto Serif Tamil',
      te: 'Noto Sans Telugu',
      kn: 'Noto Sans Kannada',
      bn: 'Noto Sans Bengali'
    },
    bodyFontByLang: {
      en: 'Playfair Display',
      hi: 'Noto Sans Devanagari',
      mr: 'Noto Sans Devanagari',
      gu: 'Noto Sans Gujarati',
      ta: 'Noto Serif Tamil',
      te: 'Noto Sans Telugu',
      kn: 'Noto Sans Kannada',
      bn: 'Noto Sans Bengali'
    },
    photoFrameShape: baseLayout === 'royal-arch' ? 'arch' : 'circle',
    defaultCutoutMode: 'feathered',
    localized: buildLocalizedDefaults(language, localizedContent)
  };

  return { template, bgPattern, source: 'on-device-ai' };
}

/**
 * AI Wish Writer: Personalizes a wish using the recipient name + occasion + language + tone.
 */
export async function generatePersonalizedAiWish(params: {
  occasion: OccasionCategory;
  language: BannerLanguage;
  tone: WishTone;
  recipientName: string;
  currentWish: string;
  geminiApiKey?: string;
}): Promise<string> {
  const { occasion, language, tone, recipientName, currentWish, geminiApiKey } = params;

  if (geminiApiKey && geminiApiKey.trim().length > 10) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        geminiApiKey.trim()
      )}`;
      const prompt = `Write a short, warm 2-sentence Indian cultural ${occasion} wish in language "${language}" with a "${tone}" tone addressed to "${recipientName}". Return plain text only without quotes.`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (res.ok) {
        const json = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return text;
      }
    } catch {
      // Fallback gracefully to offline composer
    }
  }

  const nextWish = getNextWish({
    occasion,
    language,
    tone,
    currentWishText: currentWish
  }).text;

  const cleanRecipient = recipientName.trim();
  if (!cleanRecipient || nextWish.includes(cleanRecipient)) {
    return nextWish;
  }

  if (language === 'en') {
    return `Dear ${cleanRecipient}, ${nextWish.charAt(0).toLowerCase() + nextWish.slice(1)}`;
  }
  return `${cleanRecipient} — ${nextWish}`;
}
