import type { BannerLanguage, OccasionCategory, WishItem, WishTone } from '../types/banner';

export const WISHES_BANK: WishItem[] = [
  // ===================== BIRTHDAY =====================
  {
    id: 'bday-en-1',
    occasion: 'BIRTHDAY',
    subOccasion: 'Parents/Blessings',
    language: 'en',
    tone: 'warm',
    text: 'May your year ahead bloom with radiant health, boundless joy, and cherished moments with everyone you love.'
  },
  {
    id: 'bday-en-2',
    occasion: 'BIRTHDAY',
    subOccasion: 'Friends/Funny',
    language: 'en',
    tone: 'funny',
    text: 'Another year wiser, slightly older, and still the life of every celebration! Keep shining and eating extra cake.'
  },
  {
    id: 'bday-en-3',
    occasion: 'BIRTHDAY',
    subOccasion: 'Milestone 25th/50th',
    language: 'en',
    tone: 'poetic',
    text: 'Celebrating a golden milestone of grace, kindness, and unforgettable memories. Wishing you endless prosperity!'
  },
  {
    id: 'bday-en-4',
    occasion: 'BIRTHDAY',
    subOccasion: 'Kids',
    language: 'en',
    tone: 'warm',
    text: 'Happy Birthday, little superstar! May your days be packed with laughter, wonder, and magical adventures.'
  },
  {
    id: 'bday-en-5',
    occasion: 'BIRTHDAY',
    subOccasion: 'Squad/Wishers',
    language: 'en',
    tone: 'warm',
    text: 'From all of us who adore you—here is to endless laughter, crazy adventures, and your brightest year yet!'
  },
  {
    id: 'bday-en-6',
    occasion: 'BIRTHDAY',
    subOccasion: 'Leader/Organization',
    language: 'en',
    tone: 'traditional',
    text: 'Wishing our inspiring leader radiant health, strength, and continued success in serving society and empowering youth!'
  },
  {
    id: 'bday-hi-1',
    occasion: 'BIRTHDAY',
    subOccasion: 'Parents/Blessings',
    language: 'hi',
    tone: 'warm',
    text: 'सूरज जैसी चमक और फूलों जैसी मुस्कान सदा आपके साथ रहे। जन्मदिन की हार्दिक शुभकामनाएँ और अनंत आशीर्वाद!'
  },
  {
    id: 'bday-hi-2',
    occasion: 'BIRTHDAY',
    subOccasion: 'Friends/Funny',
    language: 'hi',
    tone: 'funny',
    text: 'उम्र का एक और साल बढ़ा, पर दिल तो आज भी बच्चा है! पार्टी का बिल तैयार रखना, जन्मदिन मुबारक!'
  },
  {
    id: 'bday-hi-3',
    occasion: 'BIRTHDAY',
    subOccasion: 'Milestone 25th/50th',
    language: 'hi',
    tone: 'traditional',
    text: 'ईश्वर से प्रार्थना है कि आपका हर आने वाला दिन उत्तम स्वास्थ्य, सुख-समृद्धि और यश से परिपूर्ण हो।'
  },
  {
    id: 'bday-hi-4',
    occasion: 'BIRTHDAY',
    subOccasion: 'Squad/Wishers',
    language: 'hi',
    tone: 'warm',
    text: 'हम सबकी ओर से जन्मदिन की ढेरों बधाइयाँ! आपकी दोस्ती और साथ हमेशा यूँ ही रोशन रहे।'
  },
  {
    id: 'bday-mr-1',
    occasion: 'BIRTHDAY',
    subOccasion: 'Parents/Blessings',
    language: 'mr',
    tone: 'warm',
    text: 'उदंड आयुष्य, उत्तम आरोग्य आणि यशाची नवी शिखरे आपणास लाभोत, हीच सदिच्छा! वाढदिवसाच्या मनःपूर्वक शुभेच्छा!'
  },
  {
    id: 'bday-mr-2',
    occasion: 'BIRTHDAY',
    subOccasion: 'Friends/Funny',
    language: 'mr',
    tone: 'funny',
    text: 'वय फक्त आकडा आहे मित्रा, पण केक आणि पार्टी मात्र खरी हवी! वाढदिवसाच्या झक्कास शुभेच्छा!'
  },
  {
    id: 'bday-mr-3',
    occasion: 'BIRTHDAY',
    subOccasion: 'Milestone 25th/50th',
    language: 'mr',
    tone: 'traditional',
    text: 'आई जगदंबेच्या कृपेने आपले जीवन सुख, शांती आणि समृद्धीने बहरून जावो. अभिष्टचिंतन!'
  },
  {
    id: 'bday-mr-4',
    occasion: 'BIRTHDAY',
    subOccasion: 'Squad/Wishers',
    language: 'mr',
    tone: 'warm',
    text: 'सर्व मित्रपरिवार आणि कुटुंबीयांकडून वाढदिवसाच्या लाख-लाख शुभेच्छा! असाच हसरा रहा!'
  },
  {
    id: 'bday-mr-5',
    occasion: 'BIRTHDAY',
    subOccasion: 'Leader/Organization',
    language: 'mr',
    tone: 'traditional',
    text: 'जनसामान्यांच्या हक्कासाठी झटणाऱ्या आपल्या खंबीर नेतृत्वास उदंड आयुष्य व उत्तम आरोग्य लाभो, हीच सदिच्छा!'
  },
  {
    id: 'bday-gu-1',
    occasion: 'BIRTHDAY',
    subOccasion: 'Parents/Blessings',
    language: 'gu',
    tone: 'warm',
    text: 'તમારું જીવન સુખ, શાંતિ, સ્વાસ્થ્ય અને અપાર ખુશીઓથી ભરેલું રહે એવી અંતરની શુભેચ્છા. જન્મદિવસની ખૂબ ખૂબ શુભકામના!'
  },
  {
    id: 'bday-gu-2',
    occasion: 'BIRTHDAY',
    subOccasion: 'Friends/Funny',
    language: 'gu',
    tone: 'funny',
    text: 'કેક કાપવાની ઉંમર ગઈ નથી ને પાર્ટી આપવાનું ભૂલતા નહીં! હેપ્પી બર્થડે દોસ્ત!'
  },
  {
    id: 'bday-ta-1',
    occasion: 'BIRTHDAY',
    language: 'ta',
    tone: 'warm',
    text: 'நல்ல ஆரோக்கியமும், நீண்ட ஆயுளும், எல்லா வளங்களும் பெற்று மகிழ்வுடன் வாழ இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்!'
  },
  {
    id: 'bday-ta-2',
    occasion: 'BIRTHDAY',
    language: 'ta',
    tone: 'poetic',
    text: 'இனிய புன்னகையும் என்றும் மாறாத மகிழ்ச்சியும் உங்கள் வாழ்வில் பொங்க பிறந்தநாள் நல்வாழ்த்துக்கள்!'
  },
  {
    id: 'bday-te-1',
    occasion: 'BIRTHDAY',
    language: 'te',
    tone: 'warm',
    text: 'ఆయురారోగ్య ఐశ్వర్యాలతో మీరు నిండు నూరేళ్ళు ఆనందంగా జీవించాలని కోరుకుంటూ జన్మదిన శుభాకాంక్షలు!'
  },
  {
    id: 'bday-te-2',
    occasion: 'BIRTHDAY',
    language: 'te',
    tone: 'poetic',
    text: 'మీ జీవితంలో ప్రతి రోజు ఆనందం, విజయం మరియు చిరునవ్వులతో వెలిగిపోవాలని ఆశిస్తున్నాము!'
  },
  {
    id: 'bday-kn-1',
    occasion: 'BIRTHDAY',
    language: 'kn',
    tone: 'warm',
    text: 'ಆಯುರಾರೋಗ್ಯ ಮತ್ತು ಸಕಲ ಐಶ್ವರ್ಯಗಳೊಂದಿಗೆ ನೀವು ನೂರು ಕಾಲ ಸುಖವಾಗಿ ಬಾಳಲಿ ಎಂದು ಹಾರೈಸುತ್ತಾ ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು!'
  },
  {
    id: 'bday-kn-2',
    occasion: 'BIRTHDAY',
    language: 'kn',
    tone: 'poetic',
    text: 'ನಿಮ್ಮ ಬಾಳಿನಲ್ಲಿ ಸದಾ ನಗು, ಶಾಂತಿ ಮತ್ತು ಯಶಸ್ಸು ತುಂಬಿರಲಿ. ಜನ್ಮದಿನದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು!'
  },
  {
    id: 'bday-bn-1',
    occasion: 'BIRTHDAY',
    language: 'bn',
    tone: 'warm',
    text: 'সুস্বাস্থ্য, দীর্ঘায়ু ও অফুরন্ত আনন্দে ভরে উঠুক আপনার আগামী প্রতিটি দিন। শুভ জন্মদিন!'
  },
  {
    id: 'bday-bn-2',
    occasion: 'BIRTHDAY',
    language: 'bn',
    tone: 'poetic',
    text: 'নতুন বছর আপনার জীবনে বয়ে আনুক সাফল্য, ভালোবাসা ও শান্তির আলো। অনেক শুভেচ্ছা!'
  },

  // ===================== WEDDING =====================
  {
    id: 'wed-en-1',
    occasion: 'WEDDING',
    subOccasion: 'Save The Date',
    language: 'en',
    tone: 'poetic',
    text: 'Two souls, one sacred journey. Join us with your blessings as we begin our forever together.'
  },
  {
    id: 'wed-en-2',
    occasion: 'WEDDING',
    subOccasion: 'Haldi',
    language: 'en',
    tone: 'warm',
    text: 'Drenched in golden turmeric, marigold petals, and joyful laughter—let the Haldi celebrations begin!'
  },
  {
    id: 'wed-en-3',
    occasion: 'WEDDING',
    subOccasion: 'Mehendi',
    language: 'en',
    tone: 'poetic',
    text: 'Henna stains, folk songs, and dancing under twinkling lights—celebrating love in every shade of green!'
  },
  {
    id: 'wed-en-4',
    occasion: 'WEDDING',
    subOccasion: 'Sangeet/Reception',
    language: 'en',
    tone: 'warm',
    text: 'Put on your dancing shoes and bring your warmest smiles for a glittering evening of music, love, and feast!'
  },
  {
    id: 'wed-hi-1',
    occasion: 'WEDDING',
    subOccasion: 'Save The Date',
    language: 'hi',
    tone: 'traditional',
    text: 'दो दिलों का पावन मिलन और सात जन्मों का साथ। हमारे इस शुभ विवाह समारोह में सपरिवार पधारकर वर-वधू को आशीर्वाद दें।'
  },
  {
    id: 'wed-hi-2',
    occasion: 'WEDDING',
    subOccasion: 'Haldi',
    language: 'hi',
    tone: 'warm',
    text: 'हल्दी का सुनहरा रंग और खुशियों की फुहार, आइए मिलकर सजाएं यह शुभ विवाह का त्योहार!'
  },
  {
    id: 'wed-hi-3',
    occasion: 'WEDDING',
    subOccasion: 'Mehendi',
    language: 'hi',
    tone: 'poetic',
    text: 'हाथों में रची पिया के नाम की मेहंदी, ढोलक की थाप और अपनों का प्यार—सजा है आज खुशियों का संसार।'
  },
  {
    id: 'wed-hi-4',
    occasion: 'WEDDING',
    subOccasion: 'Sangeet/Reception',
    language: 'hi',
    tone: 'warm',
    text: 'संगीत की मधुर धुन और खुशियों भरी शाम—नवदंपति को आशीर्वाद देने सपरिवार सादर पधारें।'
  },
  {
    id: 'wed-mr-1',
    occasion: 'WEDDING',
    subOccasion: 'Save The Date',
    language: 'mr',
    tone: 'traditional',
    text: 'सप्तपदीच्या सात पावलांनी जुळली रेशीमगाठ! या मंगल सोहळ्यास सहकुटुंब उपस्थित राहून वधू-वरास शुभ आशीर्वाद द्यावेत.'
  },
  {
    id: 'wed-mr-2',
    occasion: 'WEDDING',
    subOccasion: 'Engagement/Sakharpuda',
    language: 'mr',
    tone: 'warm',
    text: 'प्रेम आणि विश्वासाचा गोड साखरपुडा! दोन कुटुंबांच्या या स्नेहबंधनास आपल्या शुभेच्छांची गोडी लाभो.'
  },
  {
    id: 'wed-mr-3',
    occasion: 'WEDDING',
    subOccasion: 'Haldi',
    language: 'mr',
    tone: 'warm',
    text: 'पिवळ्या हळदीचा बहर आणि सनई-चौघड्यांचा मंगल सूर! आमच्या लाडक्यांच्या हळदी सोहळ्यास नक्की या!'
  },
  {
    id: 'wed-mr-4',
    occasion: 'WEDDING',
    subOccasion: 'Mehendi',
    language: 'mr',
    tone: 'poetic',
    text: 'हिरव्यागार मेहंदीचा रंग आणि सख्यांचा आनंदोत्सव! मंगल परिणयाची सुंदर चाहूल.'
  },
  {
    id: 'wed-gu-1',
    occasion: 'WEDDING',
    subOccasion: 'Save The Date',
    language: 'gu',
    tone: 'traditional',
    text: 'શુભ લગ્નના પાવન પ્રસંગે આપની સ્નેહભરી ઉપસ્થિતિ અને આશીર્વાદ અમારા માટે અનમોલ છે. પધારશો જી!'
  },
  {
    id: 'wed-gu-2',
    occasion: 'WEDDING',
    subOccasion: 'Haldi',
    language: 'gu',
    tone: 'warm',
    text: 'હળદરનો સુવર્ણ રંગ અને ઢોલના તાલે ઉમંગ—આવો સાથે મળીને માણીએ આ મંગળ પ્રસંગ!'
  },
  {
    id: 'wed-ta-1',
    occasion: 'WEDDING',
    language: 'ta',
    tone: 'traditional',
    text: 'இரு மனங்கள் இணையும் இனிய திருமண நன்னாளில் மணமக்கள் பதினாறும் பெற்று பெருவாழ்வு வாழ வாழ்த்துக்கள்!'
  },
  {
    id: 'wed-te-1',
    occasion: 'WEDDING',
    language: 'te',
    tone: 'traditional',
    text: 'నూతన వధూవరులు ఆయురారోగ్య ఐశ్వర్యాలతో కలకాలం ఆనందంగా జీవించాలని ఆశీర్వదిస్తున్నాము!'
  },
  {
    id: 'wed-kn-1',
    occasion: 'WEDDING',
    language: 'kn',
    tone: 'traditional',
    text: 'ನವದಂಪತಿಗಳ ದಾಂಪತ್ಯ ಜೀವನ ಪ್ರೀತಿ, ವಿಶ್ವಾಸ ಮತ್ತು ಸಂತೋಷದಿಂದ ತುಂಬಿರಲಿ ಎಂದು ಶುಭ ಹಾರೈಕೆಗಳು!'
  },
  {
    id: 'wed-bn-1',
    occasion: 'WEDDING',
    language: 'bn',
    tone: 'traditional',
    text: 'শুভ পরিণয়ের এই পুণ্য তিথিতে নবদম্পতির আগামী জীবন সুখ, শান্তি ও ভালোবাসায় ভরে উঠুক!'
  },

  // ===================== ANNIVERSARY =====================
  {
    id: 'ann-en-1',
    occasion: 'ANNIVERSARY',
    subOccasion: '25th Silver',
    language: 'en',
    tone: 'poetic',
    text: 'Twenty-five silver years of unwavering love, shared laughter, and timeless togetherness. Happy Anniversary!'
  },
  {
    id: 'ann-en-2',
    occasion: 'ANNIVERSARY',
    subOccasion: '50th Golden',
    language: 'en',
    tone: 'warm',
    text: 'Fifty golden years of grace, devotion, and a lifetime of beautiful memories. May your bond shine forever!'
  },
  {
    id: 'ann-en-3',
    occasion: 'ANNIVERSARY',
    subOccasion: '1st',
    language: 'en',
    tone: 'warm',
    text: 'One magical year down, a lifetime of love to go! Wishing you both endless smiles and sweet adventures.'
  },
  {
    id: 'ann-hi-1',
    occasion: 'ANNIVERSARY',
    subOccasion: '1st',
    language: 'hi',
    tone: 'poetic',
    text: 'विश्वास की डोर से बंधा रहे आपका यह प्यारा साथ, हर सालगिरह लाए खुशियों की नई सौगात।'
  },
  {
    id: 'ann-hi-2',
    occasion: 'ANNIVERSARY',
    subOccasion: '25th Silver',
    language: 'hi',
    tone: 'traditional',
    text: 'प्रेम, समर्पण और साथ के गौरवशाली 25 वर्ष पूर्ण होने पर रजत जयंती की कोटि-कोटि शुभकामनाएँ!'
  },
  {
    id: 'ann-mr-1',
    occasion: 'ANNIVERSARY',
    subOccasion: '25th Silver',
    language: 'mr',
    tone: 'warm',
    text: 'सहजीवनाची मधुर वाटचाल अशीच अखंड बहरत राहो! लग्नाच्या वाढदिवसाच्या मनःपूर्वक शुभेच्छा!'
  },
  {
    id: 'ann-gu-1',
    occasion: 'ANNIVERSARY',
    subOccasion: '50th Golden',
    language: 'gu',
    tone: 'warm',
    text: 'સાથ અને વિશ્વાસના સુવર્ણ વર્ષોની હાર્દિક શુભેચ્છા! તમારો પ્રેમ સદા ખીલતો રહે.'
  },
  {
    id: 'ann-ta-1',
    occasion: 'ANNIVERSARY',
    language: 'ta',
    tone: 'warm',
    text: 'அன்பும் புரிதலும் நிறைந்த உங்கள் இல்வாழ்க்கை என்றென்றும் மகிழ்ச்சியுடன் தழைத்தோங்க திருமண நாள் வாழ்த்துக்கள்!'
  },
  {
    id: 'ann-te-1',
    occasion: 'ANNIVERSARY',
    language: 'te',
    tone: 'warm',
    text: 'మీ దాంపత్య బంధం ఇలాగే ప్రేమ, నమ్మకం మరియు ఆనందంతో కలకాలం వర్ధిల్లాలని శుభాకాంక్షలు!'
  },
  {
    id: 'ann-kn-1',
    occasion: 'ANNIVERSARY',
    language: 'kn',
    tone: 'warm',
    text: 'ನಿಮ್ಮ ಸುಂದರ ದಾಂಪತ್ಯ ಪಯಣ ಸದಾ ಪ್ರೀತಿ ಮತ್ತು ನಗುವಿನಿಂದ ತುಂಬಿರಲಿ. ವಿವಾಹ ವಾರ್ಷಿಕೋತ್ಸವದ ಶುಭಾಶಯಗಳು!'
  },
  {
    id: 'ann-bn-1',
    occasion: 'ANNIVERSARY',
    language: 'bn',
    tone: 'warm',
    text: 'ভালোবাসা ও বিশ্বাসের এই বন্ধন চিরকাল অটুট থাকুক। শুভ বিবাহবার্ষিকীর আন্তরিক শুভেচ্ছা!'
  },

  // ===================== MILESTONE =====================
  {
    id: 'mil-en-1',
    occasion: 'MILESTONE',
    subOccasion: 'Housewarming/Griha Pravesh',
    language: 'en',
    tone: 'traditional',
    text: 'May your new home be blessed with peace, prosperity, warm laughter, and sacred positivity in every corner.'
  },
  {
    id: 'mil-en-2',
    occasion: 'MILESTONE',
    subOccasion: 'Baby Shower',
    language: 'en',
    tone: 'warm',
    text: 'Tiny footsteps, endless giggles, and a heart full of joy await you! Warmest blessings for the little one.'
  },
  {
    id: 'mil-en-3',
    occasion: 'MILESTONE',
    subOccasion: 'Naming Ceremony',
    language: 'en',
    tone: 'warm',
    text: 'Welcoming our little angel with a beautiful name, sacred blessings, and hearts overflowing with love!'
  },
  {
    id: 'mil-en-4',
    occasion: 'MILESTONE',
    subOccasion: 'Grand Opening / Graduation',
    language: 'en',
    tone: 'poetic',
    text: 'New horizons, bold dreams, and proud achievements! Wishing unstoppable success on this milestone journey.'
  },
  {
    id: 'mil-hi-1',
    occasion: 'MILESTONE',
    subOccasion: 'Housewarming/Griha Pravesh',
    language: 'hi',
    tone: 'traditional',
    text: 'नूतन गृह प्रवेश के पावन अवसर पर आपके नए आशियाने में सुख, समृद्धि और माँ लक्ष्मी का सदा वास हो।'
  },
  {
    id: 'mil-hi-2',
    occasion: 'MILESTONE',
    subOccasion: 'Baby Shower',
    language: 'hi',
    tone: 'warm',
    text: 'नन्हे कदमों की आहट और खुशियों का आँगन! गोद भराई के इस मंगल अवसर पर अनंत शुभकामनाएँ।'
  },
  {
    id: 'mil-hi-3',
    occasion: 'MILESTONE',
    subOccasion: 'Naming Ceremony',
    language: 'hi',
    tone: 'traditional',
    text: 'नन्हे राजकुमार/राजकुमारी के शुभ नामकरण संस्कार पर सपरिवार पधारकर आशीर्वाद प्रदान करें।'
  },
  {
    id: 'mil-mr-1',
    occasion: 'MILESTONE',
    subOccasion: 'Housewarming/Griha Pravesh',
    language: 'mr',
    tone: 'traditional',
    text: 'नूतन वास्तू शांती व गृहप्रवेशाच्या मंगल प्रसंगी आपल्या नवीन घरात आनंद, आरोग्य आणि समृद्धी नांदो!'
  },
  {
    id: 'mil-mr-2',
    occasion: 'MILESTONE',
    subOccasion: 'Baby Shower',
    language: 'mr',
    tone: 'warm',
    text: 'इवलेसे पाऊल आणि आईपणाचा गोड बहर! डोहाळे जेवणाच्या या आनंददायी सोहळ्याला मनःपूर्वक शुभेच्छा!'
  },
  {
    id: 'mil-mr-3',
    occasion: 'MILESTONE',
    subOccasion: 'Naming Ceremony',
    language: 'mr',
    tone: 'traditional',
    text: 'बाळाच्या शुभ बारशाच्या व नामकरण सोहळ्यास आपली स्नेहपूर्ण उपस्थिती व आशीर्वाद लाभो!'
  },
  {
    id: 'mil-gu-1',
    occasion: 'MILESTONE',
    subOccasion: 'Housewarming/Griha Pravesh',
    language: 'gu',
    tone: 'traditional',
    text: 'નવા ઘરમાં શુભ ગૃહ પ્રવેશ નિમિત્તે આપના પરિવારમાં સુખ, શાંતિ અને સમૃદ્ધિ સદા બની રહે!'
  },
  {
    id: 'mil-ta-1',
    occasion: 'MILESTONE',
    language: 'ta',
    tone: 'traditional',
    text: 'இந்த மங்களகரமான சுப நிகழ்வில் உங்கள் இல்லத்தில் அன்பும், அமைதியும், வளமும் பெருக நல்வாழ்த்துக்கள்!'
  },
  {
    id: 'mil-te-1',
    occasion: 'MILESTONE',
    language: 'te',
    tone: 'traditional',
    text: 'ఈ శుభ సందర్భంగా మీ కుటుంబంలో ఆనందం, ఆరోగ్యం మరియు అష్టైశ్వర్యాలు వెల్లివిరియాలని కోరుకుంటున్నాము!'
  },
  {
    id: 'mil-kn-1',
    occasion: 'MILESTONE',
    language: 'kn',
    tone: 'traditional',
    text: 'ಈ ಶುಭ ಸಂದರ್ಭದಲ್ಲಿ ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಸದಾ ಸಂತೋಷ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿ ನೆಲೆಸಲಿ ಎಂದು ಹಾರೈಸುತ್ತೇವೆ!'
  },
  {
    id: 'mil-bn-1',
    occasion: 'MILESTONE',
    language: 'bn',
    tone: 'traditional',
    text: 'এই শুভ অনুষ্ঠানে আপনার পরিবারে আনন্দ, শান্তি ও সমৃদ্ধির ধারা অক্ষয় হোক—আন্তরিক শুভেচ্ছা!'
  },

  // ===================== FESTIVAL =====================
  {
    id: 'fest-en-1',
    occasion: 'FESTIVAL',
    subOccasion: 'Diwali',
    language: 'en',
    tone: 'warm',
    text: 'May the golden glow of diyas illuminate your home with peace, abundance, and everlasting happiness. Happy Diwali!'
  },
  {
    id: 'fest-en-2',
    occasion: 'FESTIVAL',
    subOccasion: 'Ganesh Chaturthi',
    language: 'en',
    tone: 'traditional',
    text: 'May Lord Ganesha remove every obstacle and shower wisdom, good fortune, and joy upon your family.'
  },
  {
    id: 'fest-en-3',
    occasion: 'FESTIVAL',
    subOccasion: 'Holi',
    language: 'en',
    tone: 'warm',
    text: 'Splash your life with vibrant colors of love, laughter, and sweet gujiyas! Wishing you a joyful Holi!'
  },
  {
    id: 'fest-en-4',
    occasion: 'FESTIVAL',
    subOccasion: 'Eid',
    language: 'en',
    tone: 'poetic',
    text: 'May the crescent moon bless your home with harmony, gratitude, and endless joy. Eid Mubarak!'
  },
  {
    id: 'fest-hi-1',
    occasion: 'FESTIVAL',
    subOccasion: 'Diwali',
    language: 'hi',
    tone: 'traditional',
    text: 'दीपों का यह पावन पर्व आपके जीवन में सुख, शांति, उत्तम स्वास्थ्य और अपार समृद्धि का प्रकाश फैलाए। शुभ दीपावली!'
  },
  {
    id: 'fest-hi-2',
    occasion: 'FESTIVAL',
    subOccasion: 'Ganesh Chaturthi',
    language: 'hi',
    tone: 'traditional',
    text: 'वक्रतुंड महाकाय सूर्यकोटि समप्रभ। गणपति बप्पा आपके घर सुख-समृद्धि और मंगल का वास करें!'
  },
  {
    id: 'fest-hi-3',
    occasion: 'FESTIVAL',
    subOccasion: 'Eid',
    language: 'hi',
    tone: 'poetic',
    text: 'चाँद की रोशनी और मोहब्बत की मिठास के साथ आपको और आपके पूरे परिवार को ईद मुबारक!'
  },
  {
    id: 'fest-hi-4',
    occasion: 'FESTIVAL',
    subOccasion: 'Holi',
    language: 'hi',
    tone: 'warm',
    text: 'रंगों की बौछार और खुशियों की फुहार—आपके जीवन में सदा बहार रहे। होली की हार्दिक शुभकामनाएँ!'
  },
  {
    id: 'fest-mr-1',
    occasion: 'FESTIVAL',
    subOccasion: 'Ganesh Chaturthi',
    language: 'mr',
    tone: 'traditional',
    text: 'गणपती बाप्पा मोरया! विघ्नहर्ता श्री गजाननाच्या कृपेने आपल्या सर्व मनोकामना पूर्ण होवोत हीच प्रार्थना.'
  },
  {
    id: 'fest-mr-2',
    occasion: 'FESTIVAL',
    subOccasion: 'Gudi Padwa',
    language: 'mr',
    tone: 'warm',
    text: 'नववर्षाची उंच गुढी सुख, समृद्धी आणि उत्तम आरोग्याचा संदेश घेऊन येवो! गुढीपाडव्याच्या हार्दिक शुभेच्छा!'
  },
  {
    id: 'fest-mr-3',
    occasion: 'FESTIVAL',
    subOccasion: 'Diwali',
    language: 'mr',
    tone: 'warm',
    text: 'पणत्यांच्या तेजोमय प्रकाशाने आपले आयुष्य उजळून निघो! दीपावलीच्या मंगलमय शुभेच्छा!'
  },
  {
    id: 'fest-mr-4',
    occasion: 'FESTIVAL',
    subOccasion: 'Holi',
    language: 'mr',
    tone: 'warm',
    text: 'रंगांची उधळण आणि पुरणपोळीचा गोडवा! होळी व धुलीवंदनाच्या रंगीत शुभेच्छा!'
  },
  {
    id: 'fest-gu-1',
    occasion: 'FESTIVAL',
    subOccasion: 'Diwali',
    language: 'gu',
    tone: 'traditional',
    text: 'દીપાવલીના પાવન પર્વે આપનું જીવન પ્રકાશમય બને અને નૂતન વર્ષ સુખ-સમૃદ્ધિ લાવે એવી શુભકામના!'
  },
  {
    id: 'fest-gu-2',
    occasion: 'FESTIVAL',
    subOccasion: 'Sankranti',
    language: 'gu',
    tone: 'warm',
    text: 'તલ-ગોળની મીઠાશ અને ઉડતા પતંગોની ઉંચાઈ જેવી પ્રગતિ આપના જીવનમાં આવે. ઉત્તરાયણની શુભેચ્છા!'
  },
  {
    id: 'fest-ta-1',
    occasion: 'FESTIVAL',
    subOccasion: 'Pongal',
    language: 'ta',
    tone: 'traditional',
    text: 'தை பிறந்தால் வழி பிறக்கும்! உங்கள் இல்லத்தில் மகிழ்ச்சியும் வளமும் பொங்க இனிய தைப்பொங்கல் நல்வாழ்த்துக்கள்!'
  },
  {
    id: 'fest-te-1',
    occasion: 'FESTIVAL',
    subOccasion: 'Sankranti',
    language: 'te',
    tone: 'traditional',
    text: 'భోగి మంటల వెలుగులు, సంక్రాంతి సిరులు మీ ఇంట ఆనందాన్ని నింపాలని కోరుకుంటూ సంక్రాంతి శుభాకాంక్షలు!'
  },
  {
    id: 'fest-kn-1',
    occasion: 'FESTIVAL',
    language: 'kn',
    tone: 'traditional',
    text: 'ಈ ಪವಿತ್ರ ಹಬ್ಬವು ನಿಮ್ಮ ಜೀವನದಲ್ಲಿ ಹೊಸ ಬೆಳಕು, ಸುಖ, ಶಾಂತಿ ಮತ್ತು ಸಮೃದ್ಧಿಯನ್ನು ತರಲಿ. ಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು!'
  },
  {
    id: 'fest-bn-1',
    occasion: 'FESTIVAL',
    language: 'bn',
    tone: 'traditional',
    text: 'উৎসবের আলোকময় আনন্দে আপনার ঘর ও জীবন ভরে উঠুক সুখ, শান্তি ও সমৃদ্ধিতে। শুভ উৎসব!'
  },

  // ===================== TRIBUTE / SHRADHANJALI =====================
  {
    id: 'trib-en-1',
    occasion: 'TRIBUTE',
    subOccasion: 'Bhavpurna Shradhanjali / Condolence',
    language: 'en',
    tone: 'respectful',
    text: 'Forever remembered with deep reverence and love. May the departed soul attain eternal peace and Moksha.'
  },
  {
    id: 'trib-en-2',
    occasion: 'TRIBUTE',
    subOccasion: 'Prayer Meet / Shanti Sabha',
    language: 'en',
    tone: 'respectful',
    text: 'Join us in silent prayer and fond remembrance to honor a noble life lived with grace and kindness.'
  },
  {
    id: 'trib-hi-1',
    occasion: 'TRIBUTE',
    subOccasion: 'Bhavpurna Shradhanjali / Condolence',
    language: 'hi',
    tone: 'respectful',
    text: 'ईश्वर दिवंगत पुण्यात्मा को अपने श्रीचरणों में स्थान दें एवं शोकाकुल परिवार को यह दुःख सहन करने की शक्ति प्रदान करें। ॐ शांति।'
  },
  {
    id: 'trib-hi-2',
    occasion: 'TRIBUTE',
    subOccasion: 'Prayer Meet / Shanti Sabha',
    language: 'hi',
    tone: 'respectful',
    text: 'दिवंगत आत्मा की शांति हेतु आयोजित प्रार्थना सभा में पधारकर श्रद्धांजलि अर्पित करें। ॐ शांति।'
  },
  {
    id: 'trib-mr-1',
    occasion: 'TRIBUTE',
    subOccasion: 'Bhavpurna Shradhanjali / Condolence',
    language: 'mr',
    tone: 'respectful',
    text: 'त्यांच्या पवित्र स्मृतीस विनम्र अभिवादन! ईश्वर त्यांच्या आत्म्यास चिरशांती देवो व कुटुंबीयांना या दुःखातून सावरण्याचे बळ देवो.'
  },
  {
    id: 'trib-gu-1',
    occasion: 'TRIBUTE',
    subOccasion: 'Bhavpurna Shradhanjali / Condolence',
    language: 'gu',
    tone: 'respectful',
    text: 'પરમ કૃપાળુ પરમાત્મા સદગતના દિવ્ય આત્માને પરમ શાંતિ અર્પે અને પરિવારને આ આઘાત સહન કરવાની શક્તિ આપે. ॐ શાંતિ.'
  },
  {
    id: 'trib-ta-1',
    occasion: 'TRIBUTE',
    language: 'ta',
    tone: 'respectful',
    text: 'அன்னாரின் ஆன்மா சாந்தியடையவும், பிரிவால் வாடும் குடும்பத்திற்கு இறைவன் மனவலிமை தரவும் பிரார்த்திக்கிறோம். ஓம் சாந்தி.'
  },
  {
    id: 'trib-te-1',
    occasion: 'TRIBUTE',
    language: 'te',
    tone: 'respectful',
    text: 'వారి పవిత్ర ఆత్మకు శాంతి చేకూరాలని మరియు కుటుంబ సభ్యులకు ధైర్యం ప్రసాదించాలని భగవంతుని ప్రార్థిస్తున్నాము. ఓం శాంతి.'
  },
  {
    id: 'trib-kn-1',
    occasion: 'TRIBUTE',
    subOccasion: 'Bhavpurna Shradhanjali / Condolence',
    language: 'kn',
    tone: 'respectful',
    text: 'ದಿವಂಗತ ಆತ್ಮಕ್ಕೆ ಭಗವಂತನು ಚಿರಶಾಂತಿಯನ್ನು ನೀಡಲಿ ಎಂದು ಪ್ರಾರ್ಥಿಸುತ್ತಾ ಭಾವಪೂರ್ಣ ಶ್ರದ್ಧಾಂಜಲಿ.'
  },
  {
    id: 'trib-bn-1',
    occasion: 'TRIBUTE',
    subOccasion: 'Bhavpurna Shradhanjali / Condolence',
    language: 'bn',
    tone: 'respectful',
    text: 'প্রয়াত আত্মার চিরশান্তি কামনা করি। শোকসন্তপ্ত পরিবারের প্রতি রইল গভীর সমবেদনা।'
  }
];

export function getNextWish(params: {
  occasion: OccasionCategory;
  language: BannerLanguage;
  tone?: WishTone;
  currentWishText: string;
}): WishItem {
  const { occasion, language, tone, currentWishText } = params;

  let pool = WISHES_BANK.filter(
    (w) => w.occasion === occasion && w.language === language && (!tone || w.tone === tone)
  );

  if (pool.length <= 1) {
    pool = WISHES_BANK.filter((w) => w.occasion === occasion && w.language === language);
  }
  if (pool.length === 0) {
    pool = WISHES_BANK.filter((w) => w.occasion === occasion);
  }
  if (pool.length === 0) {
    pool = WISHES_BANK;
  }

  const currentIdx = pool.findIndex((w) => w.text.trim() === currentWishText.trim());
  const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % pool.length : 0;
  return pool[nextIdx];
}
