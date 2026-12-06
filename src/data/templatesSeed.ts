import type {
  BannerLanguage,
  BannerTemplate,
  LocalizedTemplateContent
} from '../types/banner';

/**
 * Helper enforcing explicit translations for all 8 supported Banner Languages
 * (en, hi, mr, gu, ta, te, kn, bn) with zero fallback to Hindi or English.
 */
function defineAllLanguages(
  loc: Record<BannerLanguage, LocalizedTemplateContent>
): Record<BannerLanguage, LocalizedTemplateContent> {
  return loc;
}

const DEFAULT_HEADLINE_FONTS: BannerTemplate['headlineFontByLang'] = {
  en: 'Playfair Display',
  hi: 'Rozha One',
  mr: 'Rozha One',
  gu: 'Baloo Bhai 2',
  ta: 'Noto Serif Tamil',
  te: 'Noto Sans Telugu',
  kn: 'Noto Sans Kannada',
  bn: 'Noto Sans Bengali'
};

const DEFAULT_BODY_FONTS: BannerTemplate['bodyFontByLang'] = {
  en: 'Playfair Display',
  hi: 'Noto Sans Devanagari',
  mr: 'Noto Sans Devanagari',
  gu: 'Noto Sans Gujarati',
  ta: 'Noto Serif Tamil',
  te: 'Noto Sans Telugu',
  kn: 'Noto Sans Kannada',
  bn: 'Noto Sans Bengali'
};

export const TEMPLATES_SEED: BannerTemplate[] = [
  // 1. BIRTHDAY — Leader & Karyakarta Hierarchy
  {
    id: 'tpl-birthday-leader-hierarchy',
    slug: 'birthday-leader-hierarchy',
    name: 'Leader & Karyakarta Birthday',
    occasion: 'BIRTHDAY',
    subOccasion: 'Party Hierarchy (Senior → You → Team)',
    defaultTone: 'traditional',
    defaultLayout: 'leader-hierarchy',
    isVip: false,
    motif: 'saffron-flex',
    palette: {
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
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'portrait-blend',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Happy Birthday!',
        subHeadline: 'Youth Leader & Social Worker',
        recipientPlaceholder: 'Shri Vikram Kulkarni',
        recipientRolePlaceholder: 'District Secretary • Yuva Morcha',
        wishText:
          'Wishing our dynamic leader boundless energy, good health, and continued success in serving the community!',
        eventDatePlaceholder: 'Public Welfare & Celebration',
        topLeadersHeading: 'Under Guidance Of (Senior Leaders)',
        wishersHeading: 'Team & Supporters'
      },
      hi: {
        headline: 'जन्मदिन की हार्दिक बधाई!',
        subHeadline: 'जनसेवक एवं युवा नेतृत्व',
        recipientPlaceholder: 'श्री विक्रम कुलकर्णी जी',
        recipientRolePlaceholder: 'जिला महामंत्री • युवा मोर्चा',
        wishText:
          'जनसेवा के प्रति समर्पित हमारे लोकप्रिय नेतृत्व को जन्मदिन की कोटि-कोटि शुभकामनाएँ एवं दीर्घायु की कामना!',
        eventDatePlaceholder: 'संगठन एवं समाज सेवा समर्पित',
        topLeadersHeading: 'मार्गदर्शक एवं वरिष्ठ नेतृत्व',
        wishersHeading: 'शुभेच्छु एवं कार्यकर्ता परिवार'
      },
      mr: {
        headline: 'वाढदिवसाच्या हार्दिक शुभेच्छा!',
        subHeadline: 'लोकप्रिय जनसेवक व नेतृत्व',
        recipientPlaceholder: 'श्री. विक्रम कुलकर्णी',
        recipientRolePlaceholder: 'जिल्हा सरचिटणीस • युवा मोर्चा',
        wishText:
          'समाजकार्याचा ध्यास आणि लोकांच्या मनात स्थान असलेल्या आपल्या लाडक्या नेतृत्वास उदंड आयुष्य व उत्तम आरोग्य लाभो!',
        eventDatePlaceholder: 'सस्नेह अभिष्टचिंतन सोहळा',
        topLeadersHeading: 'मार्गदर्शक व वरिष्ठ नेते',
        wishersHeading: 'पदाधिकारी व कार्यकर्ते'
      },
      gu: {
        headline: 'જન્મદિવસની હાર્દિક શુભેચ્છા!',
        subHeadline: 'જનસેવક અને યુવા નેતૃત્વ',
        recipientPlaceholder: 'શ્રી વિક્રમભાઈ પટેલ',
        recipientRolePlaceholder: 'જિલ્લા મહામંત્રી • યુવા મોરચો',
        wishText:
          'લોકસેવાને સમર્પિત આપણા લોકપ્રિય નેતાને ઉત્તમ સ્વાસ્થ્ય, દીર્ઘાયુ અને યશસ્વી સફળતાની શુભેચ્છા!',
        eventDatePlaceholder: 'સમાજસેવા અને અભિનંદન',
        topLeadersHeading: 'માર્ગદર્શક વરિષ્ઠ નેતાઓ',
        wishersHeading: 'કાર્યકર્તા અને શુભેચ્છકો'
      },
      ta: {
        headline: 'இனிய பிறந்தநாள் வாழ்த்துக்கள்!',
        subHeadline: 'மக்கள் நலப் பணியாளர்',
        recipientPlaceholder: 'திரு. விக்ரம் சுந்தரம்',
        recipientRolePlaceholder: 'மாவட்ட செயலாளர் • இளைஞர் அணி',
        wishText:
          'மக்கள் பணியில் அயராது உழைக்கும் நமது இளம் தலைவருக்கு நீண்ட ஆயுளும் நலமும் கிடைக்க வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'மக்கள் நல விழா',
        topLeadersHeading: 'மூத்த தலைவர்கள்',
        wishersHeading: 'தொண்டர்கள் & நண்பர்கள்'
      },
      te: {
        headline: 'జన్మదిన శుభాకాంక్షలు!',
        subHeadline: 'ప్రజా సేవకుడు & యువ నాయకత్వం',
        recipientPlaceholder: 'శ్రీ విక్రమ్ రావు గారు',
        recipientRolePlaceholder: 'జిల్లా కార్యదర్శి • యువ మోర్చా',
        wishText:
          'ప్రజాసేవలో ఎప్పుడూ ముందుండే మా ప్రియతమ నాయకునికి ఆయురారోగ్యాలు మరియు మరింత విజయం కలగాలని శుభాకాంక్షలు!',
        eventDatePlaceholder: 'అభినందన సభ',
        topLeadersHeading: 'సీనియర్ నాయకులు',
        wishersHeading: 'కార్యకర్తలు & అభిమానులు'
      },
      kn: {
        headline: 'ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಜನಸೇವಕ ಮತ್ತು ಯುವ ನಾಯಕ',
        recipientPlaceholder: 'ಶ್ರೀ ವಿಕ್ರಮ್ ರಾವ್',
        recipientRolePlaceholder: 'ಜಿಲ್ಲಾ ಕಾರ್ಯದರ್ಶಿ • ಯುವ ಮೋರ್ಚಾ',
        wishText:
          'ಸಮಾಜಸೇವೆಯಲ್ಲಿ ಸದಾ ಮುಂಚೂಣಿಯಲ್ಲಿರುವ ನಮ್ಮ ನೆಚ್ಚಿನ ನಾಯಕರಿಗೆ ಉತ್ತಮ ಆರೋಗ್ಯ ಮತ್ತು ದೀರ್ಘಾಯುಷ್ಯ ಲಭಿಸಲಿ!',
        eventDatePlaceholder: 'ಸಾರ್ವಜನಿಕ ಅಭಿನಂದನೆ',
        topLeadersHeading: 'ಹಿರಿಯ ನಾಯಕರು',
        wishersHeading: 'ಕಾರ್ಯಕರ್ತರು ಮತ್ತು ಬೆಂಬಲಿಗರು'
      },
      bn: {
        headline: 'শুভ জন্মদিন!',
        subHeadline: 'জনসেবক ও যুব নেতৃত্ব',
        recipientPlaceholder: 'শ্রী বিক্রম চট্টোপাধ্যায়',
        recipientRolePlaceholder: 'জেলা সম্পাদক • যুব মোর্চা',
        wishText:
          'জনসেবায় নিবেদিতপ্রাণ আমাদের প্রিয় নেতার সুস্বাস্থ্য, দীর্ঘায়ু ও উজ্জ্বল ভবিষ্যৎ কামনা করি!',
        eventDatePlaceholder: 'শুভ অভিনন্দন',
        topLeadersHeading: 'শীর্ষ নেতৃত্ববৃন্দ',
        wishersHeading: 'কর্মীবৃন্দ ও শুভানুধ্যায়ী'
      }
    })
  },

  // 2. BIRTHDAY — Royal Marigold Wishes
  {
    id: 'tpl-birthday-royal-marigold',
    slug: 'birthday-royal-marigold',
    name: 'Royal Marigold Birthday',
    occasion: 'BIRTHDAY',
    subOccasion: 'Parents / Blessings',
    defaultTone: 'warm',
    defaultLayout: 'classic-center',
    isVip: false,
    motif: 'marigold-toran',
    palette: {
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
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'portrait-blend',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Happy Birthday!',
        subHeadline: 'Warmest Blessings & Joy',
        recipientPlaceholder: 'Shri Rajeshwar Deshmukh',
        wishText:
          'May your year ahead bloom with radiant health, boundless joy, and cherished moments with everyone you love.',
        eventDatePlaceholder: 'Celebrating Grace & Wisdom',
        wishersHeading: 'Warm Wishes From'
      },
      hi: {
        headline: 'जन्मदिन मुबारक!',
        subHeadline: 'स्नेह और अनंत आशीर्वाद',
        recipientPlaceholder: 'श्री राजेश देशमुख जी',
        wishText:
          'सूरज जैसी चमक और फूलों जैसी मुस्कान सदा आपके साथ रहे। जन्मदिन की हार्दिक शुभकामनाएँ और अनंत आशीर्वाद!',
        eventDatePlaceholder: 'उत्तम स्वास्थ्य एवं दीर्घायु की कामना',
        wishersHeading: 'शुभकामनाओं सहित'
      },
      mr: {
        headline: 'वाढदिवसाच्या हार्दिक शुभेच्छा!',
        subHeadline: 'मंगलमय अभिष्टचिंतन',
        recipientPlaceholder: 'श्री. राजेश देशमुख',
        wishText:
          'उदंड आयुष्य, उत्तम आरोग्य आणि यशाची नवी शिखरे आपणास लाभोत, हीच सदिच्छा! वाढदिवसाच्या मनःपूर्वक शुभेच्छा!',
        eventDatePlaceholder: 'सस्नेह अभिष्टचिंतन',
        wishersHeading: 'शुभेच्छुक'
      },
      gu: {
        headline: 'જન્મદિવસની શુભેચ્છા!',
        subHeadline: 'સ્નેહ અને આશીર્વાદ',
        recipientPlaceholder: 'શ્રી રાજેશભાઈ પટેલ',
        wishText:
          'તમારું જીવન સુખ, શાંતિ, સ્વાસ્થ્ય અને અપાર ખુશીઓથી ભરેલું રહે એવી અંતરની શુભેચ્છા.',
        eventDatePlaceholder: 'મંગલમય શુભકામનાઓ',
        wishersHeading: 'શુભેચ્છક'
      },
      ta: {
        headline: 'இனிய பிறந்தநாள் வாழ்த்துக்கள்!',
        subHeadline: 'நல்லாசியும் மகிழ்ச்சியும்',
        recipientPlaceholder: 'திரு. ராஜேஷ் குமார்',
        wishText:
          'நல்ல ஆரோக்கியமும், நீண்ட ஆயுளும், எல்லா வளங்களும் பெற்று மகிழ்வுடன் வாழ இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'அன்புடன் வாழ்த்துக்கள்',
        wishersHeading: 'வாழ்த்துநர்கள்'
      },
      te: {
        headline: 'జన్మదిన శుభాకాంక్షలు!',
        subHeadline: 'శుభాశీస్సులు',
        recipientPlaceholder: 'శ్రీ రాజేష్ గారు',
        wishText:
          'ఆయురారోగ్య ఐశ్వర్యాలతో మీరు నిండు నూరేళ్ళు ఆనందంగా జీవించాలని కోరుకుంటూ జన్మదిన శుభాకాంక్షలు!',
        eventDatePlaceholder: 'శుభాభివందనలతో',
        wishersHeading: 'శుభాకాంక్షలు'
      },
      kn: {
        headline: 'ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಶುಭ ಹಾರೈಕೆಗಳು',
        recipientPlaceholder: 'ಶ್ರೀ ರಾಜೇಶ್ ರಾವ್',
        wishText:
          'ನಿಮ್ಮ ಬದುಕು ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಉತ್ತಮ ಆರೋಗ್ಯದಿಂದ ತುಂಬಿರಲಿ ಎಂದು ಹಾರೈಸುತ್ತೇವೆ.',
        eventDatePlaceholder: 'ಪ್ರೀತಿಯ ಶುಭಾಶಯಗಳು',
        wishersHeading: 'ಶುಭ ಹಾರೈಸುವವರು'
      },
      bn: {
        headline: 'শুভ জন্মদিন!',
        subHeadline: 'আন্তরিক শুভেচ্ছা ও ভালোবাসা',
        recipientPlaceholder: 'শ্রী রাজেশ চট্টোপাধ্যায়',
        wishText:
          'আপনার আগামী দিনগুলো সুখ, শান্তি এবং সুস্বাস্থ্যে ভরে উঠুক—এই কামনাই করি।',
        eventDatePlaceholder: 'শুভকামনায়',
        wishersHeading: 'শুভেচ্ছান্তে'
      }
    })
  },

  // 3. BIRTHDAY — Squad & Multi-Wishers
  {
    id: 'tpl-birthday-multi-wishers',
    slug: 'birthday-multi-wishers',
    name: 'Birthday Squad & Wishers',
    occasion: 'BIRTHDAY',
    subOccasion: 'Multiple Wishers Strip',
    defaultTone: 'warm',
    defaultLayout: 'wishers-strip',
    isVip: false,
    motif: 'ribbon-celebration',
    palette: {
      bgGradientStart: '#1D1147',
      bgGradientMid: '#431C75',
      bgGradientEnd: '#140B33',
      accentPrimary: '#FFBE0B',
      accentSecondary: '#FF006E',
      headlineColor: '#FFE66D',
      bodyTextColor: '#FFFFFF',
      footerBgColor: '#FFBE0B',
      footerTextColor: '#1B0C3D',
      frameStrokeColor: '#FFBE0B',
      badgeBgColor: '#FF006E',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'circle',
    defaultCutoutMode: 'ai-cutout',
    localized: defineAllLanguages({
      en: {
        headline: 'Happy Birthday!',
        subHeadline: 'With Lots of Love From All of Us',
        recipientPlaceholder: 'Ananya Verma',
        wishText:
          'From all of us who adore you—here is to endless laughter, crazy adventures, and your brightest year yet!',
        eventDatePlaceholder: 'Family & Friends Special',
        wishersHeading: 'Birthday Wishers'
      },
      hi: {
        headline: 'जन्मदिन की ढेरों बधाई!',
        subHeadline: 'परिवार व मित्रों की ओर से',
        recipientPlaceholder: 'अनन्या वर्मा',
        wishText:
          'हम सबकी ओर से जन्मदिन की ढेरों बधाइयाँ! आपकी दोस्ती और साथ हमेशा यूँ ही रोशन रहे।',
        eventDatePlaceholder: 'स्नेहीजन एवं मित्र परिवार',
        wishersHeading: 'शुभेच्छु परिवार'
      },
      mr: {
        headline: 'वाढदिवसाच्या झक्कास शुभेच्छा!',
        subHeadline: 'कुटुंब व मित्रपरिवाराकडून',
        recipientPlaceholder: 'अनन्या कुलकर्णी',
        wishText:
          'सर्व मित्रपरिवार आणि कुटुंबीयांकडून वाढदिवसाच्या लाख-लाख शुभेच्छा! असाच हसरा रहा!',
        eventDatePlaceholder: 'आनंदोत्सव सोहळा',
        wishersHeading: 'शुभेच्छुक मंडळी'
      },
      gu: {
        headline: 'જન્મદિવસની ખૂબ ખૂબ શુભેચ્છા!',
        subHeadline: 'પરિવાર અને મિત્રો તરફથી',
        recipientPlaceholder: 'અનન્યા પટેલ',
        wishText:
          'અમારા બધા તરફથી તમને જન્મદિવસની હાર્દિક શુભેચ્છાઓ! તમારું જીવન ખુશીઓથી મહેકતું રહે.',
        eventDatePlaceholder: 'પરિવાર અને મિત્રમંડળ',
        wishersHeading: 'શુભેચ્છક મિત્રો'
      },
      ta: {
        headline: 'பிறந்தநாள் நல்வாழ்த்துக்கள்!',
        subHeadline: 'குடும்பம் மற்றும் நண்பர்கள் சார்பாக',
        recipientPlaceholder: 'அனன்யா',
        wishText:
          'எங்கள் அனைவரின் சார்பாகவும் இனிய பிறந்தநாள் வாழ்த்துக்கள்! என்றும் மகிழ்ச்சியுடன் வாழ்க!',
        eventDatePlaceholder: 'நண்பர்கள் குழு',
        wishersHeading: 'வாழ்த்துநர்கள்'
      },
      te: {
        headline: 'పుట్టినరోజు శుభాకాంక్షలు!',
        subHeadline: 'కుటుంబం మరియు స్నేహితుల తరపున',
        recipientPlaceholder: 'అనన్య',
        wishText:
          'మా అందరి తరపున మీకు జన్మదిన శుభాకాంక్షలు! మీ నవ్వు ఎప్పటికీ ఇలాగే వెలుగుతూ ఉండాలి.',
        eventDatePlaceholder: 'స్నేహితుల బృందం',
        wishersHeading: 'శుభాకాంక్షలు తెలిపేవారు'
      },
      kn: {
        headline: 'ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಕುಟುಂಬ ಮತ್ತು ಸ್ನೇಹಿತರಿಂದ',
        recipientPlaceholder: 'ಅನನ್ಯ',
        wishText:
          'ನಮ್ಮೆಲ್ಲರ ಕಡೆಯಿಂದ ನಿಮಗೆ ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು! ಸದಾ ನಗುತ್ತಾ ಇರಿ!',
        eventDatePlaceholder: 'ಸ್ನೇಹಿತರ ಬಳಗ',
        wishersHeading: 'ಶುಭ ಹಾರೈಸುವವರು'
      },
      bn: {
        headline: 'শুভ জন্মদিন!',
        subHeadline: 'পরিবার ও বন্ধুদের পক্ষ থেকে',
        recipientPlaceholder: 'অনন্যা সেন',
        wishText:
          'আমাদের সবার পক্ষ থেকে রইল জন্মদিনের অনেক শুভেচ্ছা ও ভালোবাসা! ভালো থেকো সবসময়।',
        eventDatePlaceholder: 'বন্ধুমহল ও পরিবার',
        wishersHeading: 'শুভেচ্ছান্তে বন্ধুরা'
      }
    })
  },

  // 4. BIRTHDAY — Kids Confetti Fiesta
  {
    id: 'tpl-birthday-confetti-pop',
    slug: 'birthday-confetti-pop',
    name: 'Kids Confetti Fiesta',
    occasion: 'BIRTHDAY',
    subOccasion: 'Kids / Fun Party',
    defaultTone: 'funny',
    defaultLayout: 'celebration-poster',
    isVip: false,
    motif: 'confetti-sparkles',
    palette: {
      bgGradientStart: '#0D2B52',
      bgGradientMid: '#15527E',
      bgGradientEnd: '#091E3A',
      accentPrimary: '#FFD166',
      accentSecondary: '#06D6A0',
      headlineColor: '#FFD166',
      bodyTextColor: '#F1FAEE',
      footerBgColor: '#06D6A0',
      footerTextColor: '#072227',
      frameStrokeColor: '#FFD166',
      badgeBgColor: '#EF476F',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: { ...DEFAULT_HEADLINE_FONTS, hi: 'Khand', mr: 'Khand' },
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'circle',
    defaultCutoutMode: 'ai-cutout',
    localized: defineAllLanguages({
      en: {
        headline: 'Hip Hip Hurray!',
        subHeadline: 'Birthday Superstar',
        recipientPlaceholder: 'Aarav Sharma',
        wishText:
          'Happy Birthday, little superstar! May your days be packed with laughter, wonder, and magical adventures.',
        eventDatePlaceholder: 'Cake & Games • 6:30 PM',
        wishersHeading: 'Party Hosts'
      },
      hi: {
        headline: 'हैप्पी बर्थडे चैंप!',
        subHeadline: 'धूम-धाम से जश्न',
        recipientPlaceholder: 'आरव शर्मा',
        wishText:
          'उम्र का एक और साल बढ़ा, पर दिल तो आज भी बच्चा है! पार्टी का बिल तैयार रखना, जन्मदिन मुबारक!',
        eventDatePlaceholder: 'केक कटिंग • शाम 6:30 बजे',
        wishersHeading: 'शुभचिंतक'
      },
      mr: {
        headline: 'हॅप्पी बर्थडे सुपरस्टार!',
        subHeadline: 'आनंदाचा उत्सव',
        recipientPlaceholder: 'आरव कुलकर्णी',
        wishText:
          'वय फक्त आकडा आहे मित्रा, पण केक आणि पार्टी मात्र खरी हवी! वाढदिवसाच्या झक्कास शुभेच्छा!',
        eventDatePlaceholder: 'संध्याकाळी ६:३० वाजता',
        wishersHeading: 'शुभेच्छुक'
      },
      gu: {
        headline: 'હેપ્પી બર્થડે સુપરસ્ટાર!',
        subHeadline: 'આનંદ અને ઉમંગનો દિવસ',
        recipientPlaceholder: 'આરવ શાહ',
        wishText: 'કેક કાપવાની ઉંમર ગઈ નથી ને પાર્ટી આપવાનું ભૂલતા નહીં! હેપ્પી બર્થડે!',
        eventDatePlaceholder: 'સાંજે ૬:૩૦ વાગ્યે',
        wishersHeading: 'પાર્ટી પરિવાર'
      },
      ta: {
        headline: 'ஹாப்பி பர்த்டே சாம்பியன்!',
        subHeadline: 'கொண்டாட்ட தினம்',
        recipientPlaceholder: 'ஆரவ்',
        wishText: 'மகிழ்ச்சியும் சிரிப்பும் நிறைந்த இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'மாலை 6:30 மணி',
        wishersHeading: 'வாழ்த்துநர்கள்'
      },
      te: {
        headline: 'హ్యాపీ బర్త్ డే చాంప్!',
        subHeadline: 'సూపర్ స్టార్ వేడుక',
        recipientPlaceholder: 'ఆరవ్',
        wishText: 'నీ జీవితం ఎల్లప్పుడూ సంతోషం, నవ్వులతో నిండి ఉండాలని కోరుకుంటున్నాము!',
        eventDatePlaceholder: 'సాయంత్రం 6:30 గంటలకు',
        wishersHeading: 'పార్టీ హోస్ట్స్'
      },
      kn: {
        headline: 'ಹ್ಯಾಪಿ ಬರ್ತ್‌ಡೇ ಚಾಂಪ್!',
        subHeadline: 'ಸಂಭ್ರಮದ ದಿನ',
        recipientPlaceholder: 'ಆರವ್',
        wishText: 'ನಿಮ್ಮ ಹುಟ್ಟುಹಬ್ಬವು ನಗು ಮತ್ತು ಸಂಭ್ರಮದಿಂದ ತುಂಬಿರಲಿ!',
        eventDatePlaceholder: 'ಸಂಜೆ 6:30ಕ್ಕೆ',
        wishersHeading: 'ಶುಭ ಹಾರೈಸುವವರು'
      },
      bn: {
        headline: 'হ্যাপি বার্থডে চ্যাম্প!',
        subHeadline: 'আনন্দের উৎসব',
        recipientPlaceholder: 'আরভ সেন',
        wishText: 'তোমার প্রতিটি দিন হাসি আর আনন্দে ভরে উঠুক! শুভ জন্মদিন!',
        eventDatePlaceholder: 'সন্ধ্যা ৬:৩০ মিনিটে',
        wishersHeading: 'শুভানুধ্যায়ী'
      }
    })
  },

  // 5. BIRTHDAY — Golden 50th Milestone (VIP)
  {
    id: 'tpl-birthday-golden-50',
    slug: 'birthday-golden-50',
    name: 'Golden 50th Milestone',
    occasion: 'BIRTHDAY',
    subOccasion: 'Milestone 25th / 50th',
    defaultTone: 'poetic',
    defaultLayout: 'royal-arch',
    isVip: true,
    motif: 'royal-mandala',
    palette: {
      bgGradientStart: '#141414',
      bgGradientMid: '#2D2412',
      bgGradientEnd: '#0A0A0A',
      accentPrimary: '#F5C451',
      accentSecondary: '#D49B27',
      headlineColor: '#FFE599',
      bodyTextColor: '#FAF3E0',
      footerBgColor: '#F5C451',
      footerTextColor: '#1A1205',
      frameStrokeColor: '#F5C451',
      badgeBgColor: '#9E6E14',
      badgeTextColor: '#FFF7E0'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'arch',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Golden 50th Birthday',
        subHeadline: 'Half a Century of Grace',
        recipientPlaceholder: 'Shri Mohanlal Patel',
        wishText:
          'Celebrating a golden milestone of grace, kindness, and unforgettable memories. Wishing you endless prosperity!',
        eventDatePlaceholder: '50 Glorious Years • Celebration Dinner',
        wishersHeading: 'Loving Family'
      },
      hi: {
        headline: 'स्वर्ण जयंती जन्मदिन',
        subHeadline: '50 गौरवशाली वर्ष',
        recipientPlaceholder: 'श्री मोहनलाल पटेल',
        wishText:
          'ईश्वर से प्रार्थना है कि आपका हर आने वाला दिन उत्तम स्वास्थ्य, सुख-समृद्धि और यश से परिपूर्ण हो।',
        eventDatePlaceholder: '50वें जन्मदिवस का पावन उत्सव',
        wishersHeading: 'स्नेही परिवार'
      },
      mr: {
        headline: 'सुवर्ण महोत्सवी वाढदिवस',
        subHeadline: '५० वर्षांचा गौरवशाली प्रवास',
        recipientPlaceholder: 'श्री. मोहनलाल पाटील',
        wishText:
          'आई जगदंबेच्या कृपेने आपले जीवन सुख, शांती आणि समृद्धीने बहरून जावो. अभिष्टचिंतन!',
        eventDatePlaceholder: '५० वा वाढदिवस विशेष',
        wishersHeading: 'संपूर्ण परिवार'
      },
      gu: {
        headline: 'સુવર્ણ ૫૦મો જન્મદિવસ',
        subHeadline: '૫૦ ગૌરવશાળી વર્ષ',
        recipientPlaceholder: 'શ્રી મોહનલાલ પટેલ',
        wishText: 'આપનું જીવન સુખ, શાંતિ અને ઉત્તમ આરોગ્યથી ભરેલું રહે એવી હાર્દિક શુભકામના!',
        eventDatePlaceholder: '૫૦મો જન્મદિવસ મહોત્સવ',
        wishersHeading: 'સ્નેહી પરિવાર'
      },
      ta: {
        headline: 'பொன்விழா 50வது பிறந்தநாள்',
        subHeadline: 'பெருமைமிகு 50 ஆண்டுகள்',
        recipientPlaceholder: 'திரு. மோகன்லால்',
        wishText: 'நல்ல ஆரோக்கியமும் நீண்ட ஆயுளும் பெற்று மகிழ்வுடன் வாழ இனிய பொன்விழா பிறந்தநாள் வாழ்த்துக்கள்!',
        eventDatePlaceholder: '50வது பிறந்தநாள் விழா',
        wishersHeading: 'குடும்பத்தினர்'
      },
      te: {
        headline: 'స్వర్ణోత్సవ 50వ జన్మదినం',
        subHeadline: '50 వసంతాల ఆనందం',
        recipientPlaceholder: 'శ్రీ మోహన్ లాల్ గారు',
        wishText: 'మీ 50వ పుట్టినరోజు వేడుక ఆయురారోగ్య ఐశ్వర్యాలతో సాగాలని శుభాకాంక్షలు!',
        eventDatePlaceholder: '50వ జన్మదిన వేడుక',
        wishersHeading: 'కుటుంబ సభ్యులు'
      },
      kn: {
        headline: 'ಸುವರ್ಣ 50ನೇ ಹುಟ್ಟುಹಬ್ಬ',
        subHeadline: '50 ವರ್ಷಗಳ ಸಂಭ್ರಮ',
        recipientPlaceholder: 'ಶ್ರೀ ಮೋಹನ್‌ಲಾಲ್',
        wishText: 'ನಿಮ್ಮ 50ನೇ ಜನ್ಮದಿನವು ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಆರೋಗ್ಯದಿಂದ ಕೂಡಿರಲಿ ಎಂದು ಶುಭ ಹಾರೈಕೆಗಳು!',
        eventDatePlaceholder: '50ನೇ ಹುಟ್ಟುಹಬ್ಬದ ಸಂಭ್ರಮ',
        wishersHeading: 'ಪ್ರೀತಿಯ ಕುಟುಂಬ'
      },
      bn: {
        headline: 'সুবর্ণ জয়ন্তী জন্মদিন',
        subHeadline: 'গৌরবময় ৫০ বছর',
        recipientPlaceholder: 'শ্রী মোহনলাল রায়',
        wishText: '৫০তম জন্মদিনে আপনার সুস্বাস্থ্য, শান্তি ও অনাবিল আনন্দ কামনা করি।',
        eventDatePlaceholder: '৫০তম জন্মোৎসব',
        wishersHeading: 'পরিবারবর্গ'
      }
    })
  },

  // 6. WEDDING — Royal Paithani Vivah (VIP)
  {
    id: 'tpl-wedding-royal-paithani',
    slug: 'wedding-royal-paithani',
    name: 'Royal Paithani Vivah',
    occasion: 'WEDDING',
    subOccasion: 'Save The Date',
    defaultTone: 'traditional',
    defaultLayout: 'royal-arch',
    isVip: true,
    motif: 'royal-mandala',
    palette: {
      bgGradientStart: '#4A081E',
      bgGradientMid: '#7D1032',
      bgGradientEnd: '#2B0411',
      accentPrimary: '#F7C948',
      accentSecondary: '#F29F05',
      headlineColor: '#FCE38A',
      bodyTextColor: '#FFF7EC',
      footerBgColor: '#F7C948',
      footerTextColor: '#3D0719',
      frameStrokeColor: '#F7C948',
      badgeBgColor: '#B81D4D',
      badgeTextColor: '#FCE38A'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'arch',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Save The Date',
        subHeadline: 'Shubh Vivah Ceremony',
        recipientPlaceholder: 'Ananya & Siddharth',
        wishText:
          'Two souls, one sacred journey. Join us with your blessings as we begin our forever together.',
        eventDatePlaceholder: 'Sunday, 14 Dec • 11:32 AM • Pune',
        wishersHeading: 'With Blessings From'
      },
      hi: {
        headline: 'शुभ विवाह निमंत्रण',
        subHeadline: 'सस्नेह आमंत्रण',
        recipientPlaceholder: 'अनन्या संग सिद्धार्थ',
        wishText:
          'दो दिलों का पावन मिलन और सात जन्मों का साथ। हमारे इस शुभ विवाह समारोह में सपरिवार पधारकर वर-वधू को आशीर्वाद दें।',
        eventDatePlaceholder: 'रविवार, 14 दिसंबर • प्रातः 11:32 बजे',
        wishersHeading: 'स्वागतकांक्षी'
      },
      mr: {
        headline: 'मंगल परिणय सोहळा',
        subHeadline: 'सस्नेह निमंत्रण',
        recipientPlaceholder: 'चि. सौ. कां. अनन्या व चि. सिद्धार्थ',
        wishText:
          'सप्तपदीच्या सात पावलांनी जुळली रेशीमगाठ! या मंगल सोहळ्यास सहकुटुंब उपस्थित राहून वधू-वरास शुभ आशीर्वाद द्यावेत.',
        eventDatePlaceholder: 'रविवार, १४ डिसेंबर • सकाळी ११:३२ वा. • पुणे',
        wishersHeading: 'निमंत्रक परिवार'
      },
      gu: {
        headline: 'શુભ લગ્ન કંકોત્રી',
        subHeadline: 'સ્નેહભર્યું આમંત્રણ',
        recipientPlaceholder: 'અનન્યા અને સિદ્ધાર્થ',
        wishText:
          'શુભ લગ્નના પાવન પ્રસંગે આપની સ્નેહભરી ઉપસ્થિતિ અને આશીર્વાદ અમારા માટે અનમોલ છે. પધારશો જી!',
        eventDatePlaceholder: 'રવિવાર, ૧૪ ડિસેમ્બર • સવારે ૧૧:૩૨',
        wishersHeading: 'આમંત્રક પરિવાર'
      },
      ta: {
        headline: 'சுப முகூர்த்த அழைப்பிதழ்',
        subHeadline: 'திருமண நல்வாழ்த்துக்கள்',
        recipientPlaceholder: 'அனன்யா & சித்தார்த்',
        wishText: 'இரு மனங்கள் இணையும் இனிய திருமண விழாவிற்கு அன்புடன் அழைக்கிறோம்.',
        eventDatePlaceholder: 'ஞாயிறு, டிசம்பர் 14 • காலை 11:32',
        wishersHeading: 'வரவேற்பவர்கள்'
      },
      te: {
        headline: 'శుభ వివాహ ఆహ్వానం',
        subHeadline: 'పెళ్లి వేడుక',
        recipientPlaceholder: 'అనన్య & సిద్ధార్థ్',
        wishText: 'నూతన వధూవరులను ఆశీర్వదించడానికి మీరు కుటుంబ సమేతంగా విచ్చేయగలరు.',
        eventDatePlaceholder: 'ఆదివారం, డిసెంబర్ 14 • ఉదయం 11:32',
        wishersHeading: 'ఆహ్వానితులు'
      },
      kn: {
        headline: 'ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ',
        subHeadline: 'ಮದುವೆ ಸಂಭ್ರಮ',
        recipientPlaceholder: 'ಅನನ್ಯ ಮತ್ತು ಸಿದ್ಧಾರ್ಥ್',
        wishText: 'ನೂತನ ವಧು-ವರರಿಗೆ ಆಶೀರ್ವಾದ ನೀಡಲು ತಾವು ಕುಟುಂಬ ಸಮೇತ ಆಗಮಿಸಬೇಕೆಂದು ಕೋರುತ್ತೇವೆ.',
        eventDatePlaceholder: 'ಭಾನುವಾರ, ಡಿಸೆಂಬರ್ 14 • ಬೆಳಗ್ಗೆ 11:32',
        wishersHeading: 'ಆಮಂತ್ರಿಸುವವರು'
      },
      bn: {
        headline: 'শুভ বিবাহ নিমন্ত্রণ',
        subHeadline: 'মঙ্গলময় পরিণয়',
        recipientPlaceholder: 'অনন্যা ও সিদ্ধার্থ',
        wishText: 'নবদম্পতিকে আশীর্বাদ জানাতে আপনার সপরিবার উপস্থিতি একান্ত কাম্য।',
        eventDatePlaceholder: 'রবিবার, ১৪ ডিসেম্বর • সকাল ১১:৩২',
        wishersHeading: 'আমন্ত্রণে পরিবার'
      }
    })
  },

  // 7. WEDDING — Sakharpuda & Engagement
  {
    id: 'tpl-wedding-sakharpuda',
    slug: 'wedding-sakharpuda',
    name: 'Sakharpuda & Engagement',
    occasion: 'WEDDING',
    subOccasion: 'Engagement / Sakharpuda',
    defaultTone: 'warm',
    defaultLayout: 'split-editorial',
    isVip: false,
    motif: 'lotus-arch',
    palette: {
      bgGradientStart: '#5E1138',
      bgGradientMid: '#9B1D54',
      bgGradientEnd: '#3B0822',
      accentPrimary: '#FFD6A5',
      accentSecondary: '#FFADAD',
      headlineColor: '#FFF1E6',
      bodyTextColor: '#FFE5EC',
      footerBgColor: '#FFD6A5',
      footerTextColor: '#4A0B2B',
      frameStrokeColor: '#FFD6A5',
      badgeBgColor: '#C9184A',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'rounded',
    defaultCutoutMode: 'original',
    localized: defineAllLanguages({
      en: {
        headline: 'Engaged Forever',
        subHeadline: 'Ring Ceremony & Sakharpuda',
        recipientPlaceholder: 'Kavya & Rohan',
        wishText:
          'Two hearts promised for eternity! Celebrate our sweet engagement ceremony with blessings and joy.',
        eventDatePlaceholder: 'Friday, 7:00 PM • Royal Banquet'
      },
      hi: {
        headline: 'शुभ सगाई समारोह',
        subHeadline: 'रिंग सेरेमनी आमंत्रण',
        recipientPlaceholder: 'काव्या एवं रोहन',
        wishText:
          'प्यार और विश्वास के इस नए बंधन पर आप सभी के स्नेह और आशीर्वाद की सादर कामना है।',
        eventDatePlaceholder: 'शुक्रवार • सायं 7:00 बजे'
      },
      mr: {
        headline: 'मंगल साखरपुडा सोहळा',
        subHeadline: 'सस्नेह निमंत्रण',
        recipientPlaceholder: 'काव्या व रोहन',
        wishText:
          'प्रेम आणि विश्वासाचा गोड साखरपुडा! दोन कुटुंबांच्या या स्नेहबंधनास आपल्या शुभेच्छांची गोडी लाभो.',
        eventDatePlaceholder: 'शुक्रवार • सायं. ७:०० वाजता'
      },
      gu: {
        headline: 'શુભ સગાઈ સમારોહ',
        subHeadline: 'રિંગ સેરેમની આમંત્રણ',
        recipientPlaceholder: 'કાવ્યા અને રોહન',
        wishText: 'પ્રેમ અને વિશ્વાસના આ સુંદર બંધન પર આપના આશીર્વાદની અપેક્ષા છે.',
        eventDatePlaceholder: 'શુક્રવાર • સાંજે ૭:૦૦ વાગ્યે'
      },
      ta: {
        headline: 'திருமண நிச்சயதார்த்தம்',
        subHeadline: 'நல்வாழ்த்துக்கள்',
        recipientPlaceholder: 'காவ்யா & ரோஹன்',
        wishText: 'அன்பும் நம்பிக்கையும் நிறைந்த இனிய நிச்சயதார்த்த விழாவிற்கு அன்புடன் அழைக்கிறோம்.',
        eventDatePlaceholder: 'வெள்ளிக்கிழமை • மாலை 7:00'
      },
      te: {
        headline: 'నిశ్చితార్థ వేడుక',
        subHeadline: 'శుభ ఆహ్వానం',
        recipientPlaceholder: 'కావ్య & రోహన్',
        wishText: 'మా నిశ్చితార్థ వేడుకకు విచ్చేసి నూతన జంటను ఆశీర్వదించగలరు.',
        eventDatePlaceholder: 'శుక్రవారం • సాయంత్రం 7:00'
      },
      kn: {
        headline: 'ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭ',
        subHeadline: 'ಪ್ರೀತಿಯ ಆಮಂತ್ರಣ',
        recipientPlaceholder: 'ಕಾವ್ಯ ಮತ್ತು ರೋಹನ್',
        wishText: 'ಪ್ರೀತಿ ಮತ್ತು ವಿಶ್ವಾಸದ ಈ ಸುಂದರ ಬಂಧನಕ್ಕೆ ನಿಮ್ಮ ಆಶೀರ್ವಾದವಿರಲಿ.',
        eventDatePlaceholder: 'ಶುಕ್ರವಾರ • ಸಂಜೆ 7:00'
      },
      bn: {
        headline: 'শুভ বাগদান অনুষ্ঠান',
        subHeadline: 'আন্তরিক নিমন্ত্রণ',
        recipientPlaceholder: 'কাব্য ও রোহন',
        wishText: 'ভালোবাসা ও বিশ্বাসের এই নতুন পথচলায় আপনার আশীর্বাদ একান্ত কাম্য।',
        eventDatePlaceholder: 'শুক্রবার • সন্ধ্যা ৭:০০'
      }
    })
  },

  // 8. WEDDING — Haldi Marigold Glow
  {
    id: 'tpl-wedding-haldi-sunshine',
    slug: 'wedding-haldi-sunshine',
    name: 'Haldi Marigold Glow',
    occasion: 'WEDDING',
    subOccasion: 'Haldi',
    defaultTone: 'warm',
    defaultLayout: 'classic-center',
    isVip: false,
    motif: 'haldi-floral',
    palette: {
      bgGradientStart: '#C96F00',
      bgGradientMid: '#F4A100',
      bgGradientEnd: '#9E4B00',
      accentPrimary: '#5D1A00',
      accentSecondary: '#FFF3B0',
      headlineColor: '#3E1100',
      bodyTextColor: '#FFFDF5',
      footerBgColor: '#4B1400',
      footerTextColor: '#FFE58F',
      frameStrokeColor: '#FFF3B0',
      badgeBgColor: '#D62828',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'circle',
    defaultCutoutMode: 'ai-cutout',
    localized: defineAllLanguages({
      en: {
        headline: 'Haldi Ceremony',
        subHeadline: 'Yellow Hues & Happy Vibes',
        recipientPlaceholder: 'Rhea & Kabir',
        wishText:
          'Drenched in golden turmeric, marigold petals, and joyful laughter—let the Haldi celebrations begin!',
        eventDatePlaceholder: 'Saturday, 10:00 AM • Courtyard Lawns'
      },
      hi: {
        headline: 'शुभ हल्दी उत्सव',
        subHeadline: 'खुशियों का सुनहरा रंग',
        recipientPlaceholder: 'रिया और कबीर',
        wishText:
          'हल्दी का सुनहरा रंग और खुशियों की फुहार, आइए मिलकर सजाएं यह शुभ विवाह का त्योहार!',
        eventDatePlaceholder: 'शनिवार • प्रातः 10:00 बजे'
      },
      mr: {
        headline: 'मंगल हळदी समारंभ',
        subHeadline: 'सण मांगल्याचा, सोहळा हळदीचा',
        recipientPlaceholder: 'रिया आणि कबीर',
        wishText:
          'पिवळ्या हळदीचा बहर आणि सनई-चौघड्यांचा मंगल सूर! आमच्या लाडक्यांच्या हळदी सोहळ्यास नक्की या!',
        eventDatePlaceholder: 'शनिवार • सकाळी १०:०० वाजता'
      },
      gu: {
        headline: 'શુભ પીઠી / હળદર પ્રસંગ',
        subHeadline: 'ઉમંગ અને હરખનો અવસર',
        recipientPlaceholder: 'રિયા અને કબીર',
        wishText: 'હળદરનો સુવર્ણ રંગ અને ઢોલના તાલે ઉમંગ—આવો સાથે મળીને માણીએ આ મંગળ પ્રસંગ!',
        eventDatePlaceholder: 'શનિવાર • સવારે ૧૦:૦૦ વાગ્યે'
      },
      ta: {
        headline: 'மஞ்சள் நீராட்டு விழா',
        subHeadline: 'மங்கள நிகழ்வு',
        recipientPlaceholder: 'ரியா & கபீர்',
        wishText: 'மஞ்சளும் பூக்களும் சூழ இனிய திருமண கொண்டாட்டத்தில் இணையுங்கள்!',
        eventDatePlaceholder: 'சனிக்கிழமை • காலை 10:00'
      },
      te: {
        headline: 'పసుపు వేడుక',
        subHeadline: 'మంగళకరమైన శుభవేళ',
        recipientPlaceholder: 'రియా & కబీర్',
        wishText: 'పసుపు, కుంకుమల శోభతో పెళ్లి సంబరాలు ఆనందంగా జరుపుకుందాం రండి!',
        eventDatePlaceholder: 'శనివారం • ఉదయం 10:00'
      },
      kn: {
        headline: 'ಅರಿಶಿನ ಶಾಸ್ತ್ರ',
        subHeadline: 'ಸಂಭ್ರಮದ ಮದುವೆ ಮುನ್ನುಡಿ',
        recipientPlaceholder: 'ರಿಯಾ ಮತ್ತು ಕಬೀರ್',
        wishText: 'ಅರಿಶಿನದ ಶುಭ ಬಣ್ಣ ಮತ್ತು ಸಂಗೀತದ ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗವಹಿಸಿ!',
        eventDatePlaceholder: 'ಶನಿವಾರ • ಬೆಳಗ್ಗೆ 10:00'
      },
      bn: {
        headline: 'শুভ গায়ে হলুদ',
        subHeadline: 'মঙ্গল উৎসব',
        recipientPlaceholder: 'রিয়া ও কবীর',
        wishText: 'হলুদের সোনা রঙে আর সানাইয়ের সুরে মেতে উঠুক বিয়ের উৎসব!',
        eventDatePlaceholder: 'শনিবার • সকাল ১০:০০'
      }
    })
  },

  // 9. WEDDING — Mehendi Emerald Paisley
  {
    id: 'tpl-wedding-mehendi-emerald',
    slug: 'wedding-mehendi-emerald',
    name: 'Mehendi Emerald Paisley',
    occasion: 'WEDDING',
    subOccasion: 'Mehendi',
    defaultTone: 'poetic',
    defaultLayout: 'wishers-strip',
    isVip: false,
    motif: 'mehendi-paisley',
    palette: {
      bgGradientStart: '#0B3B24',
      bgGradientMid: '#15603B',
      bgGradientEnd: '#072617',
      accentPrimary: '#A7F3D0',
      accentSecondary: '#FCD34D',
      headlineColor: '#FDE68A',
      bodyTextColor: '#ECFDF5',
      footerBgColor: '#FCD34D',
      footerTextColor: '#062C1A',
      frameStrokeColor: '#FCD34D',
      badgeBgColor: '#047857',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'circle',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Mehendi Night',
        subHeadline: 'Henna, Beats & Joy',
        recipientPlaceholder: 'Meera & Arjun',
        wishText:
          'Henna stains, folk songs, and dancing under twinkling lights—celebrating love in every shade of green!',
        eventDatePlaceholder: 'Thursday, 4:00 PM • Garden Terrace',
        wishersHeading: 'Bride Squad'
      },
      hi: {
        headline: 'शुभ मेहंदी उत्सव',
        subHeadline: 'रंग दे मेहंदी प्यार की',
        recipientPlaceholder: 'मीरा और अर्जुन',
        wishText:
          'हाथों में रची पिया के नाम की मेहंदी, ढोलक की थाप और अपनों का प्यार—सजा है आज खुशियों का संसार।',
        eventDatePlaceholder: 'गुरुवार • सायं 4:00 बजे',
        wishersHeading: 'सहेली संगत'
      },
      mr: {
        headline: 'मंगल मेहंदी सोहळा',
        subHeadline: 'सख्यांसोबत आनंदोत्सव',
        recipientPlaceholder: 'मीरा व अर्जुन',
        wishText:
          'हिरव्यागार मेहंदीचा रंग आणि सख्यांचा आनंदोत्सव! मंगल परिणयाची सुंदर चाहूल.',
        eventDatePlaceholder: 'गुरुवार • दु. ४:०० वाजता',
        wishersHeading: 'मैत्रिणी परिवार'
      },
      gu: {
        headline: 'શુભ મહેંદી રસમ',
        subHeadline: 'ગીત, સંગીત અને મહેંદીનો રંગ',
        recipientPlaceholder: 'મીરા અને અર્જુન',
        wishText: 'હાથોમાં રચાયેલી મહેંદીનો ઘેરો રંગ અને સખીઓનો ઉમંગ!',
        eventDatePlaceholder: 'ગુરુવાર • સાંજે ૪:૦૦ વાગ્યે',
        wishersHeading: 'બ્રાઇડ સ્ક્વોડ'
      },
      ta: {
        headline: 'மெஹந்தி கொண்டாட்டம்',
        subHeadline: 'மருதாணி விழா',
        recipientPlaceholder: 'மீரா & அர்ஜுன்',
        wishText: 'மருதாணி வண்ணமும் இசையும் நிறைந்த மகிழ்ச்சியான மாலைப் பொழுதில் இணையுங்கள்!',
        eventDatePlaceholder: 'வியாழன் • மாலை 4:00',
        wishersHeading: 'தோழிகள் குழு'
      },
      te: {
        headline: 'మెహందీ వేడుక',
        subHeadline: 'గోరింటాకు సంబరం',
        recipientPlaceholder: 'మీరా & అర్జున్',
        wishText: 'గోరింటాకు పండే వేళ ఆటపాటలతో ఆనందంగా జరుపుకుందాం రండి!',
        eventDatePlaceholder: 'గురువారం • సాయంత్రం 4:00',
        wishersHeading: 'స్నేహితురాళ్ళు'
      },
      kn: {
        headline: 'ಮೆಹಂದಿ ಸಂಭ್ರಮ',
        subHeadline: 'ಹಸಿರು ಬಣ್ಣದ ಹಬ್ಬ',
        recipientPlaceholder: 'ಮೀರಾ ಮತ್ತು ಅರ್ಜುನ್',
        wishText: 'ಮೆಹಂದಿಯ ಸುಂದರ ರಂಗು ಮತ್ತು ಸಂಗೀತದ ಸಂಜೆಯಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ!',
        eventDatePlaceholder: 'ಗುರುವಾರ • ಸಂಜೆ 4:00',
        wishersHeading: 'ಗೆಳತಿಯರ ಬಳಗ'
      },
      bn: {
        headline: 'শুভ মেহেন্দি সন্ধ্যা',
        subHeadline: 'মেহেন্দির রঙ ও আনন্দ',
        recipientPlaceholder: 'মীরা ও অর্জুন',
        wishText: 'হাতে মেহেন্দির রঙ আর সুরের মূর্ছনায় মেতে উঠুক বিয়ের সন্ধ্যা!',
        eventDatePlaceholder: 'বৃহস্পতিবার • বিকেল ৪:০০',
        wishersHeading: 'সখীবৃন্দ'
      }
    })
  },

  // 10. WEDDING — Sangeet & Reception Glam (VIP)
  {
    id: 'tpl-wedding-sangeet-glam',
    slug: 'wedding-sangeet-glam',
    name: 'Sangeet & Reception Glam',
    occasion: 'WEDDING',
    subOccasion: 'Sangeet / Reception',
    defaultTone: 'warm',
    defaultLayout: 'celebration-poster',
    isVip: true,
    motif: 'sangeet-spotlight',
    palette: {
      bgGradientStart: '#14082E',
      bgGradientMid: '#31105E',
      bgGradientEnd: '#0A0418',
      accentPrimary: '#F72585',
      accentSecondary: '#4CC9F0',
      headlineColor: '#FFD166',
      bodyTextColor: '#F8F9FA',
      footerBgColor: '#F72585',
      footerTextColor: '#FFFFFF',
      frameStrokeColor: '#4CC9F0',
      badgeBgColor: '#7209B7',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'rounded',
    defaultCutoutMode: 'ai-cutout',
    localized: defineAllLanguages({
      en: {
        headline: 'Sangeet & Reception',
        subHeadline: 'Dance, Music & Grand Feast',
        recipientPlaceholder: 'Diya & Dev',
        wishText:
          'Put on your dancing shoes and bring your warmest smiles for a glittering evening of music, love, and feast!',
        eventDatePlaceholder: 'Saturday, 7:30 PM • Grand Ballroom',
        wishersHeading: 'Hosts & Performers'
      },
      hi: {
        headline: 'संगीत एवं रिसेप्शन संध्या',
        subHeadline: 'नाच-गाना और शाही दावत',
        recipientPlaceholder: 'दीया एवं देव',
        wishText:
          'संगीत की मधुर धुन और खुशियों भरी शाम—नवदंपति को आशीर्वाद देने सपरिवार सादर पधारें।',
        eventDatePlaceholder: 'शनिवार • रात्रि 7:30 बजे',
        wishersHeading: 'स्वागतकर्ता'
      },
      mr: {
        headline: 'संगीत व स्वागत समारंभ',
        subHeadline: 'सूर, ताल आणि स्नेहभोजन',
        recipientPlaceholder: 'दिया व देव',
        wishText:
          'सूरमयी संगीत संध्या आणि स्नेहभोजनासाठी आपल्या कुटुंबासह आवर्जून उपस्थित राहा.',
        eventDatePlaceholder: 'शनिवार • रात्री ७:३० वाजता',
        wishersHeading: 'निमंत्रक'
      },
      gu: {
        headline: 'સંગીત અને રિસેપ્શન સંધ્યા',
        subHeadline: 'સંગીત અને સ્નેહભોજન',
        recipientPlaceholder: 'દિયા અને દેવ',
        wishText: 'સંગીતના તાલે ઉજવણી અને નવદંપતીને આશીર્વાદ આપવા સપરિવાર પધારશો!',
        eventDatePlaceholder: 'શનિવાર • રાત્રે ૭:૩૦ વાગ્યે',
        wishersHeading: 'સ્વાગતકર્તા'
      },
      ta: {
        headline: 'சங்கீத் & வரவேற்பு விழா',
        subHeadline: 'இசை மற்றும் விருந்து',
        recipientPlaceholder: 'தியா & தேவ்',
        wishText: 'இனிமையான இசையும் விருந்தும் நிறைந்த திருமண வரவேற்பு விழாவிற்கு அன்புடன் அழைக்கிறோம்.',
        eventDatePlaceholder: 'சனிக்கிழமை • இரவு 7:30',
        wishersHeading: 'வரவேற்பவர்கள்'
      },
      te: {
        headline: 'సంగీత్ & రిసెప్షన్ వేడుక',
        subHeadline: 'సంగీతం మరియు విందు',
        recipientPlaceholder: 'దియా & దేవ్',
        wishText: 'సంగీతం, ఆనందం మరియు విందుతో కూడిన శుభ సాయంత్రానికి విచ్చేయగలరు.',
        eventDatePlaceholder: 'శనివారం • రాత్రి 7:30',
        wishersHeading: 'ఆహ్వానితులు'
      },
      kn: {
        headline: 'ಸಂಗೀತ್ ಮತ್ತು ಆರತಕ್ಷತೆ',
        subHeadline: 'ಸಂಗೀತ ಹಾಗೂ ಭೋಜನ ಕೂಟ',
        recipientPlaceholder: 'ದಿಯಾ ಮತ್ತು ದೇವ್',
        wishText: 'ಸಂಗೀತ ಮತ್ತು ಸಂಭ್ರಮದ ಈ ಸುಂದರ ಸಂಜೆಯಲ್ಲಿ ನವಜೋಡಿಗೆ ಆಶೀರ್ವಾದ ನೀಡಲು ಬನ್ನಿ.',
        eventDatePlaceholder: 'ಶನಿವಾರ • ರಾತ್ರಿ 7:30',
        wishersHeading: 'ಸ್ವಾಗತಿಸುವವರು'
      },
      bn: {
        headline: 'সঙ্গীত ও প্রীতিভোজ',
        subHeadline: 'সুর ও আনন্দের সন্ধ্যা',
        recipientPlaceholder: 'দিয়া ও দেব',
        wishText: 'গান, আনন্দ ও প্রীতিভোজের এই সন্ধ্যায় আপনার সপরিবার উপস্থিতি কাম্য।',
        eventDatePlaceholder: 'শনিবার • সন্ধ্যা ৭:৩০',
        wishersHeading: 'আমন্ত্রণে'
      }
    })
  },

  // 11. ANNIVERSARY — Golden Jubilee Elegance
  {
    id: 'tpl-anniversary-silver-gold',
    slug: 'anniversary-silver-gold',
    name: 'Golden Jubilee Elegance',
    occasion: 'ANNIVERSARY',
    subOccasion: '25th Silver / 50th Golden',
    defaultTone: 'poetic',
    defaultLayout: 'classic-center',
    isVip: false,
    motif: 'lotus-arch',
    palette: {
      bgGradientStart: '#14213D',
      bgGradientMid: '#1F3664',
      bgGradientEnd: '#0A1124',
      accentPrimary: '#E5C158',
      accentSecondary: '#D4AF37',
      headlineColor: '#F6E299',
      bodyTextColor: '#EDF2F4',
      footerBgColor: '#E5C158',
      footerTextColor: '#101B33',
      frameStrokeColor: '#E5C158',
      badgeBgColor: '#2A4B8D',
      badgeTextColor: '#F6E299'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'rounded',
    defaultCutoutMode: 'original',
    localized: defineAllLanguages({
      en: {
        headline: 'Happy Anniversary',
        subHeadline: '25 Years of Togetherness',
        recipientPlaceholder: 'Meera & Vivek Joshi',
        wishText:
          'Twenty-five silver years of unwavering love, shared laughter, and timeless togetherness. Happy Anniversary!',
        eventDatePlaceholder: 'Celebrating Forever Together'
      },
      hi: {
        headline: 'विवाह वर्षगांठ की बधाई',
        subHeadline: 'अटूट प्रेम के 25 वर्ष',
        recipientPlaceholder: 'मीरा एवं विवेक जोशी',
        wishText:
          'प्रेम, समर्पण और साथ के गौरवशाली 25 वर्ष पूर्ण होने पर रजत जयंती की कोटि-कोटि शुभकामनाएँ!',
        eventDatePlaceholder: 'सदा सुखी एवं स्वस्थ रहें'
      },
      mr: {
        headline: 'लग्नाच्या वाढदिवसाच्या शुभेच्छा!',
        subHeadline: 'सहजीवनाची रौप्य महोत्सवी वाटचाल',
        recipientPlaceholder: 'सौ. मीरा व श्री. विवेक जोशी',
        wishText:
          'सहजीवनाची मधुर वाटचाल अशीच अखंड बहरत राहो! लग्नाच्या वाढदिवसाच्या मनःपूर्वक शुभेच्छा!',
        eventDatePlaceholder: 'अखंड स्नेह व आनंद'
      },
      gu: {
        headline: 'લગ્નતિથિની હાર્દિક શુભેચ્છા',
        subHeadline: 'સ્નેહભર્યા સહજીવનના ૨૫ વર્ષ',
        recipientPlaceholder: 'મીરા અને વિવેક જોશી',
        wishText: 'સાથ અને વિશ્વાસના સુવર્ણ વર્ષોની હાર્દિક શુભેચ્છા! તમારો પ્રેમ સદા ખીલતો રહે.',
        eventDatePlaceholder: 'સદા ખુશહાલ રહો'
      },
      ta: {
        headline: 'திருமண நாள் வாழ்த்துக்கள்',
        subHeadline: '25 ஆண்டுகள் இனிமை',
        recipientPlaceholder: 'மீரா & விவேக்',
        wishText: 'அன்பும் மகிழ்ச்சியும் நிறைந்த இனிய திருமண நாள் நல்வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'என்றென்றும் மகிழ்ச்சியுடன்'
      },
      te: {
        headline: 'వివాహ వార్షికోత్సవ శుభాకాంక్షలు',
        subHeadline: '25 వసంతాల అనుబంధం',
        recipientPlaceholder: 'మీరా & వివేక్',
        wishText: 'మీ దాంపత్య జీవితం ఇలాగే ఎప్పటికీ ఆనందంగా సాగాలని కోరుకుంటున్నాము!',
        eventDatePlaceholder: 'శుభాభినందనలతో'
      },
      kn: {
        headline: 'ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು',
        subHeadline: '25 ವರ್ಷಗಳ ಸುಂದರ ಪಯಣ',
        recipientPlaceholder: 'ಮೀರಾ ಮತ್ತು ವಿವೇಕ್',
        wishText: 'ನಿಮ್ಮ ದಾಂಪತ್ಯ ಜೀವನ ಸದಾ ಸುಖ ಶಾಂತಿಯಿಂದ ತುಂಬಿರಲಿ!',
        eventDatePlaceholder: 'ಶುಭ ಹಾರೈಕೆಗಳು'
      },
      bn: {
        headline: 'শুভ বিবাহবার্ষিকী',
        subHeadline: '২৫ বছরের মধুর পথচলা',
        recipientPlaceholder: 'মীরা ও বিবেক',
        wishText: 'ভালোবাসা আর বিশ্বাসের এই বন্ধন চিরকাল অটুট থাকুক।',
        eventDatePlaceholder: 'অনেক শুভেচ্ছা'
      }
    })
  },

  // 12. ANNIVERSARY — Forever Memories Collage (VIP)
  {
    id: 'tpl-anniversary-memory-collage',
    slug: 'anniversary-memory-collage',
    name: 'Forever Memories Collage',
    occasion: 'ANNIVERSARY',
    subOccasion: '1st / Family Collage',
    defaultTone: 'warm',
    defaultLayout: 'multi-collage',
    isVip: true,
    motif: 'marigold-toran',
    palette: {
      bgGradientStart: '#431227',
      bgGradientMid: '#6E1E42',
      bgGradientEnd: '#2B0918',
      accentPrimary: '#FFD6A5',
      accentSecondary: '#FF8FAB',
      headlineColor: '#FFE5EC',
      bodyTextColor: '#FFF5F7',
      footerBgColor: '#FFD6A5',
      footerTextColor: '#3B0D21',
      frameStrokeColor: '#FFD6A5',
      badgeBgColor: '#A4133C',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'rounded',
    defaultCutoutMode: 'original',
    localized: defineAllLanguages({
      en: {
        headline: 'Cheers to Love!',
        subHeadline: 'Cherished Family Moments',
        recipientPlaceholder: 'Neha & Pranav Rao',
        wishText:
          'One magical year down, a lifetime of love to go! Wishing you both endless smiles and sweet adventures.',
        eventDatePlaceholder: 'With Love From Kids & Family',
        wishersHeading: 'Family Wishes'
      },
      hi: {
        headline: 'सालगिरह मुबारक!',
        subHeadline: 'यादगार पलों का गुलदस्ता',
        recipientPlaceholder: 'नेहा और प्रणव राव',
        wishText:
          'विश्वास की डोर से बंधा रहे आपका यह प्यारा साथ, हर सालगिरह लाए खुशियों की नई सौगात।',
        eventDatePlaceholder: 'संपूर्ण परिवार की ओर से',
        wishersHeading: 'स्नेहीजन'
      },
      mr: {
        headline: 'मंगल लग्नतिथी शुभेच्छा!',
        subHeadline: 'गोड आठवणींचा कोलाज',
        recipientPlaceholder: 'नेहा आणि प्रणव राव',
        wishText:
          'तुमच्या प्रेमाची आणि विश्वासाची ही गोड वीण अशीच घट्ट राहो! लग्नाच्या वाढदिवसाच्या खूप खूप शुभेच्छा!',
        eventDatePlaceholder: 'परिवाराकडून सस्नेह',
        wishersHeading: 'शुभेच्छुक परिवार'
      },
      gu: {
        headline: 'લગ્નતિથિ મુબારક!',
        subHeadline: 'યાદગાર પળોનો સંગ્રહ',
        recipientPlaceholder: 'નેહા અને પ્રણવ',
        wishText: 'તમારો પ્રેમ અને સાથ સદા અકબંધ રહે તેવી પરિવાર તરફથી શુભેચ્છા!',
        eventDatePlaceholder: 'સમગ્ર પરિવાર તરફથી',
        wishersHeading: 'પરિવારની શુભેચ્છા'
      },
      ta: {
        headline: 'இனிய திருமண நாள் வாழ்த்துக்கள்!',
        subHeadline: 'இனிய நினைவுகள்',
        recipientPlaceholder: 'நேஹா & பிரணவ்',
        wishText: 'அன்பும் சிரிப்பும் நிறைந்த இனிய திருமண நாள் நல்வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'குடும்பத்தின் அன்புடன்',
        wishersHeading: 'குடும்ப வாழ்த்துக்கள்'
      },
      te: {
        headline: 'పెళ్లి రోజు శుభాకాంక్షలు!',
        subHeadline: 'మధుర జ్ఞాపకాలు',
        recipientPlaceholder: 'నేహా & ప్రణవ్',
        wishText: 'మీ బంధం ఎల్లప్పుడూ ఇలాగే సంతోషంతో విరాజిల్లాలని కోరుకుంటున్నాము!',
        eventDatePlaceholder: 'కుటుంబ సభ్యుల తరపున',
        wishersHeading: 'కుటుంబ శుభాకాంక్షలు'
      },
      kn: {
        headline: 'ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಸುಂದರ ನೆನಪುಗಳು',
        recipientPlaceholder: 'ನೇಹಾ ಮತ್ತು ಪ್ರಣವ್',
        wishText: 'ನಿಮ್ಮ ಪ್ರೀತಿ ಮತ್ತು ನಗು ಸದಾ ಹೀಗೆಯೇ ಇರಲಿ ಎಂದು ಶುಭ ಹಾರೈಕೆಗಳು!',
        eventDatePlaceholder: 'ಕುಟುಂಬದ ಪ್ರೀತಿಯಿಂದ',
        wishersHeading: 'ಕುಟುಂಬದ ಶುಭಾಶಯ'
      },
      bn: {
        headline: 'শুভ বিবাহবার্ষিকী!',
        subHeadline: 'মধুর স্মৃতির কোলাজ',
        recipientPlaceholder: 'নেহা ও প্রণব',
        wishText: 'ভালোবাসায় ভরে থাকুক আপনাদের আগামী দিনগুলো। অনেক শুভেচ্ছা!',
        eventDatePlaceholder: 'পরিবারের ভালোবাসা',
        wishersHeading: 'পরিবারের শুভেচ্ছা'
      }
    })
  },

  // 13. MILESTONE — Shubh Griha Pravesh
  {
    id: 'tpl-milestone-griha-pravesh',
    slug: 'milestone-griha-pravesh',
    name: 'Shubh Griha Pravesh',
    occasion: 'MILESTONE',
    subOccasion: 'Housewarming / Vastu Shanti',
    defaultTone: 'traditional',
    defaultLayout: 'royal-arch',
    isVip: false,
    motif: 'marigold-toran',
    palette: {
      bgGradientStart: '#174A3B',
      bgGradientMid: '#216852',
      bgGradientEnd: '#0D2E24',
      accentPrimary: '#FFD166',
      accentSecondary: '#FF9F1C',
      headlineColor: '#FFE8A3',
      bodyTextColor: '#F3FFF9',
      footerBgColor: '#FFD166',
      footerTextColor: '#12362B',
      frameStrokeColor: '#FFD166',
      badgeBgColor: '#FF9F1C',
      badgeTextColor: '#12362B'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'arch',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Warmest Housewarming',
        subHeadline: 'Shubh Griha Pravesh',
        recipientPlaceholder: 'The Deshpande Residence',
        wishText:
          'May your new home be blessed with peace, prosperity, warm laughter, and sacred positivity in every corner.',
        eventDatePlaceholder: 'New Beginnings • Blessings Always'
      },
      hi: {
        headline: 'शुभ गृह प्रवेश',
        subHeadline: 'नूतन वास्तु की बधाई',
        recipientPlaceholder: 'देशपांडे निवास',
        wishText:
          'नूतन गृह प्रवेश के पावन अवसर पर आपके नए आशियाने में सुख, समृद्धि और माँ लक्ष्मी का सदा वास हो।',
        eventDatePlaceholder: 'मंगलमय शुभकामनाएँ'
      },
      mr: {
        headline: 'नूतन वास्तुशांती व गृहप्रवेश',
        subHeadline: 'सस्नेह शुभेच्छा',
        recipientPlaceholder: 'मातोश्री निवास • देशपांडे परिवार',
        wishText:
          'नूतन वास्तू शांती व गृहप्रवेशाच्या मंगल प्रसंगी आपल्या नवीन घरात आनंद, आरोग्य आणि समृद्धी नांदो!',
        eventDatePlaceholder: 'शुभ वास्तू • मंगलमय शुभेच्छा'
      },
      gu: {
        headline: 'શુભ ગૃહ પ્રવેશ',
        subHeadline: 'નવા ઘરની હાર્દિક શુભેચ્છા',
        recipientPlaceholder: 'દેશપાંડે નિવાસ',
        wishText:
          'નવા ઘરમાં શુભ ગૃહ પ્રવેશ નિમિત્તે આપના પરિવારમાં સુખ, શાંતિ અને સમૃદ્ધિ સદા બની રહે!',
        eventDatePlaceholder: 'મંગલ આશીર્વાદ'
      },
      ta: {
        headline: 'புதுமனை புகுவிழா வாழ்த்துக்கள்',
        subHeadline: 'சுப கிரகப்பிரவேசம்',
        recipientPlaceholder: 'புதிய இல்லம்',
        wishText: 'புதிய இல்லத்தில் அன்பும், அமைதியும், ஐஸ்வர்யமும் எப்போதும் நிறைந்திருக்க வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'நல்வாழ்த்துக்கள்'
      },
      te: {
        headline: 'నూతన గృహప్రవేశ శుభాకాంక్షలు',
        subHeadline: 'శుభ ఆరంభం',
        recipientPlaceholder: 'నూతన నివాసం',
        wishText: 'మీ కొత్త ఇంట్లో సుఖశాంతులు మరియు అష్టైశ్వర్యాలు వెల్లివిరియాలని కోరుకుంటున్నాము!',
        eventDatePlaceholder: 'శుభాకాంక్షలు'
      },
      kn: {
        headline: 'ಶುಭ ಗೃಹಪ್ರವೇಶದ ಶುಭಾಶಯಗಳು',
        subHeadline: 'ಹೊಸ ಮನೆಯ ಸಂಭ್ರಮ',
        recipientPlaceholder: 'ಹೊಸ ನಿವಾಸ',
        wishText: 'ನಿಮ್ಮ ಹೊಸ ಮನೆಯಲ್ಲಿ ಸದಾ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿ ನೆಲೆಸಲಿ!',
        eventDatePlaceholder: 'ಶುಭ ಹಾರೈಕೆಗಳು'
      },
      bn: {
        headline: 'শুভ গৃহপ্রবেশ',
        subHeadline: 'নতুন ঘরের শুভেচ্ছা',
        recipientPlaceholder: 'নবনীড়',
        wishText: 'আপনাদের নতুন ঘর সুখ, শান্তি ও সমৃদ্ধিতে ভরে উঠুক।',
        eventDatePlaceholder: 'আন্তরিক শুভেচ্ছা'
      }
    })
  },

  // 14. MILESTONE — Baby Shower / Dohale Jevan
  {
    id: 'tpl-milestone-baby-shower',
    slug: 'milestone-baby-shower',
    name: 'Dohale Jevan / Baby Shower',
    occasion: 'MILESTONE',
    subOccasion: 'Baby Shower / Godh Bharai',
    defaultTone: 'warm',
    defaultLayout: 'wishers-strip',
    isVip: false,
    motif: 'lotus-arch',
    palette: {
      bgGradientStart: '#2A4D69',
      bgGradientMid: '#4B86B4',
      bgGradientEnd: '#1E354A',
      accentPrimary: '#FFE1A8',
      accentSecondary: '#F8AD9D',
      headlineColor: '#FFF3D6',
      bodyTextColor: '#FFFFFF',
      footerBgColor: '#FFE1A8',
      footerTextColor: '#1F3A52',
      frameStrokeColor: '#FFE1A8',
      badgeBgColor: '#E07A5F',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'circle',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Baby Shower Joy',
        subHeadline: 'Welcoming Little Blessings',
        recipientPlaceholder: 'Mom-to-be Pooja',
        wishText:
          'Tiny footsteps, endless giggles, and a heart full of joy await you! Warmest blessings for the little one.',
        eventDatePlaceholder: 'Sunday, 4:00 PM • Family Courtyard',
        wishersHeading: 'Loving Aunties & Family'
      },
      hi: {
        headline: 'शुभ गोद भराई उत्सव',
        subHeadline: 'नन्हे मेहमान का स्वागत',
        recipientPlaceholder: 'पूजा एवं परिवार',
        wishText:
          'नन्हे कदमों की आहट और खुशियों का आँगन! गोद भराई के इस मंगल अवसर पर अनंत शुभकामनाएँ।',
        eventDatePlaceholder: 'रविवार • सायं 4:00 बजे',
        wishersHeading: 'आशीर्वाद सहित'
      },
      mr: {
        headline: 'मंगल डोहाळे जेवण',
        subHeadline: 'चिमुकल्या पावलांची चाहूल',
        recipientPlaceholder: 'सौ. पूजा व कुलकर्णी परिवार',
        wishText:
          'इवलेसे पाऊल आणि आईपणाचा गोड बहर! डोहाळे जेवणाच्या या आनंददायी सोहळ्याला मनःपूर्वक शुभेच्छा!',
        eventDatePlaceholder: 'रविवार • दु. ४:०० वाजता',
        wishersHeading: 'शुभेच्छुक'
      },
      gu: {
        headline: 'શુભ સીમંત / ખોળો ભરવાનો પ્રસંગ',
        subHeadline: 'નાના મહેમાનનું સ્વાગત',
        recipientPlaceholder: 'પૂજા અને પરિવાર',
        wishText: 'આવનાર નવા મહેમાન માટે અપાર ખુશીઓ અને શુભ આશીર્વાદ!',
        eventDatePlaceholder: 'રવિવાર • સાંજે ૪:૦૦ વાગ્યે',
        wishersHeading: 'સ્નેહી પરિવાર'
      },
      ta: {
        headline: 'வளைகாப்பு நல்வாழ்த்துக்கள்',
        subHeadline: 'சீமந்த விழா',
        recipientPlaceholder: 'பூஜா',
        wishText: 'புதிய உயிரின் வருகையைக் கொண்டாடும் இனிய வளைகாப்பு விழா வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'ஞாயிறு • மாலை 4:00',
        wishersHeading: 'குடும்பத்தினர்'
      },
      te: {
        headline: 'సీమంతం శుభాకాంక్షలు',
        subHeadline: 'చిట్టి పాదాల స్వాగతం',
        recipientPlaceholder: 'పూజ',
        wishText: 'పుట్టబోయే చిన్నారికి మరియు తల్లికి ఆయురారోగ్యాలు కలగాలని ఆశీర్వదిస్తున్నాము!',
        eventDatePlaceholder: 'ఆదివారం • సాయంత్రం 4:00',
        wishersHeading: 'కుటుంబ సభ్యులు'
      },
      kn: {
        headline: 'ಸೀಮಂತ ಶುಭಾಶಯಗಳು',
        subHeadline: 'ಪುಟ್ಟ ಅತಿಥಿಯ ಸ್ವಾಗತ',
        recipientPlaceholder: 'ಪೂಜಾ',
        wishText: 'ಪುಟ್ಟ ಕಂದನ ಆಗಮನದ ಈ ಶುಭ ಸಂದರ್ಭದಲ್ಲಿ ಅನಂತ ಶುಭಾಶಯಗಳು!',
        eventDatePlaceholder: 'ಭಾನುವಾರ • ಸಂಜೆ 4:00',
        wishersHeading: 'ಶುಭ ಹಾರೈಸುವವರು'
      },
      bn: {
        headline: 'শুভ সাধভক্ষণ উৎসব',
        subHeadline: 'নতুন অতিথির আগমন',
        recipientPlaceholder: 'পূজা ও পরিবার',
        wishText: 'আসন্ন নতুন অতিথির জন্য রইল অনেক ভালোবাসা ও আশীর্বাদ!',
        eventDatePlaceholder: 'রবিবার • বিকেল ৪:০০',
        wishersHeading: 'পরিবারের আশীর্বাদ'
      }
    })
  },

  // 15. MILESTONE — Shubh Namkaran / Barse
  {
    id: 'tpl-milestone-namkaran',
    slug: 'milestone-namkaran',
    name: 'Shubh Namkaran / Barse',
    occasion: 'MILESTONE',
    subOccasion: 'Naming Ceremony',
    defaultTone: 'traditional',
    defaultLayout: 'classic-center',
    isVip: false,
    motif: 'haldi-floral',
    palette: {
      bgGradientStart: '#542344',
      bgGradientMid: '#8C3B69',
      bgGradientEnd: '#38152D',
      accentPrimary: '#FFD166',
      accentSecondary: '#F4978E',
      headlineColor: '#FFE8B6',
      bodyTextColor: '#FFF5FA',
      footerBgColor: '#FFD166',
      footerTextColor: '#3A152E',
      frameStrokeColor: '#FFD166',
      badgeBgColor: '#B56576',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'circle',
    defaultCutoutMode: 'ai-cutout',
    localized: defineAllLanguages({
      en: {
        headline: 'Naming Ceremony',
        subHeadline: 'Shubh Namkaran Sanskar',
        recipientPlaceholder: 'Baby Aaradhya',
        wishText:
          'Welcoming our little angel with a beautiful name, sacred blessings, and hearts overflowing with love!',
        eventDatePlaceholder: 'Blessings for a Bright Future'
      },
      hi: {
        headline: 'शुभ नामकरण संस्कार',
        subHeadline: 'सस्नेह आमंत्रण',
        recipientPlaceholder: 'नन्ही आराध्या',
        wishText:
          'नन्हे राजकुमार/राजकुमारी के शुभ नामकरण संस्कार पर सपरिवार पधारकर आशीर्वाद प्रदान करें।',
        eventDatePlaceholder: 'शुभ आशीर्वाद समारोह'
      },
      mr: {
        headline: 'शुभ बारसे व नामकरण सोहळा',
        subHeadline: 'सस्नेह निमंत्रण',
        recipientPlaceholder: 'चिमुकली आराध्या',
        wishText:
          'बाळाच्या शुभ बारशाच्या व नामकरण सोहळ्यास आपली स्नेहपूर्ण उपस्थिती व आशीर्वाद लाभो!',
        eventDatePlaceholder: 'स्नेहपूर्ण आमंत्रण'
      },
      gu: {
        headline: 'શુભ નામકરણ સંસ્કાર',
        subHeadline: 'સ્નેહભર્યું આમંત્રણ',
        recipientPlaceholder: 'નાની આરાધ્યા',
        wishText: 'બાળકના શુભ નામકરણ પ્રસંગે પધારી શુભ આશીર્વાદ આપશો જી!',
        eventDatePlaceholder: 'શુભ આશીર્વાદ સમારોહ'
      },
      ta: {
        headline: 'பெயர் சூட்டும் விழா',
        subHeadline: 'அன்பான அழைப்பு',
        recipientPlaceholder: 'குழந்தை ஆராதயா',
        wishText: 'குழந்தையின் இனிய பெயர் சூட்டும் விழாவிற்கு வருகை தந்து ஆசி வழங்குமாறு அழைக்கிறோம்.',
        eventDatePlaceholder: 'சுப நிகழ்வு'
      },
      te: {
        headline: 'నామకరణ మహోత్సవం',
        subHeadline: 'శుభ ఆహ్వానం',
        recipientPlaceholder: 'బేబీ ఆరాధ్య',
        wishText: 'మా చిన్నారి నామకరణ వేడుకకు విచ్చేసి శుభాశీస్సులు అందజేయగలరు.',
        eventDatePlaceholder: 'ఆశీర్వాద వేడుక'
      },
      kn: {
        headline: 'ನಾಮಕರಣ ಶುಭ ಸಮಾರಂಭ',
        subHeadline: 'ಪ್ರೀತಿಯ ಆಮಂತ್ರಣ',
        recipientPlaceholder: 'ಪುಟ್ಟ ಆರಾಧ್ಯ',
        wishText: 'ಮಗುವಿನ ನಾಮಕರಣ ಶುಭ ಸಂದರ್ಭದಲ್ಲಿ ಆಗಮಿಸಿ ಆಶೀರ್ವದಿಸಿ.',
        eventDatePlaceholder: 'ಶುಭ ಆಶೀರ್ವಾದ'
      },
      bn: {
        headline: 'শুভ নামকরণ অনুষ্ঠান',
        subHeadline: 'আন্তরিক নিমন্ত্রণ',
        recipientPlaceholder: 'ছোট্ট আরাধ্যা',
        wishText: 'শিশুর শুভ নামকরণ অনুষ্ঠানে আপনাদের সপরিবার আশীর্বাদ কাম্য।',
        eventDatePlaceholder: 'শুভ আশীর্বাদ'
      }
    })
  },

  // 16. MILESTONE — Grand Opening / Udghatan
  {
    id: 'tpl-milestone-grand-opening',
    slug: 'milestone-grand-opening',
    name: 'Grand Opening / Udghatan',
    occasion: 'MILESTONE',
    subOccasion: 'Shop Opening / Graduation',
    defaultTone: 'poetic',
    defaultLayout: 'split-editorial',
    isVip: false,
    motif: 'ribbon-celebration',
    palette: {
      bgGradientStart: '#0C2D48',
      bgGradientMid: '#145DA0',
      bgGradientEnd: '#071B2E',
      accentPrimary: '#FFC300',
      accentSecondary: '#2EC4B6',
      headlineColor: '#FFD60A',
      bodyTextColor: '#F0F7FF',
      footerBgColor: '#FFC300',
      footerTextColor: '#071B2E',
      frameStrokeColor: '#FFC300',
      badgeBgColor: '#2EC4B6',
      badgeTextColor: '#071B2E'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'rounded',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Grand Opening!',
        subHeadline: 'New Venture & Success',
        recipientPlaceholder: 'Shree Ganesh Enterprises',
        wishText:
          'New horizons, bold dreams, and proud achievements! Wishing unstoppable success on this milestone journey.',
        eventDatePlaceholder: 'Auspicious Inauguration • 10:15 AM'
      },
      hi: {
        headline: 'शुभ उद्घाटन समारोह',
        subHeadline: 'नए व्यवसाय की हार्दिक बधाई',
        recipientPlaceholder: 'श्री गणेश एंटरप्राइजेज',
        wishText:
          'नई शुरुआत और अपार सफलता की मंगल कामनाओं के साथ शुभ उद्घाटन पर हार्दिक बधाई!',
        eventDatePlaceholder: 'प्रातः 10:15 बजे • शुभारंभ'
      },
      mr: {
        headline: 'शुभ उद्घाटन व शुभारंभ',
        subHeadline: 'व्यवसायास मनःपूर्वक शुभेच्छा',
        recipientPlaceholder: 'श्री गणेश एंटरप्रायझेस',
        wishText:
          'नव्या व्यवसायाच्या या मंगल शुभारंभास भरभराट, यश आणि ग्राहकांचा विश्वास लाभो, हीच सदिच्छा!',
        eventDatePlaceholder: 'सकाळी १०:१५ वाजता'
      },
      gu: {
        headline: 'શુભ ઉદ્ઘાટન સમારોહ',
        subHeadline: 'નવા વ્યવસાયની શુભેચ્છા',
        recipientPlaceholder: 'શ્રી ગણેશ એન્ટરપ્રાઇઝ',
        wishText: 'નવી શરૂઆત અને અપાર સફળતાની હાર્દિક શુભેચ્છાઓ!',
        eventDatePlaceholder: 'સવારે ૧૦:૧૫ કલાકે'
      },
      ta: {
        headline: 'திறப்பு விழா வாழ்த்துக்கள்!',
        subHeadline: 'புதிய தொழில் துவக்கம்',
        recipientPlaceholder: 'ஸ்ரீ கணேஷ் எண்டர்பிரைசஸ்',
        wishText: 'புதிய முயற்சி மென்மேலும் வளர்ந்து சிறக்க மனமார்ந்த வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'காலை 10:15 மணி'
      },
      te: {
        headline: 'శుభ ప్రారంభోత్సవం!',
        subHeadline: 'కొత్త వ్యాపార శుభాకాంక్షలు',
        recipientPlaceholder: 'శ్రీ గణేష్ ఎంటర్‌ప్రైజెస్',
        wishText: 'మీ కొత్త వ్యాపారం దినదినాభివృద్ధి చెందాలని హృదయపూర్వక శుభాకాంక్షలు!',
        eventDatePlaceholder: 'ఉదయం 10:15 గంటలకు'
      },
      kn: {
        headline: 'ಶುಭ ಉದ್ಘಾಟನಾ ಸಮಾರಂಭ!',
        subHeadline: 'ಹೊಸ ಉದ್ಯಮಕ್ಕೆ ಶುಭಾಶಯ',
        recipientPlaceholder: 'ಶ್ರೀ ಗಣೇಶ್ ಎಂಟರ್‌ಪ್ರೈಸಸ್',
        wishText: 'ನಿಮ್ಮ ಹೊಸ ವ್ಯವಹಾರದಲ್ಲಿ ಸದಾ ಯಶಸ್ಸು ಮತ್ತು ಅಭಿವೃದ್ಧಿ ಸಿಗಲಿ ಎಂದು ಶುಭ ಹಾರೈಕೆಗಳು!',
        eventDatePlaceholder: 'ಬೆಳಗ್ಗೆ 10:15ಕ್ಕೆ'
      },
      bn: {
        headline: 'শুভ উদ্বোধন অনুষ্ঠান!',
        subHeadline: 'নতুন ব্যবসার শুভেচ্ছা',
        recipientPlaceholder: 'শ্রী গণেশ এন্টারপ্রাইজ',
        wishText: 'নতুন উদ্যোগে অসীম সাফল্য ও সমৃদ্ধি কামনা করি।',
        eventDatePlaceholder: 'সকাল ১০:১৫ মিনিট'
      }
    })
  },

  // 17. FESTIVAL — Mandal & Party Hierarchy Flex
  {
    id: 'tpl-festival-leader-utsav',
    slug: 'festival-leader-utsav',
    name: 'Mandal & Party Festival Flex',
    occasion: 'FESTIVAL',
    subOccasion: 'Senior Leaders → You → Team',
    defaultTone: 'traditional',
    defaultLayout: 'leader-hierarchy',
    isVip: false,
    motif: 'saffron-flex',
    palette: {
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
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'portrait-blend',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Festive Greetings!',
        subHeadline: 'Community & Party Wishes',
        recipientPlaceholder: 'Shri Vikram Kulkarni',
        recipientRolePlaceholder: 'Ward President • Social Mandal',
        wishText:
          'Warmest festive greetings to every citizen and family! May this auspicious occasion bring unity, peace, and prosperity.',
        eventDatePlaceholder: 'Public Wishes Banner',
        topLeadersHeading: 'Senior Leadership',
        wishersHeading: 'Mandal & Karyakartas'
      },
      hi: {
        headline: 'पावन पर्व की शुभकामनाएँ!',
        subHeadline: 'जन-जन को मंगलमय बधाई',
        recipientPlaceholder: 'श्री विक्रम कुलकर्णी',
        recipientRolePlaceholder: 'अध्यक्ष • जनसेवा मंडल',
        wishText:
          'समस्त नगरवासियों एवं परिवारजनों को इस पावन पर्व की हार्दिक शुभकामनाएँ। सुख, शांति और समृद्धि का वास हो!',
        eventDatePlaceholder: 'हार्दिक अभिनंदन',
        topLeadersHeading: 'वरिष्ठ नेतृत्व',
        wishersHeading: 'कार्यकर्ता एवं मित्र मंडल'
      },
      mr: {
        headline: 'मंगलमय सणाच्या शुभेच्छा!',
        subHeadline: 'सर्व नागरिकांना सस्नेह शुभेच्छा',
        recipientPlaceholder: 'श्री. विक्रम कुलकर्णी',
        recipientRolePlaceholder: 'प्रभाग अध्यक्ष • मित्र मंडळ',
        wishText:
          'आपल्या सर्वांच्या जीवनात हा मंगलमय सण आनंद, आरोग्य आणि भरभराट घेऊन येवो, हीच सदिच्छा!',
        eventDatePlaceholder: 'सार्वजनिक शुभेच्छा फलक',
        topLeadersHeading: 'प्रमुख मार्गदर्शक',
        wishersHeading: 'सर्व सहकारी व कार्यकर्ते'
      },
      gu: {
        headline: 'પાવન પર્વની હાર્દિક શુભેચ્છા!',
        subHeadline: 'સર્વે નગરજનોને શુભેચ્છા',
        recipientPlaceholder: 'શ્રી વિક્રમભાઈ પટેલ',
        recipientRolePlaceholder: 'પ્રમુખ • જનસેવા મંડળ',
        wishText: 'આ પાવન પર્વ આપ સૌના જીવનમાં સુખ, શાંતિ અને સમૃદ્ધિ લાવે તેવી શુભકામના!',
        eventDatePlaceholder: 'જાહેર શુભેચ્છા બેનર',
        topLeadersHeading: 'વરિષ્ઠ નેતૃત્વ',
        wishersHeading: 'કાર્યકર્તા મંડળ'
      },
      ta: {
        headline: 'இனிய பண்டிகை நல்வாழ்த்துக்கள்!',
        subHeadline: 'பொதுமக்கள் நல வாழ்த்து',
        recipientPlaceholder: 'திரு. விக்ரம் சுந்தரம்',
        recipientRolePlaceholder: 'வட்டத் தலைவர் • நற்பணி மன்றம்',
        wishText: 'அனைத்து மக்களுக்கும் அமைதி, ஒற்றுமை மற்றும் வளம் தரும் இனிய பண்டிகை நல்வாழ்த்துக்கள்!',
        eventDatePlaceholder: 'பொது வாழ்த்து பேனர்',
        topLeadersHeading: 'மூத்த தலைவர்கள்',
        wishersHeading: 'மன்ற உறுப்பினர்கள்'
      },
      te: {
        headline: 'పండుగ శుభాకాంక్షలు!',
        subHeadline: 'ప్రజలందరికీ శుభాభివందనాలు',
        recipientPlaceholder: 'శ్రీ విక్రమ్ రావు',
        recipientRolePlaceholder: 'అధ్యక్షులు • సేవా మండలి',
        wishText: 'ప్రతి కుటుంబంలో ఆనందం, ఆరోగ్యం మరియు శాంతి వెల్లివిరియాలని పండుగ శుభాకాంక్షలు!',
        eventDatePlaceholder: 'ప్రజా శుభాకాంక్షలు',
        topLeadersHeading: 'సీనియర్ నాయకులు',
        wishersHeading: 'కార్యకర్తలు & సభ్యులు'
      },
      kn: {
        headline: 'ಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಸಾರ್ವಜನಿಕ ಶುಭಾಶಯಗಳು',
        recipientPlaceholder: 'ಶ್ರೀ ವಿಕ್ರಮ್ ರಾವ್',
        recipientRolePlaceholder: 'ಅಧ್ಯಕ್ಷರು • ಸೇವಾ ಮಂಡಳಿ',
        wishText: 'ಎಲ್ಲಾ ನಾಗರಿಕರಿಗೆ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿ ತರುವ ಶುಭ ಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು!',
        eventDatePlaceholder: 'ಸಾರ್ವಜನಿಕ ಶುಭಾಶಯ',
        topLeadersHeading: 'ಹಿರಿಯ ನಾಯಕರು',
        wishersHeading: 'ಕಾರ್ಯಕರ್ತರು ಮತ್ತು ಸದಸ್ಯರು'
      },
      bn: {
        headline: 'পবিত্র উৎসবের শুভেচ্ছা!',
        subHeadline: 'সকল নাগরিককে জানাই অভিনন্দন',
        recipientPlaceholder: 'শ্রী বিক্রম চট্টোপাধ্যায়',
        recipientRolePlaceholder: 'সভাপতি • জনসেবা সংঘ',
        wishText: 'সকলের জীবনে আনন্দ, শান্তি ও সম্প্রীতির আলো ছড়িয়ে পড়ুক—শুভ উৎসব!',
        eventDatePlaceholder: 'সর্বজনীন শুভেচ্ছা',
        topLeadersHeading: 'শীর্ষ নেতৃত্ব',
        wishersHeading: 'সদস্য ও কর্মীবৃন্দ'
      }
    })
  },

  // 18. FESTIVAL — Diwali Deepmala Glow (VIP)
  {
    id: 'tpl-festival-diwali-diyas',
    slug: 'festival-diwali-diyas',
    name: 'Diwali Deepmala Glow',
    occasion: 'FESTIVAL',
    subOccasion: 'Diwali / Deepavali',
    defaultTone: 'traditional',
    defaultLayout: 'classic-center',
    isVip: true,
    motif: 'diwali-diyas',
    palette: {
      bgGradientStart: '#230939',
      bgGradientMid: '#4A1259',
      bgGradientEnd: '#190529',
      accentPrimary: '#FFC300',
      accentSecondary: '#FF5733',
      headlineColor: '#FFD65A',
      bodyTextColor: '#FFF4E6',
      footerBgColor: '#FFC300',
      footerTextColor: '#240738',
      frameStrokeColor: '#FF9E00',
      badgeBgColor: '#FF5733',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'portrait-blend',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Happy Diwali!',
        subHeadline: 'Festival of Lights & Prosperity',
        recipientPlaceholder: 'Shubh Deepavali',
        wishText:
          'May the golden glow of diyas illuminate your home with peace, abundance, and everlasting happiness. Happy Diwali!',
        eventDatePlaceholder: 'Wishing You Light, Health & Joy'
      },
      hi: {
        headline: 'शुभ दीपावली!',
        subHeadline: 'प्रकाश और समृद्धि का महापर्व',
        recipientPlaceholder: 'मंगलमय दीपोत्सव',
        wishText:
          'दीपों का यह पावन पर्व आपके जीवन में सुख, शांति, उत्तम स्वास्थ्य और अपार समृद्धि का प्रकाश फैलाए। शुभ दीपावली!',
        eventDatePlaceholder: 'स्नेह भरा अभिनंदन'
      },
      mr: {
        headline: 'दीपावलीच्या हार्दिक शुभेच्छा!',
        subHeadline: 'तेजोमय मंगलमय सण',
        recipientPlaceholder: 'शुभ दीपावली',
        wishText:
          'पणत्यांच्या तेजोमय प्रकाशाने आपले आयुष्य उजळून निघो! दीपावलीच्या मंगलमय शुभेच्छा!',
        eventDatePlaceholder: 'सस्नेह दीपोत्सव शुभेच्छा'
      },
      gu: {
        headline: 'શુભ દીપાવલી અને સાલ મુબારક!',
        subHeadline: 'પ્રકાશનું પાવન પર્વ',
        recipientPlaceholder: 'શુભ દીપાવલી',
        wishText:
          'દીપાવલીના પાવન પર્વે આપનું જીવન પ્રકાશમય બને અને નૂતન વર્ષ સુખ-સમૃદ્ધિ લાવે એવી શુભકામના!',
        eventDatePlaceholder: 'મંગલમય નવવર્ષ'
      },
      ta: {
        headline: 'இனிய தீபாவளி நல்வாழ்த்துக்கள்!',
        subHeadline: 'ஒளியும் மகிழ்ச்சியும்',
        recipientPlaceholder: 'தீபாவளி திருநாள்',
        wishText: 'அகல் விளக்கின் ஒளி போல உங்கள் வாழ்வில் மகிழ்ச்சியும் வளமும் பெருகட்டும்!',
        eventDatePlaceholder: 'அன்புடன் வாழ்த்துக்கள்'
      },
      te: {
        headline: 'దీపావళి శుభాకాంక్షలు!',
        subHeadline: 'వెలుగుల పండుగ',
        recipientPlaceholder: 'శుభ దీపావళి',
        wishText: 'దీపావళి వెలుగులు మీ జీవితంలో ఆనందం, ఐశ్వర్యాన్ని నింపాలని కోరుకుంటున్నాము!',
        eventDatePlaceholder: 'శుభాభినందనలతో'
      },
      kn: {
        headline: 'ದೀಪಾವಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಬೆಳಕಿನ ಹಬ್ಬ',
        recipientPlaceholder: 'ಶುಭ ದೀಪಾವಳಿ',
        wishText: 'ಬೆಳಕಿನ ಹಬ್ಬ ದೀಪಾವಳಿ ನಿಮ್ಮ ಬಾಳಲ್ಲಿ ಸಂತೋಷ ಮತ್ತು ಸಮೃದ್ಧಿಯನ್ನು ತರಲಿ!',
        eventDatePlaceholder: 'ಪ್ರೀತಿಯ ಶುಭಾಶಯಗಳು'
      },
      bn: {
        headline: 'শুভ দীপাবলি!',
        subHeadline: 'আলোর উৎসব',
        recipientPlaceholder: 'শুভ কালীপুজো ও দীপাবলি',
        wishText: 'প্রদীপের আলোয় দূর হোক সকল অন্ধকার, জীবন ভরে উঠুক অনাবিল আনন্দে।',
        eventDatePlaceholder: 'আন্তরিক শুভেচ্ছা'
      }
    })
  },

  // 19. FESTIVAL — Ganesh Chaturthi
  {
    id: 'tpl-festival-ganesh-chaturthi',
    slug: 'festival-ganesh-chaturthi',
    name: 'Ganpati Bappa Morya',
    occasion: 'FESTIVAL',
    subOccasion: 'Ganesh Chaturthi',
    defaultTone: 'traditional',
    defaultLayout: 'royal-arch',
    isVip: false,
    motif: 'ganesh-aura',
    palette: {
      bgGradientStart: '#7C1D05',
      bgGradientMid: '#B8320A',
      bgGradientEnd: '#4A0E02',
      accentPrimary: '#FFD166',
      accentSecondary: '#FF9F1C',
      headlineColor: '#FFE8A3',
      bodyTextColor: '#FFF7EB',
      footerBgColor: '#FFD166',
      footerTextColor: '#4A0E02',
      frameStrokeColor: '#FFD166',
      badgeBgColor: '#D62828',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'arch',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Ganpati Bappa Morya!',
        subHeadline: 'Ganesh Chaturthi Blessings',
        recipientPlaceholder: 'Mangal Murti Morya',
        wishText:
          'May Lord Ganesha remove every obstacle and shower wisdom, good fortune, and joy upon your family.',
        eventDatePlaceholder: 'Shri Ganeshotsav Special'
      },
      hi: {
        headline: 'गणपति बप्पा मोरया!',
        subHeadline: 'शुभ गणेश चतुर्थी',
        recipientPlaceholder: 'विघ्नहर्ता श्री गणेश',
        wishText:
          'वक्रतुंड महाकाय सूर्यकोटि समप्रभ। गणपति बप्पा आपके घर सुख-समृद्धि और मंगल का वास करें!',
        eventDatePlaceholder: 'मंगलमूर्ति मोरया'
      },
      mr: {
        headline: 'गणपती बाप्पा मोरया!',
        subHeadline: 'मंगलमूर्ती गणेशोत्सव',
        recipientPlaceholder: 'मंगलमूर्ती मोरया',
        wishText:
          'गणपती बाप्पा मोरया! विघ्नहर्ता श्री गजाननाच्या कृपेने आपल्या सर्व मनोकामना पूर्ण होवोत हीच प्रार्थना.',
        eventDatePlaceholder: 'सस्नेह गणेशोत्सव शुभेच्छा'
      },
      gu: {
        headline: 'ગણપતિ બાપ્પા મોરયા!',
        subHeadline: 'શુભ ગણેશ ચતુર્થી',
        recipientPlaceholder: 'વિઘ્નહર્તા શ્રી ગણેશ',
        wishText: 'શ્રી ગણેશજીની કૃપાથી આપના પરિવારમાં સુખ, શાંતિ અને સમૃદ્ધિ સદા બની રહે!',
        eventDatePlaceholder: 'ગણેશોત્સવ શુભેચ્છા'
      },
      ta: {
        headline: 'விநாயகர் சதுர்த்தி நல்வாழ்த்துக்கள்!',
        subHeadline: 'அருள்மிகு விநாயகர் திருநாள்',
        recipientPlaceholder: 'ஓம் கணேசாய நம',
        wishText: 'முழுமுதற்கடவுள் விநாயகர் அருளால் உங்கள் வாழ்வில் எல்லா வளமும் நலமும் பெருகட்டும்!',
        eventDatePlaceholder: 'பக்தி நல்வாழ்த்துக்கள்'
      },
      te: {
        headline: 'వినాయక చవితి శుభాకాంక్షలు!',
        subHeadline: 'శ్రీ గణేశ నవరాత్రులు',
        recipientPlaceholder: 'జై గణేశా',
        wishText: 'ఆ విఘ్నేశ్వరుని ఆశీస్సులతో మీకు సకల విజయాలు మరియు శుభాలు కలగాలని కోరుకుంటున్నాము!',
        eventDatePlaceholder: 'గణేశోత్సవ శుభాకాంక్షలు'
      },
      kn: {
        headline: 'ಗಣೇಶ ಚತುರ್ಥಿಯ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಶ್ರೀ ಗಣಪತಿ ಹಬ್ಬ',
        recipientPlaceholder: 'ಗಣಪತಿ ಬಪ್ಪ ಮೋರಯಾ',
        wishText: 'ವಿಘ್ನನಿವಾರಕ ಶ್ರೀ ಗಣೇಶನು ನಿಮ್ಮೆಲ್ಲರ ಬಾಳಲ್ಲಿ ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿಯನ್ನು ನೀಡಲಿ!',
        eventDatePlaceholder: 'ಗಣೇಶೋತ್ಸವ ಶುಭಾಶಯ'
      },
      bn: {
        headline: 'শুভ গণেশ চতুর্থী!',
        subHeadline: 'সিদ্ধিদাতা গণেশের আশীর্বাদ',
        recipientPlaceholder: 'গণপতি বাপ্পা মোরয়া',
        wishText: 'সিদ্ধিদাতা গণেশের কৃপায় আপনার জীবনের সকল বাধা দূর হোক ও মঙ্গলময় হোক প্রতিটি দিন।',
        eventDatePlaceholder: 'ভক্তিপূর্ণ শুভেচ্ছা'
      }
    })
  },

  // 20. FESTIVAL — Gudi Padwa & Ugadi
  {
    id: 'tpl-festival-gudi-padwa',
    slug: 'festival-gudi-padwa',
    name: 'Gudi Padwa & Ugadi',
    occasion: 'FESTIVAL',
    subOccasion: 'Gudi Padwa / New Year',
    defaultTone: 'warm',
    defaultLayout: 'wishers-strip',
    isVip: false,
    motif: 'marigold-toran',
    palette: {
      bgGradientStart: '#8B2635',
      bgGradientMid: '#C44536',
      bgGradientEnd: '#5C1620',
      accentPrimary: '#F7D060',
      accentSecondary: '#A7C957',
      headlineColor: '#FFF3B0',
      bodyTextColor: '#FFFFFF',
      footerBgColor: '#F7D060',
      footerTextColor: '#4A101A',
      frameStrokeColor: '#F7D060',
      badgeBgColor: '#386641',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'circle',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Happy Gudi Padwa!',
        subHeadline: 'Auspicious Hindu New Year',
        recipientPlaceholder: 'Prosperous New Year',
        wishText:
          'May the sacred Gudi bring soaring success, radiant health, and sweetness into your life this New Year!',
        eventDatePlaceholder: 'Chaitra Shukla Pratipada',
        wishersHeading: 'Family Greetings'
      },
      hi: {
        headline: 'गुड़ी पड़वा की बधाई!',
        subHeadline: 'भारतीय नववर्ष मंगलमय हो',
        recipientPlaceholder: 'शुभ नववर्ष',
        wishText:
          'नववर्ष की पावन गुड़ी आपके जीवन में सुख, समृद्धि, शांति और नई ऊर्जा लेकर आए।',
        eventDatePlaceholder: 'चैत्र नववर्ष शुभेच्छा',
        wishersHeading: 'सपरिवार'
      },
      mr: {
        headline: 'गुढीपाडव्याच्या हार्दिक शुभेच्छा!',
        subHeadline: 'मराठी नूतन वर्षारंभ',
        recipientPlaceholder: 'नूतन वर्ष अभिनंदन',
        wishText:
          'नववर्षाची उंच गुढी सुख, समृद्धी आणि उत्तम आरोग्याचा संदेश घेऊन येवो! गुढीपाडव्याच्या हार्दिक शुभेच्छा!',
        eventDatePlaceholder: 'चैत्र शुद्ध प्रतिपदा',
        wishersHeading: 'शुभेच्छुक परिवार'
      },
      gu: {
        headline: 'ગુડી પડવાની શુભેચ્છા!',
        subHeadline: 'ચૈત્રી નવવર્ષ અભિનંદન',
        recipientPlaceholder: 'શુભ નવવર્ષ',
        wishText: 'નવું વર્ષ આપ સૌના જીવનમાં સુખ, સમૃદ્ધિ અને આરોગ્ય લાવે તેવી શુભકામના!',
        eventDatePlaceholder: 'ચૈત્ર શુક્લ પ્રતિપદા',
        wishersHeading: 'પરિવારની શુભેચ્છા'
      },
      ta: {
        headline: 'இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!',
        subHeadline: 'புதிய ஆண்டு பிறப்பு',
        recipientPlaceholder: 'இனிய புத்தாண்டு',
        wishText: 'இந்தப் புத்தாண்டு உங்கள் வாழ்வில் மகிழ்ச்சி, ஆரோக்கியம் மற்றும் வெற்றியைத் தரட்டும்!',
        eventDatePlaceholder: 'நல்வாழ்த்துக்கள்',
        wishersHeading: 'குடும்ப வாழ்த்துக்கள்'
      },
      te: {
        headline: 'ఉగాది శుభాకాంక్షలు!',
        subHeadline: 'నూతన సంవత్సర శుభాకాంక్షలు',
        recipientPlaceholder: 'శుభ ఉగాది',
        wishText: 'షడ్రుచుల సమ్మేళనంతో ఈ ఉగాది మీ జీవితంలో కొత్త వెలుగులు నింపాలని కోరుకుంటున్నాము!',
        eventDatePlaceholder: 'చైత్ర శుద్ధ పాడ్యమి',
        wishersHeading: 'కుటుంబ శుభాకాంక్షలు'
      },
      kn: {
        headline: 'ಯುಗಾದಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಹೊಸ ವರ್ಷದ ಸಂಭ್ರಮ',
        recipientPlaceholder: 'ಶುಭ ಯುಗಾದಿ',
        wishText: 'ಬೇವು ಬೆಲ್ಲದ ಸವಿಯೊಂದಿಗೆ ಈ ಯುಗಾದಿ ನಿಮ್ಮ ಬಾಳಲ್ಲಿ ಸುಖ-ಶಾಂತಿಯನ್ನು ತರಲಿ!',
        eventDatePlaceholder: 'ಚೈತ್ರ ಶುದ್ಧ ಪಾಡ್ಯಮಿ',
        wishersHeading: 'ಕುಟುಂಬದ ಶುಭಾಶಯ'
      },
      bn: {
        headline: 'শুভ নববর্ষ ও গুড়ি পাড়ওয়া!',
        subHeadline: 'নতুন বছরের শুভেচ্ছা',
        recipientPlaceholder: 'শুভ নববর্ষ',
        wishText: 'নতুন বছরের প্রতিটি দিন আনন্দে, সুস্বাস্থ্যে ও সমৃদ্ধিতে ভরে উঠুক!',
        eventDatePlaceholder: 'আন্তরিক শুভেচ্ছা',
        wishersHeading: 'পরিবারের শুভেচ্ছা'
      }
    })
  },

  // 21. FESTIVAL — Holi Rangotsav
  {
    id: 'tpl-festival-holi-rangotsav',
    slug: 'festival-holi-rangotsav',
    name: 'Holi Rangotsav Splash',
    occasion: 'FESTIVAL',
    subOccasion: 'Holi / Rangpanchami',
    defaultTone: 'warm',
    defaultLayout: 'multi-collage',
    isVip: false,
    motif: 'holi-splashes',
    palette: {
      bgGradientStart: '#240046',
      bgGradientMid: '#7209B7',
      bgGradientEnd: '#3A0CA3',
      accentPrimary: '#FFBE0B',
      accentSecondary: '#00F5D4',
      headlineColor: '#FFBE0B',
      bodyTextColor: '#FFFFFF',
      footerBgColor: '#00F5D4',
      footerTextColor: '#190033',
      frameStrokeColor: '#FF006E',
      badgeBgColor: '#FF006E',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'circle',
    defaultCutoutMode: 'ai-cutout',
    localized: defineAllLanguages({
      en: {
        headline: 'Happy Holi!',
        subHeadline: 'Festival of Vibrant Colors',
        recipientPlaceholder: 'Rangotsav Celebration',
        wishText:
          'Splash your life with vibrant colors of love, laughter, and sweet gujiyas! Wishing you a joyful Holi!',
        eventDatePlaceholder: 'Colors of Love & Unity',
        wishersHeading: 'Holi Gang'
      },
      hi: {
        headline: 'रंगभरी होली की शुभकामनाएँ!',
        subHeadline: 'रंगोत्सव का पावन पर्व',
        recipientPlaceholder: 'शुभ होली',
        wishText:
          'रंगों की बौछार और खुशियों की फुहार—आपके जीवन में सदा बहार रहे। होली की हार्दिक शुभकामनाएँ!',
        eventDatePlaceholder: 'गुलाल और मिठास भरा त्योहार',
        wishersHeading: 'होली टोली'
      },
      mr: {
        headline: 'रंगपंचमी व होळीच्या शुभेच्छा!',
        subHeadline: 'रंगांचा बहारदार उत्सव',
        recipientPlaceholder: 'शुभ रंगोत्सव',
        wishText:
          'रंगांची उधळण आणि पुरणपोळीचा गोडवा! होळी व धुलीवंदनाच्या रंगीत शुभेच्छा!',
        eventDatePlaceholder: 'सस्नेह रंगोत्सव',
        wishersHeading: 'मित्रमंडळी'
      },
      gu: {
        headline: 'ધુળેટી અને હોળીની શુભેચ્છા!',
        subHeadline: 'રંગોનો પાવન ઉત્સવ',
        recipientPlaceholder: 'શુભ રંગોત્સવ',
        wishText: 'રંગોની છોળો અને અપાર ખુશીઓથી તમારું જીવન રંગીન બની રહે!',
        eventDatePlaceholder: 'રંગોત્સવ શુભેચ્છા',
        wishersHeading: 'મિત્રમંડળ'
      },
      ta: {
        headline: 'இனிய ஹோலி நல்வாழ்த்துக்கள்!',
        subHeadline: 'வண்ணங்களின் திருவிழா',
        recipientPlaceholder: 'ஹோலி கொண்டாட்டம்',
        wishText: 'வண்ணமயமான ஹோலி திருநாள் உங்கள் வாழ்வில் அன்பையும் மகிழ்ச்சியையும் கொண்டு வரட்டும்!',
        eventDatePlaceholder: 'நண்பர்கள் குழு',
        wishersHeading: 'வாழ்த்துநர்கள்'
      },
      te: {
        headline: 'హ్యాపీ హోలీ శుభాకాంక్షలు!',
        subHeadline: 'రంగుల పండుగ',
        recipientPlaceholder: 'హోలీ సంబరాలు',
        wishText: 'రంగుల హోలీ మీ జీవితంలో ఆనందం, ప్రేమ మరియు సంతోషాన్ని నింపాలని కోరుకుంటున్నాము!',
        eventDatePlaceholder: 'స్నేహితుల బృందం',
        wishersHeading: 'హోలీ బృందం'
      },
      kn: {
        headline: 'ಹೋಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು!',
        subHeadline: 'ಬಣ್ಣಗಳ ಸಂಭ್ರಮ',
        recipientPlaceholder: 'ಶುಭ ಹೋಳಿ',
        wishText: 'ಬಣ್ಣಗಳ ಹಬ್ಬ ಹೋಳಿ ನಿಮ್ಮ ಬಾಳಿನಲ್ಲಿ ಪ್ರೀತಿ ಮತ್ತು ನಗುವನ್ನು ತರಲಿ!',
        eventDatePlaceholder: 'ಸ್ನೇಹಿತರ ಬಳಗ',
        wishersHeading: 'ಹೋಳಿ ಬಳಗ'
      },
      bn: {
        headline: 'শুভ দোলযাত্রা ও হোলি!',
        subHeadline: 'রঙের উৎসব',
        recipientPlaceholder: 'শুভ বসন্ত উৎসব',
        wishText: 'রঙের ছোঁয়ায় আর আনন্দের সুরে রঙিন হয়ে উঠুক আপনার প্রতিটি দিন!',
        eventDatePlaceholder: 'বন্ধুমহল',
        wishersHeading: 'শুভেচ্ছান্তে'
      }
    })
  },

  // 22. FESTIVAL — Eid Mubarak Crescent (VIP)
  {
    id: 'tpl-festival-eid-crescent',
    slug: 'festival-eid-crescent',
    name: 'Eid Mubarak Crescent',
    occasion: 'FESTIVAL',
    subOccasion: 'Eid-ul-Fitr / Eid',
    defaultTone: 'poetic',
    defaultLayout: 'royal-arch',
    isVip: true,
    motif: 'crescent-lantern',
    palette: {
      bgGradientStart: '#06283D',
      bgGradientMid: '#0F4C5C',
      bgGradientEnd: '#041C2B',
      accentPrimary: '#F6C90E',
      accentSecondary: '#A8DADC',
      headlineColor: '#FFE66D',
      bodyTextColor: '#F1FAEE',
      footerBgColor: '#F6C90E',
      footerTextColor: '#052132',
      frameStrokeColor: '#F6C90E',
      badgeBgColor: '#136F63',
      badgeTextColor: '#FFE66D'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'arch',
    defaultCutoutMode: 'feathered',
    localized: defineAllLanguages({
      en: {
        headline: 'Eid Mubarak!',
        subHeadline: 'Peace, Grace & Blessings',
        recipientPlaceholder: 'Warmest Eid Greetings',
        wishText:
          'May the crescent moon bless your home with harmony, gratitude, and endless joy. Eid Mubarak!',
        eventDatePlaceholder: 'Love, Light & Brotherhood'
      },
      hi: {
        headline: 'ईद मुबारक!',
        subHeadline: 'अमन, मोहब्बत और बरकत',
        recipientPlaceholder: 'ईद की दिली मुबारकबाद',
        wishText:
          'चाँद की रोशनी और मोहब्बत की मिठास के साथ आपको और आपके पूरे परिवार को ईद मुबारक!',
        eventDatePlaceholder: 'दिली मुबारकबाद'
      },
      mr: {
        headline: 'ईद मुबारक!',
        subHeadline: 'प्रेम, शांतता आणि आनंद',
        recipientPlaceholder: 'सस्नेह ईद शुभेच्छा',
        wishText:
          'ईदच्या या पावन दिवशी आपल्या घरात सुख, शांती आणि समृद्धी नांदो, हीच सदिच्छा!',
        eventDatePlaceholder: 'ईद-उल-फित्र शुभेच्छा'
      },
      gu: {
        headline: 'ઈદ મુબારક!',
        subHeadline: 'શાંતિ, પ્રેમ અને બરકત',
        recipientPlaceholder: 'હાર્દિક ઈદ મુબારક',
        wishText: 'ચાંદની રોશની અને ભાઈચારાની મીઠાશ સાથે આપ સૌને ઈદ મુબારક!',
        eventDatePlaceholder: 'પ્રેમ અને શાંતિની શુભેચ્છા'
      },
      ta: {
        headline: 'இனிய ரம்ஜான் நல்வாழ்த்துக்கள்!',
        subHeadline: 'ஈத் முபாரக்',
        recipientPlaceholder: 'அன்பான ஈத் வாழ்த்துக்கள்',
        wishText: 'அமைதியும் சகோதரத்துவமும் மகிழ்ச்சியும் உங்கள் இல்லத்தில் பெருக ஈத் முபாரக்!',
        eventDatePlaceholder: 'அன்புடன் வாழ்த்துக்கள்'
      },
      te: {
        headline: 'ఈద్ ముబారక్!',
        subHeadline: 'రంజాన్ శుభాకాంక్షలు',
        recipientPlaceholder: 'పవిత్ర ఈద్ శుభాకాంక్షలు',
        wishText: 'శాంతి, ప్రేమ మరియు ఆనందంతో మీ కుటుంబం ఈద్ వేడుకను జరుపుకోవాలని ఆశిస్తున్నాము!',
        eventDatePlaceholder: 'హృదయపూర్వక శుభాకాంక్షలు'
      },
      kn: {
        headline: 'ಈದ್ ಮುಬಾರಕ್!',
        subHeadline: 'ರಂಜಾನ್ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು',
        recipientPlaceholder: 'ಪ್ರೀತಿಯ ಈದ್ ಶುಭಾಶಯ',
        wishText: 'ಶಾಂತಿ, ಸೌಹಾರ್ದತೆ ಮತ್ತು ಸಂತೋಷದಿಂದ ತುಂಬಿದ ಈದ್ ಮುಬಾರಕ್!',
        eventDatePlaceholder: 'ಶುಭ ಹಾರೈಕೆಗಳು'
      },
      bn: {
        headline: 'ঈদ মোবারক!',
        subHeadline: 'শান্তি ও সম্প্রীতির উৎসব',
        recipientPlaceholder: 'আন্তরিক ঈদ শুভেচ্ছা',
        wishText: 'চাঁদের আলোয় আর ভালোবাসার উষ্ণতায় ভরে উঠুক সবার জীবন। ঈদ মোবারক!',
        eventDatePlaceholder: 'প্রীতি ও শুভেচ্ছা'
      }
    })
  },

  // 23. TRIBUTE — Bhavpurna Shradhanjali
  {
    id: 'tpl-tribute-shradhanjali',
    slug: 'tribute-shradhanjali',
    name: 'Bhavpurna Shradhanjali',
    occasion: 'TRIBUTE',
    subOccasion: 'Condolence / Shradhanjali',
    defaultTone: 'respectful',
    defaultLayout: 'classic-center',
    isVip: false,
    motif: 'serene-jasmine',
    palette: {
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
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'rounded',
    defaultCutoutMode: 'original',
    localized: defineAllLanguages({
      en: {
        headline: 'In Loving Memory',
        subHeadline: 'Bhavpurna Shradhanjali',
        recipientPlaceholder: 'Late Shri Vasantrao Kulkarni',
        wishText:
          'Forever remembered with deep reverence and love. May the departed soul attain eternal peace and Moksha.',
        eventDatePlaceholder: '1945 — 2026 • Om Shanti'
      },
      hi: {
        headline: 'भावपूर्ण श्रद्धांजलि',
        subHeadline: 'ॐ शांतिः शांतिः शांतिः',
        recipientPlaceholder: 'स्व. श्री वसंतराव कुलकर्णी',
        wishText:
          'ईश्वर दिवंगत पुण्यात्मा को अपने श्रीचरणों में स्थान दें एवं शोकाकुल परिवार को यह दुःख सहन करने की शक्ति प्रदान करें। ॐ शांति।',
        eventDatePlaceholder: 'पुण्य स्मृति को शत-शत नमन'
      },
      mr: {
        headline: 'भावपूर्ण श्रद्धांजली',
        subHeadline: 'विनम्र अभिवादन',
        recipientPlaceholder: 'कै. श्री. वसंतराव कुलकर्णी',
        wishText:
          'त्यांच्या पवित्र स्मृतीस विनम्र अभिवादन! ईश्वर त्यांच्या आत्म्यास चिरशांती देवो व कुटुंबीयांना या दुःखातून सावरण्याचे बळ देवो.',
        eventDatePlaceholder: 'स्मृतीस विनम्र वंदन • ॐ शांती'
      },
      gu: {
        headline: 'ભાવપૂર્ણ શ્રદ્ધાંજલિ',
        subHeadline: 'ॐ શાંતિ',
        recipientPlaceholder: 'સ્વ. શ્રી વસંતરાય કુલકર્ણી',
        wishText:
          'પરમ કૃપાળુ પરમાત્મા સદગતના દિવ્ય આત્માને પરમ શાંતિ અર્પે અને પરિવારને આ આઘાત સહન કરવાની શક્તિ આપે. ॐ શાંતિ.',
        eventDatePlaceholder: 'સદગતને ભાવભીની શ્રદ્ધાંજલિ'
      },
      ta: {
        headline: 'ஆழ்ந்த இரங்கல்',
        subHeadline: 'கண்ணீர் அஞ்சலி',
        recipientPlaceholder: 'திரு. வசந்தராவ்',
        wishText: 'அன்னாரின் ஆன்மா சாந்தியடைய இறைவனை பிரார்த்திக்கிறோம். ஓம் சாந்தி.',
        eventDatePlaceholder: 'நினைவு அஞ்சலி'
      },
      te: {
        headline: 'భావపూర్ణ శ్రద్ధాంజలి',
        subHeadline: 'ఓం శాంతి',
        recipientPlaceholder: 'కీ.శే. శ్రీ వసంతరావు గారు',
        wishText: 'వారి పవిత్ర ఆత్మకు శాంతి చేకూరాలని భగవంతుని ప్రార్థిస్తున్నాము.',
        eventDatePlaceholder: 'వినమ్ర నివాళి'
      },
      kn: {
        headline: 'ಭಾವಪೂರ್ಣ ಶ್ರದ್ಧಾಂಜಲಿ',
        subHeadline: 'ಓಂ ಶಾಂತಿ',
        recipientPlaceholder: 'ದಿವಂಗತ ಶ್ರೀ ವಸಂತರಾವ್',
        wishText: 'ದಿವಂಗತ ಆತ್ಮಕ್ಕೆ ಭಗವಂತನು ಚಿರಶಾಂತಿಯನ್ನು ನೀಡಲಿ ಎಂದು ಪ್ರಾರ್ಥಿಸುತ್ತೇವೆ.',
        eventDatePlaceholder: 'ವಿನಮ್ರ ನಮನಗಳು'
      },
      bn: {
        headline: 'বিনম্র শ্রদ্ধাঞ্জলি',
        subHeadline: 'ওম শান্তি',
        recipientPlaceholder: 'স্বর্গীয় বসন্ত রায়',
        wishText: 'প্রয়াত আত্মার চিরশান্তি কামনা করি। শোকসন্তপ্ত পরিবারের প্রতি রইল গভীর সমবেদনা।',
        eventDatePlaceholder: 'গভীর শ্রদ্ধা'
      }
    })
  },

  // 24. TRIBUTE — Shanti Prarthana Sabha
  {
    id: 'tpl-tribute-prayer-meet',
    slug: 'tribute-prayer-meet',
    name: 'Shanti Prarthana Sabha',
    occasion: 'TRIBUTE',
    subOccasion: 'Prayer Meet / Besna',
    defaultTone: 'respectful',
    defaultLayout: 'split-editorial',
    isVip: false,
    motif: 'serene-jasmine',
    palette: {
      bgGradientStart: '#EEF2F5',
      bgGradientMid: '#E3E9EE',
      bgGradientEnd: '#D5DEE6',
      accentPrimary: '#526D82',
      accentSecondary: '#9DB2BF',
      headlineColor: '#1E293B',
      bodyTextColor: '#334155',
      footerBgColor: '#334155',
      footerTextColor: '#F8FAFC',
      frameStrokeColor: '#64748B',
      badgeBgColor: '#475569',
      badgeTextColor: '#FFFFFF'
    },
    headlineFontByLang: DEFAULT_HEADLINE_FONTS,
    bodyFontByLang: DEFAULT_BODY_FONTS,
    photoFrameShape: 'rounded',
    defaultCutoutMode: 'original',
    localized: defineAllLanguages({
      en: {
        headline: 'Prayer Meet Notice',
        subHeadline: 'Shanti Prarthana Sabha',
        recipientPlaceholder: 'Smt. Laxmibai Deshmukh',
        wishText:
          'Join us in silent prayer and fond remembrance to honor a noble life lived with grace and kindness.',
        eventDatePlaceholder: 'Sunday, 5:00 PM – 6:30 PM • Residence'
      },
      hi: {
        headline: 'शांति प्रार्थना सभा',
        subHeadline: 'विनम्र श्रद्धांजलि',
        recipientPlaceholder: 'स्व. श्रीमती लक्ष्मीबाई देशमुख',
        wishText:
          'दिवंगत आत्मा की शांति हेतु आयोजित प्रार्थना सभा में पधारकर श्रद्धांजलि अर्पित करें। ॐ शांति।',
        eventDatePlaceholder: 'रविवार • सायं 5:00 से 6:30 बजे'
      },
      mr: {
        headline: 'शांती प्रार्थना सभा',
        subHeadline: 'भावपूर्ण स्मरण',
        recipientPlaceholder: 'कै. सौ. लक्ष्मीबाई देशमुख',
        wishText:
          'त्यांच्या पवित्र स्मृतीप्रित्यर्थ आयोजित शांती प्रार्थना सभेस उपस्थित राहून विनम्र आदरांजली अर्पण करावी.',
        eventDatePlaceholder: 'रविवार • सायं. ५:०० ते ६:३० वाजता'
      },
      gu: {
        headline: 'પ્રાર્થના સભા અને બેસણું',
        subHeadline: 'ભાવપૂર્ણ શ્રદ્ધાંજલિ',
        recipientPlaceholder: 'સ્વ. શ્રીમતી લક્ષ્મીબેન પટેલ',
        wishText: 'સદગતના દિવ્ય આત્માની શાંતિ માટે યોજાયેલ પ્રાર્થના સભામાં ઉપસ્થિત રહેવા વિનંતી. ॐ શાંતિ.',
        eventDatePlaceholder: 'રવિવાર • સાંજે ૫:૦૦ થી ૬:૩૦'
      },
      ta: {
        headline: 'நினைவு பிரார்த்தனை கூட்டம்',
        subHeadline: 'அமைதி அஞ்சலி',
        recipientPlaceholder: 'திருமதி. லட்சுமிபாய்',
        wishText: 'அன்னாரின் ஆன்மா சாந்தியடைய நடைபெறும் பிரார்த்தனை கூட்டத்தில் கலந்து கொள்ளுமாறு கேட்டுக்கொள்கிறோம்.',
        eventDatePlaceholder: 'ஞாயிறு • மாலை 5:00 - 6:30'
      },
      te: {
        headline: 'శాంతి ప్రార్థన సభ',
        subHeadline: 'వినమ్ర నివాళి',
        recipientPlaceholder: 'కీ.శే. శ్రీమతి లక్ష్మీబాయి',
        wishText: 'వారి ఆత్మ శాంతి కోసం నిర్వహించే ప్రార్థన సభలో పాల్గొని నివాళులర్పించగలరు. ఓం శాంతి.',
        eventDatePlaceholder: 'ఆదివారం • సా. 5:00 - 6:30'
      },
      kn: {
        headline: 'ಶಾಂತಿ ಪ್ರಾರ್ಥನಾ ಸಭೆ',
        subHeadline: 'ವಿನಮ್ರ ಶ್ರದ್ಧಾಂಜಲಿ',
        recipientPlaceholder: 'ದಿವಂಗತ ಶ್ರೀಮತಿ ಲಕ್ಷ್ಮೀಬಾಯಿ',
        wishText: 'ದಿವಂಗತ ಆತ್ಮಕ್ಕೆ ಶಾಂತಿ ಕೋರಿ ನಡೆಯುವ ಪ್ರಾರ್ಥನಾ ಸಭೆಯಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಬೇಕಾಗಿ ವಿನಂತಿ.',
        eventDatePlaceholder: 'ಭಾನುವಾರ • ಸಂಜೆ 5:00 - 6:30'
      },
      bn: {
        headline: 'শান্তি প্রার্থনা সভা',
        subHeadline: 'বিনম্র শ্রদ্ধাঞ্জলি',
        recipientPlaceholder: 'স্বর্গীয় লক্ষ্মীদেবী',
        wishText: 'প্রয়াত আত্মার শান্তি কামনায় আয়োজিত প্রার্থনা সভায় আপনার উপস্থিতি প্রার্থনীয়।',
        eventDatePlaceholder: 'রবিবার • বিকেল ৫:০০ - ৬:৩০'
      }
    })
  }
];
