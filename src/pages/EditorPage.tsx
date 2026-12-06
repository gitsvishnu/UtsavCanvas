import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  IonAlert,
  IonBackButton,
  IonButton,
  IonButtons,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonPage,
  IonProgressBar,
  IonSegment,
  IonSegmentButton,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTextarea,
  IonTitle,
  IonToolbar,
  useIonToast,
  useIonViewDidEnter
} from '@ionic/react';
import { useLocation, useParams } from 'react-router-dom';
import {
  addCircleOutline,
  arrowBackOutline,
  arrowForwardOutline,
  cameraOutline,
  closeCircle,
  colorPaletteOutline,
  createOutline,
  cutOutline,
  gridOutline,
  happyOutline,
  lockClosed,
  peopleOutline,
  refreshOutline,
  ribbonOutline,
  shareSocialOutline,
  shuffleOutline,
  sparklesOutline,
  starOutline
} from 'ionicons/icons';
import { TEMPLATES_SEED } from '../data/templatesSeed';
import { getNextWish } from '../data/wishesBank';
import { BANNER_LANGUAGES, UI_STRINGS } from '../i18n/uiStrings';
import { admobService } from '../services/admobService';
import {
  extractAiPaletteFromPhoto,
  generatePersonalizedAiWish
} from '../services/aiTemplateService';
import {
  createBottomFeatheredImage,
  normalizePhotoFile,
  removePhotoBackground
} from '../services/bgRemovalService';
import {
  formatSenderFooter,
  unlockProLayoutsInProfile
} from '../services/preferencesService';
import { exportAndShareBanner } from '../services/shareService';
import {
  BannerCanvasEditor,
  type BannerCanvasEditorHandle
} from '../components/BannerCanvasEditor';
import { AdMobBannerSlot } from '../components/AdMobBannerSlot';
import {
  DEMO_HERO_PORTRAIT,
  DEMO_TOP_LEADER_PORTRAITS,
  DEMO_WISHER_PORTRAITS
} from '../utils/demoAvatars';
import {
  ASPECT_RATIOS,
  BANNER_LAYOUTS,
  PALETTE_PRESETS,
  type AspectRatioKey,
  type BannerEditorState,
  type BannerLanguage,
  type BannerLayoutId,
  type BannerTemplate,
  type BgPatternStyle,
  type EventStickerId,
  type HeroFrameShape,
  type PhotoCutoutMode,
  type UserProfile,
  type WisherPhotoSlot,
  type WishTone
} from '../types/banner';

interface EditorPageProps {
  profile: UserProfile;
  onProfileChange: (updated: UserProfile) => void;
  customTemplates: BannerTemplate[];
}

const TONE_OPTIONS: { value: WishTone; label: string }[] = [
  { value: 'warm', label: 'Warm' },
  { value: 'traditional', label: 'Traditional' },
  { value: 'poetic', label: 'Poetic' },
  { value: 'funny', label: 'Funny' },
  { value: 'respectful', label: 'Respectful' }
];

const FRAME_SHAPE_OPTIONS: { id: HeroFrameShape; label: string }[] = [
  { id: 'circle', label: 'Circle' },
  { id: 'arch', label: 'Royal Arch' },
  { id: 'rounded', label: 'Card' },
  { id: 'portrait-blend', label: 'Free' }
];

const BG_PATTERN_OPTIONS: { id: BgPatternStyle; label: string }[] = [
  { id: 'sunburst', label: 'Sunburst' },
  { id: 'mandala', label: 'Mandala' },
  { id: 'confetti', label: 'Sparkles' },
  { id: 'stripes', label: 'Silk' },
  { id: 'none', label: 'Clean' }
];

const STICKER_CATALOG: { id: EventStickerId; label: string; emoji: string }[] = [
  { id: 'cake', label: 'Cake', emoji: '🎂' },
  { id: 'balloons', label: 'Balloons', emoji: '🎈' },
  { id: 'party-popper', label: 'Party', emoji: '🎉' },
  { id: 'crown', label: 'Crown', emoji: '👑' },
  { id: 'diya', label: 'Diya', emoji: '🪔' },
  { id: 'kalash', label: 'Kalash', emoji: '🏺' },
  { id: 'rings', label: 'Rings', emoji: '💍' },
  { id: 'garland', label: 'Garland', emoji: '💐' },
  { id: 'lotus', label: 'Lotus', emoji: '🪷' },
  { id: 'ribbon-badge', label: 'Badge', emoji: '🏅' }
];

const DEFAULT_TOP_LEADERS: WisherPhotoSlot[] = [
  { id: 'tl-1', name: 'Shri A. Deshmukh', role: 'National Chief', photoUrl: null },
  { id: 'tl-2', name: 'Shri R. Patil', role: 'State President', photoUrl: null },
  { id: 'tl-3', name: 'Smt. S. Joshi', role: 'District Head', photoUrl: null }
];

const DEFAULT_WISHERS: WisherPhotoSlot[] = [
  { id: 'w-1', name: 'Sagar M.', role: 'Ward Sec.', photoUrl: null },
  { id: 'w-2', name: 'Priya K.', role: 'Youth Wing', photoUrl: null },
  { id: 'w-3', name: 'Amit & Team', role: 'Supporters', photoUrl: null }
];

function moveSlot<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(nextIndex, 0, item);
  return copy;
}

export const EditorPage: React.FC<EditorPageProps> = ({
  profile,
  onProfileChange,
  customTemplates
}) => {
  const { templateId } = useParams<{ templateId: string }>();
  const location = useLocation();
  const [presentToast] = useIonToast();

  const canvasRef = useRef<BannerCanvasEditorHandle | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const personInputRef = useRef<HTMLInputElement | null>(null);
  const activePersonTargetRef = useRef<{
    group: 'topLeaders' | 'wishers';
    id: string;
  } | null>(null);

  const template = useMemo(
    () =>
      [...customTemplates, ...TEMPLATES_SEED].find((t) => t.id === templateId) ??
      TEMPLATES_SEED[0],
    [templateId, customTemplates]
  );

  const initialLang = useMemo<BannerLanguage>(() => {
    const queryLang = new URLSearchParams(location.search).get('lang') as BannerLanguage | null;
    if (queryLang && BANNER_LANGUAGES.some((l) => l.code === queryLang)) {
      return queryLang;
    }
    return profile.defaultBannerLanguage;
  }, [location.search, profile.defaultBannerLanguage]);

  const [state, setState] = useState<BannerEditorState>(() => {
    const loc = template.localized[initialLang] ?? template.localized.en;
    return {
      templateId: template.id,
      language: initialLang,
      aspectRatio: '9:16',
      layoutId: template.defaultLayout,
      tone: template.defaultTone,
      headline: loc.headline,
      subHeadline: loc.subHeadline,
      recipientName: loc.recipientPlaceholder,
      recipientRole: loc.recipientRolePlaceholder ?? '',
      wishText: loc.wishText,
      eventMeta: loc.eventDatePlaceholder,
      senderFooter: formatSenderFooter(profile.senderName, profile.city),
      topLeadersHeading: loc.topLeadersHeading ?? 'Senior Leaders',
      wishersHeading: loc.wishersHeading ?? 'Team & Wishers',
      customPalette: null,
      heroFrameShape: template.photoFrameShape,
      bgPattern: template.defaultLayout === 'leader-hierarchy' ? 'sunburst' : 'mandala',
      showCelebrationIcons: true,
      stickers: [],
      fontScaleOffset: 0,
      photoZoomMultiplier: 1,
      photoOriginalUrl: null,
      photoCutoutUrl: null,
      photoFeatheredUrl: null,
      cutoutMode: 'original',
      topLeaders: DEFAULT_TOP_LEADERS,
      wishers: DEFAULT_WISHERS,
      watermarkRemoved: false
    };
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bgProcessing, setBgProcessing] = useState(false);
  const [bgProgress, setBgProgress] = useState(0);
  const [bgTargetLabel, setBgTargetLabel] = useState('');
  const [aiWritingWish, setAiWritingWish] = useState(false);
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [rewardLoading, setRewardLoading] = useState(false);
  const [pendingProLayout, setPendingProLayout] = useState<BannerLayoutId | null>(null);

  const strings = UI_STRINGS[profile.uiLanguage] ?? UI_STRINGS.en;
  const activeLayoutMeta =
    BANNER_LAYOUTS.find((l) => l.id === state.layoutId) ?? BANNER_LAYOUTS[0];
  const selectedSticker =
    state.stickers.find((s) => s.id === selectedStickerId) ?? null;

  useIonViewDidEnter(() => {
    void admobService.showEditorBanner();
    void admobService.preloadExportInterstitial();
    void admobService.preloadRewardedInterstitial();
  });

  useEffect(() => {
    void admobService.showEditorBanner();
    void admobService.preloadExportInterstitial();
    void admobService.preloadRewardedInterstitial();
  }, []);

  useEffect(() => {
    const loc = template.localized[initialLang] ?? template.localized.en;
    setState((prev) => ({
      ...prev,
      templateId: template.id,
      language: initialLang,
      layoutId: template.defaultLayout,
      tone: template.defaultTone,
      headline: loc.headline,
      subHeadline: loc.subHeadline,
      recipientName: loc.recipientPlaceholder,
      recipientRole: loc.recipientRolePlaceholder ?? '',
      wishText: loc.wishText,
      eventMeta: loc.eventDatePlaceholder,
      topLeadersHeading: loc.topLeadersHeading ?? 'Senior Leaders',
      wishersHeading: loc.wishersHeading ?? 'Team & Wishers',
      customPalette: null,
      heroFrameShape: template.photoFrameShape,
      bgPattern: template.defaultLayout === 'leader-hierarchy' ? 'sunburst' : 'mandala',
      senderFooter: formatSenderFooter(profile.senderName, profile.city)
    }));
  }, [template, initialLang, profile.senderName, profile.city]);

  const handleBannerLanguageChange = (nextLang: BannerLanguage) => {
    const loc = template.localized[nextLang] ?? template.localized.en;
    setState((prev) => ({
      ...prev,
      language: nextLang,
      headline: loc.headline,
      subHeadline: loc.subHeadline,
      recipientName: loc.recipientPlaceholder,
      recipientRole: loc.recipientRolePlaceholder ?? prev.recipientRole,
      wishText: loc.wishText,
      eventMeta: loc.eventDatePlaceholder,
      topLeadersHeading: loc.topLeadersHeading ?? prev.topLeadersHeading,
      wishersHeading: loc.wishersHeading ?? prev.wishersHeading
    }));
  };

  const handleSelectLayout = (layoutId: BannerLayoutId) => {
    const meta = BANNER_LAYOUTS.find((l) => l.id === layoutId);
    if (meta?.isPro && !profile.unlockedProLayouts) {
      setPendingProLayout(layoutId);
      return;
    }
    setState((prev) => ({ ...prev, layoutId }));
  };

  const handleUnlockProLayouts = async () => {
    const targetLayout = pendingProLayout;
    setPendingProLayout(null);
    if (!targetLayout) return;

    let earned = false;
    await admobService.showRewardedInterstitial(() => {
      earned = true;
    });

    if (earned) {
      const updated = await unlockProLayoutsInProfile();
      onProfileChange(updated);
      setState((prev) => ({ ...prev, layoutId: targetLayout }));
      await presentToast({
        message: 'Pro Multi-Photo & Poster layouts unlocked!',
        duration: 2000,
        color: 'success'
      });
    } else {
      await presentToast({
        message: 'Complete the ad to unlock Pro Layouts.',
        duration: 2000,
        color: 'warning'
      });
    }
  };

  const handleShuffleWish = () => {
    const next = getNextWish({
      occasion: template.occasion,
      language: state.language,
      tone: state.tone,
      currentWishText: state.wishText
    });
    setState((prev) => ({
      ...prev,
      wishText: next.text
    }));
  };

  const handleAiPersonalizeWish = async () => {
    if (aiWritingWish) return;
    setAiWritingWish(true);
    try {
      const aiWish = await generatePersonalizedAiWish({
        occasion: template.occasion,
        language: state.language,
        tone: state.tone,
        recipientName: state.recipientName,
        currentWish: state.wishText,
        geminiApiKey: profile.geminiApiKey
      });
      setState((prev) => ({ ...prev, wishText: aiWish }));
    } finally {
      setAiWritingWish(false);
    }
  };

  const handleAiMatchPhotoColors = async () => {
    const src = state.photoCutoutUrl || state.photoOriginalUrl;
    if (!src) return;
    const matched = await extractAiPaletteFromPhoto(src);
    setState((prev) => ({ ...prev, customPalette: matched }));
    await presentToast({
      message: 'AI matched banner colors to your photo!',
      duration: 1800,
      color: 'secondary'
    });
  };

  const handleLoadDemoPhotos = async () => {
    const featheredDemo = await createBottomFeatheredImage(DEMO_HERO_PORTRAIT).catch(
      () => DEMO_HERO_PORTRAIT
    );
    setState((prev) => ({
      ...prev,
      photoOriginalUrl: DEMO_HERO_PORTRAIT,
      photoFeatheredUrl: featheredDemo,
      topLeaders: prev.topLeaders.map((l, idx) => ({
        ...l,
        photoUrl:
          l.photoUrl ?? DEMO_TOP_LEADER_PORTRAITS[idx % DEMO_TOP_LEADER_PORTRAITS.length]
      })),
      wishers: prev.wishers.map((w, idx) => ({
        ...w,
        photoUrl: w.photoUrl ?? DEMO_WISHER_PORTRAITS[idx % DEMO_WISHER_PORTRAITS.length]
      }))
    }));
    await presentToast({
      message: 'Demo portraits loaded! Tap any photo to replace with your own.',
      duration: 2000,
      color: 'secondary'
    });
  };

  const handleAddSticker = (stickerId: EventStickerId, label: string) => {
    const spec = ASPECT_RATIOS[state.aspectRatio];
    const offset = (state.stickers.length % 4) * 24;
    const newId = `stk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setState((prev) => ({
      ...prev,
      stickers: [
        ...prev.stickers,
        {
          id: newId,
          stickerId,
          label,
          x: Math.round(spec.stageWidth * 0.22 + offset),
          y: Math.round(spec.stageHeight * 0.34 + offset),
          scale: 1.25
        }
      ]
    }));
    setSelectedStickerId(newId);
  };

  const handleResizeSticker = (id: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      stickers: prev.stickers.map((s) =>
        s.id === id
          ? { ...s, scale: Math.max(0.4, Math.min(4.0, Number((s.scale + delta).toFixed(2)))) }
          : s
      )
    }));
  };

  const handleRemoveSticker = (id: string) => {
    setState((prev) => ({
      ...prev,
      stickers: prev.stickers.filter((s) => s.id !== id)
    }));
    if (selectedStickerId === id) {
      setSelectedStickerId(null);
    }
  };

  const handleSelectPhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const normalizedDataUrl = await normalizePhotoFile(file, 1200);
      const featheredOriginal = await createBottomFeatheredImage(normalizedDataUrl);

      setState((prev) => ({
        ...prev,
        photoOriginalUrl: normalizedDataUrl,
        photoCutoutUrl: null,
        photoFeatheredUrl:
          template.defaultCutoutMode === 'feathered' ? featheredOriginal : null,
        cutoutMode:
          template.defaultCutoutMode === 'feathered' ? 'feathered' : 'original'
      }));
    } catch (err) {
      await presentToast({
        message: err instanceof Error ? err.message : 'Unable to load selected photo.',
        duration: 2400,
        color: 'danger'
      });
    }
  };

  const handleTapPersonSlot = (group: 'topLeaders' | 'wishers', id: string) => {
    activePersonTargetRef.current = { group, id };
    personInputRef.current?.click();
  };

  const handlePersonFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    const target = activePersonTargetRef.current;
    if (!file || !target) return;

    try {
      const normalized = await normalizePhotoFile(file, 640);
      setState((prev) => ({
        ...prev,
        [target.group]: prev[target.group].map((item) =>
          item.id === target.id ? { ...item, photoUrl: normalized } : item
        )
      }));
    } catch {
      await presentToast({
        message: 'Could not load photo.',
        duration: 2000,
        color: 'danger'
      });
    }
  };

  /**
   * Runs @imgly/background-removal on any Wisher or Senior Leader photo!
   */
  const handleRemovePersonBg = async (
    group: 'topLeaders' | 'wishers',
    person: WisherPhotoSlot
  ) => {
    if (!person.photoUrl || bgProcessing) return;
    setBgProcessing(true);
    setBgTargetLabel(person.name);
    setBgProgress(0.1);

    try {
      const cutout = await removePhotoBackground(person.photoUrl, (info) => {
        setBgProgress(Math.max(0.12, info.progress));
      });
      setState((prev) => ({
        ...prev,
        [group]: prev[group].map((item) =>
          item.id === person.id ? { ...item, photoUrl: cutout } : item
        )
      }));
      await presentToast({
        message: `AI background removed for ${person.name}!`,
        duration: 1800,
        color: 'success'
      });
    } catch (err) {
      console.error('[EditorPage] Wisher BG removal failed:', err);
      await presentToast({
        message: 'BG removal requires first-run WASM model download.',
        duration: 2400,
        color: 'warning'
      });
    } finally {
      setBgProcessing(false);
      setBgProgress(0);
      setBgTargetLabel('');
    }
  };

  const handleAddPersonSlot = (group: 'topLeaders' | 'wishers') => {
    setState((prev) => {
      const list = prev[group];
      if (list.length >= 5) return prev;
      const idx = list.length + 1;
      const newSlot: WisherPhotoSlot =
        group === 'topLeaders'
          ? { id: `tl-${Date.now()}`, name: `Leader ${idx}`, role: 'Senior', photoUrl: null }
          : { id: `w-${Date.now()}`, name: `Member ${idx}`, role: 'Team', photoUrl: null };
      return { ...prev, [group]: [...list, newSlot] };
    });
  };

  const handleRemovePersonSlot = (group: 'topLeaders' | 'wishers', id: string) => {
    setState((prev) => {
      const list = prev[group];
      if (list.length <= 1) return prev;
      return { ...prev, [group]: list.filter((item) => item.id !== id) };
    });
  };

  const handleMovePersonSlot = (
    group: 'topLeaders' | 'wishers',
    index: number,
    direction: -1 | 1
  ) => {
    setState((prev) => ({
      ...prev,
      [group]: moveSlot(prev[group], index, direction)
    }));
  };

  const handleCutoutModeChange = async (nextMode: PhotoCutoutMode) => {
    if (!state.photoOriginalUrl) {
      setState((prev) => ({ ...prev, cutoutMode: nextMode }));
      return;
    }

    if (nextMode === 'original') {
      setState((prev) => ({ ...prev, cutoutMode: 'original' }));
      return;
    }

    if (nextMode === 'ai-cutout') {
      if (state.photoCutoutUrl) {
        setState((prev) => ({ ...prev, cutoutMode: 'ai-cutout' }));
        return;
      }

      setBgProcessing(true);
      setBgTargetLabel('Main Photo');
      setBgProgress(0.08);
      try {
        const cutoutUrl = await removePhotoBackground(state.photoOriginalUrl, (info) => {
          setBgProgress(Math.max(0.1, info.progress));
        });
        const featheredCutout = await createBottomFeatheredImage(cutoutUrl);
        setState((prev) => ({
          ...prev,
          photoCutoutUrl: cutoutUrl,
          photoFeatheredUrl: featheredCutout,
          cutoutMode: 'ai-cutout'
        }));
      } catch (err) {
        console.error('[EditorPage] AI background removal failed:', err);
        await presentToast({
          message:
            'AI background removal needs WASM model download on first run. Showing Original photo.',
          duration: 3000,
          color: 'warning'
        });
      } finally {
        setBgProcessing(false);
        setBgProgress(0);
        setBgTargetLabel('');
      }
      return;
    }

    const baseSrc = state.photoCutoutUrl || state.photoOriginalUrl;
    try {
      const feathered = await createBottomFeatheredImage(baseSrc);
      setState((prev) => ({
        ...prev,
        photoFeatheredUrl: feathered,
        cutoutMode: 'feathered'
      }));
    } catch {
      setState((prev) => ({ ...prev, cutoutMode: 'feathered' }));
    }
  };

  const handleRemoveWatermark = async () => {
    if (state.watermarkRemoved || rewardLoading) return;
    setRewardLoading(true);
    let earned = false;

    await admobService.showRewardedAd(() => {
      earned = true;
    });

    setRewardLoading(false);

    if (earned) {
      setState((prev) => ({ ...prev, watermarkRemoved: true }));
      await presentToast({
        message: strings.watermarkRemoved,
        duration: 2000,
        color: 'success'
      });
    } else {
      await presentToast({
        message: 'Watch the full video ad to remove the watermark.',
        duration: 2200,
        color: 'warning'
      });
    }
  };

  const handleExportAndShare = async () => {
    if (!canvasRef.current || exporting) return;
    setExporting(true);

    try {
      await admobService.showExportInterstitial();
      const dataUrl = await canvasRef.current.exportHighResPng();

      await exportAndShareBanner({
        dataUrl,
        fileNamePrefix: `UtsavCanvas_${template.occasion}_${state.layoutId}`,
        title: state.headline,
        text: `${state.headline} — ${state.senderFooter}`
      });
    } catch (err) {
      await presentToast({
        message: err instanceof Error ? err.message : 'Export failed. Please try again.',
        duration: 2500,
        color: 'danger'
      });
    } finally {
      setExporting(false);
    }
  };

  const renderPersonStripPanel = (
    group: 'topLeaders' | 'wishers',
    title: string,
    items: WisherPhotoSlot[]
  ) => (
    <div className="utsav-wishers-panel">
      <div className="utsav-wishers-panel-head">
        <span>
          <IonIcon icon={peopleOutline} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          {title} ({items.length}/5)
        </span>
        {items.length < 5 && (
          <IonButton
            size="small"
            fill="clear"
            color="secondary"
            onClick={() => handleAddPersonSlot(group)}
          >
            <IonIcon slot="start" icon={addCircleOutline} />
            Add
          </IonButton>
        )}
      </div>
      <div className="utsav-wishers-list">
        {items.map((person, idx) => (
          <div key={person.id} className="utsav-wisher-chip-card">
            <button
              type="button"
              className="utsav-wisher-thumb-btn"
              onClick={() => handleTapPersonSlot(group, person.id)}
            >
              {person.photoUrl ? <img src={person.photoUrl} alt={person.name} /> : <span>+</span>}
            </button>
            <span className="utsav-wisher-name">{person.name}</span>
            {person.role && <span className="utsav-wisher-role">{person.role}</span>}

            {/* AI Background Remover per Wisher / Leader */}
            {person.photoUrl && (
              <button
                type="button"
                className="utsav-wisher-bg-btn"
                disabled={bgProcessing}
                onClick={() => void handleRemovePersonBg(group, person)}
                title="Remove background with AI"
              >
                <IonIcon icon={cutOutline} /> BG
              </button>
            )}

            <div className="utsav-wisher-order-row">
              <button
                type="button"
                className="utsav-order-btn"
                disabled={idx === 0}
                onClick={() => handleMovePersonSlot(group, idx, -1)}
                aria-label="Move Left"
              >
                <IonIcon icon={arrowBackOutline} />
              </button>
              <button
                type="button"
                className="utsav-order-btn"
                disabled={idx === items.length - 1}
                onClick={() => handleMovePersonSlot(group, idx, 1)}
                aria-label="Move Right"
              >
                <IonIcon icon={arrowForwardOutline} />
              </button>
            </div>
            {items.length > 1 && (
              <button
                type="button"
                className="utsav-wisher-remove-btn"
                onClick={() => handleRemovePersonSlot(group, person.id)}
                aria-label={`Remove ${person.name}`}
              >
                <IonIcon icon={closeCircle} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="utsav-header-toolbar">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" text={strings.backToGallery} />
          </IonButtons>
          <IonTitle style={{ fontSize: 15.5 }}>{template.name}</IonTitle>
          <IonButtons slot="end">
            <IonButton
              color="secondary"
              fill="solid"
              size="small"
              onClick={() => void handleExportAndShare()}
              disabled={exporting || bgProcessing}
            >
              {exporting ? (
                <IonSpinner name="crescent" style={{ width: 16, height: 16 }} />
              ) : (
                <>
                  <IonIcon slot="start" icon={shareSocialOutline} />
                  {strings.exportShare}
                </>
              )}
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="utsav-editor-content">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => void handlePhotoFileChange(e)}
        />
        <input
          ref={personInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => void handlePersonFileChange(e)}
        />

        {/* Top Bar: Aspect Ratio + Layout Switcher + Color Theme + Banner Language */}
        <div className="utsav-editor-top-controls">
          <IonSegment
            value={state.aspectRatio}
            onIonChange={(e) =>
              setState((prev) => ({
                ...prev,
                aspectRatio: e.detail.value as AspectRatioKey
              }))
            }
          >
            {(Object.keys(ASPECT_RATIOS) as AspectRatioKey[]).map((key) => (
              <IonSegmentButton key={key} value={key}>
                <IonLabel>{ASPECT_RATIOS[key].shortLabel}</IonLabel>
              </IonSegmentButton>
            ))}
          </IonSegment>

          {/* Layout Picker Strip */}
          <div className="utsav-editor-lang-bar">
            {BANNER_LAYOUTS.map((layoutOpt) => {
              const active = layoutOpt.id === state.layoutId;
              const locked = Boolean(layoutOpt.isPro && !profile.unlockedProLayouts);
              return (
                <IonChip
                  key={layoutOpt.id}
                  color={active ? 'tertiary' : 'medium'}
                  outline={!active}
                  className="utsav-mini-chip"
                  onClick={() => handleSelectLayout(layoutOpt.id)}
                >
                  <IonIcon icon={locked ? lockClosed : gridOutline} />
                  <IonLabel>{layoutOpt.label}</IonLabel>
                </IonChip>
              );
            })}
          </div>

          {/* Color Palette Swatches + Event Icons Toggle + Font Size */}
          <div className="utsav-style-strip">
            <div className="utsav-palette-dots">
              <IonIcon icon={colorPaletteOutline} style={{ color: '#ffd166', fontSize: 16 }} />
              <button
                type="button"
                className={`utsav-swatch-btn ${state.customPalette === null ? 'is-active' : ''}`}
                style={{ background: template.palette.bgGradientMid }}
                title="Default Theme"
                onClick={() => setState((prev) => ({ ...prev, customPalette: null }))}
              />
              {PALETTE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`utsav-swatch-btn ${
                    state.customPalette?.id === preset.id ? 'is-active' : ''
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${preset.bgGradientMid}, ${preset.accentPrimary})`
                  }}
                  title={preset.name}
                  onClick={() => setState((prev) => ({ ...prev, customPalette: preset }))}
                />
              ))}
            </div>

            <div className="utsav-quick-toggles">
              <IonChip
                color={state.showCelebrationIcons ? 'secondary' : 'medium'}
                outline={!state.showCelebrationIcons}
                className="utsav-mini-chip"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    showCelebrationIcons: !prev.showCelebrationIcons
                  }))
                }
              >
                <IonIcon icon={ribbonOutline} />
                <IonLabel>Icons</IonLabel>
              </IonChip>
              <button
                type="button"
                className="utsav-font-btn"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    fontScaleOffset: Math.max(-3, prev.fontScaleOffset - 1)
                  }))
                }
              >
                A-
              </button>
              <button
                type="button"
                className="utsav-font-btn"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    fontScaleOffset: Math.min(4, prev.fontScaleOffset + 1)
                  }))
                }
              >
                A+
              </button>
            </div>
          </div>

          {/* Banner Language Strip */}
          <div className="utsav-editor-lang-bar">
            {BANNER_LANGUAGES.map((lang) => {
              const active = lang.code === state.language;
              return (
                <IonChip
                  key={lang.code}
                  color={active ? 'secondary' : 'medium'}
                  outline={!active}
                  className="utsav-mini-chip"
                  onClick={() => handleBannerLanguageChange(lang.code)}
                >
                  <IonLabel>{lang.nativeLabel}</IonLabel>
                </IonChip>
              );
            })}
          </div>
        </div>

        {/* Live Konva Canvas Stage */}
        <div className="utsav-canvas-area">
          <BannerCanvasEditor
            ref={canvasRef}
            template={template}
            state={state}
            selectedStickerId={selectedStickerId}
            onSelectSticker={setSelectedStickerId}
            onTapPhotoSlot={handleSelectPhotoClick}
            onTapTopLeaderSlot={(id) => handleTapPersonSlot('topLeaders', id)}
            onTapWisherSlot={(id) => handleTapPersonSlot('wishers', id)}
            onStickerMove={(id, x, y) =>
              setState((prev) => ({
                ...prev,
                stickers: prev.stickers.map((s) => (s.id === id ? { ...s, x, y } : s))
              }))
            }
            onStickerScaleChange={(id, scale) =>
              setState((prev) => ({
                ...prev,
                stickers: prev.stickers.map((s) => (s.id === id ? { ...s, scale } : s))
              }))
            }
          />

          {bgProcessing && (
            <div className="utsav-bg-progress">
              <div className="utsav-bg-progress-label">
                {strings.removingBg} {bgTargetLabel ? `(${bgTargetLabel})` : ''} (
                {Math.round(bgProgress * 100)}%)
              </div>
              <IonProgressBar value={bgProgress} color="secondary" />
            </div>
          )}
        </div>

        {/* Main Photo + Demo Photos + AI Color Match + Cutout Controls */}
        <div className="utsav-photo-mode-bar">
          <IonButton
            size="small"
            fill="outline"
            color="light"
            onClick={handleSelectPhotoClick}
            disabled={bgProcessing}
          >
            <IonIcon slot="start" icon={cameraOutline} />
            {activeLayoutMeta.supportsTopLeaders ? 'Your Photo' : strings.selectPhoto}
          </IonButton>

          <IonButton
            size="small"
            fill="solid"
            color="secondary"
            onClick={() => void handleLoadDemoPhotos()}
          >
            <IonIcon slot="start" icon={sparklesOutline} />
            Try Demo Photos
          </IonButton>

          {state.photoOriginalUrl && (
            <>
              <IonButton
                size="small"
                fill="outline"
                color="secondary"
                onClick={() => void handleAiMatchPhotoColors()}
              >
                <IonIcon slot="start" icon={colorPaletteOutline} />
                AI Match Colors
              </IonButton>

              <div className="utsav-cutout-pills">
                <IonChip
                  color={state.cutoutMode === 'original' ? 'secondary' : 'medium'}
                  onClick={() => void handleCutoutModeChange('original')}
                >
                  <IonLabel>{strings.photoModeOriginal}</IonLabel>
                </IonChip>
                <IonChip
                  color={state.cutoutMode === 'ai-cutout' ? 'secondary' : 'medium'}
                  onClick={() => void handleCutoutModeChange('ai-cutout')}
                >
                  <IonIcon icon={sparklesOutline} />
                  <IonLabel>{strings.photoModeAiCutout}</IonLabel>
                </IonChip>
                <IonChip
                  color={state.cutoutMode === 'feathered' ? 'secondary' : 'medium'}
                  onClick={() => void handleCutoutModeChange('feathered')}
                >
                  <IonLabel>{strings.photoModeFeathered}</IonLabel>
                </IonChip>
              </div>

              <div className="utsav-quick-toggles">
                <button
                  type="button"
                  className="utsav-font-btn"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      photoZoomMultiplier: Math.max(0.6, prev.photoZoomMultiplier - 0.1)
                    }))
                  }
                >
                  Zoom -
                </button>
                <button
                  type="button"
                  className="utsav-font-btn"
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      photoZoomMultiplier: Math.min(2.0, prev.photoZoomMultiplier + 0.1)
                    }))
                  }
                >
                  Zoom +
                </button>
                <button
                  type="button"
                  className="utsav-font-btn"
                  onClick={() =>
                    setState((prev) => ({ ...prev, photoZoomMultiplier: 1 }))
                  }
                  title="Reset Photo Zoom"
                >
                  <IonIcon icon={refreshOutline} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Frame Shape & Background Pattern Controls */}
        <div className="utsav-wishers-panel">
          <div className="utsav-editor-lang-bar" style={{ marginBottom: 6 }}>
            {FRAME_SHAPE_OPTIONS.map((f) => (
              <IonChip
                key={f.id}
                color={state.heroFrameShape === f.id ? 'primary' : 'medium'}
                outline={state.heroFrameShape !== f.id}
                className="utsav-mini-chip"
                onClick={() => setState((prev) => ({ ...prev, heroFrameShape: f.id }))}
              >
                <IonLabel>{f.label}</IonLabel>
              </IonChip>
            ))}
          </div>
          <div className="utsav-editor-lang-bar">
            {BG_PATTERN_OPTIONS.map((p) => (
              <IonChip
                key={p.id}
                color={state.bgPattern === p.id ? 'tertiary' : 'medium'}
                outline={state.bgPattern !== p.id}
                className="utsav-mini-chip"
                onClick={() => setState((prev) => ({ ...prev, bgPattern: p.id }))}
              >
                <IonLabel>{p.label}</IonLabel>
              </IonChip>
            ))}
          </div>
        </div>

        {/* Draggable & Resizable Event Stickers Bar */}
        <div className="utsav-wishers-panel">
          <div className="utsav-wishers-panel-head">
            <span>
              <IonIcon icon={happyOutline} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Celebration Stickers (Tap & Drag Corners to Resize)
            </span>
            {state.stickers.length > 0 && (
              <IonButton
                size="small"
                fill="clear"
                color="danger"
                onClick={() => {
                  setState((prev) => ({ ...prev, stickers: [] }));
                  setSelectedStickerId(null);
                }}
              >
                Clear ({state.stickers.length})
              </IonButton>
            )}
          </div>

          {/* Active Sticker Resize Controls */}
          {selectedSticker && (
            <div className="utsav-sticker-resize-bar">
              <span style={{ fontSize: 11.5, color: '#ffe59e', fontWeight: 700 }}>
                Selected: {selectedSticker.label} ({Math.round(selectedSticker.scale * 100)}%)
              </span>
              <div className="utsav-quick-toggles">
                <button
                  type="button"
                  className="utsav-font-btn"
                  onClick={() => handleResizeSticker(selectedSticker.id, -0.2)}
                >
                  Size -
                </button>
                <button
                  type="button"
                  className="utsav-font-btn"
                  onClick={() => handleResizeSticker(selectedSticker.id, 0.2)}
                >
                  Size +
                </button>
                <button
                  type="button"
                  className="utsav-font-btn"
                  style={{ color: '#ff8585', borderColor: '#ff8585' }}
                  onClick={() => handleRemoveSticker(selectedSticker.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          <div className="utsav-editor-lang-bar">
            {STICKER_CATALOG.map((stk) => (
              <IonChip
                key={stk.id}
                color="secondary"
                outline
                className="utsav-mini-chip"
                onClick={() => handleAddSticker(stk.id, stk.label)}
              >
                <IonLabel>
                  {stk.emoji} {stk.label}
                </IonLabel>
              </IonChip>
            ))}
          </div>
        </div>

        {/* Superior Leaders BEFORE You (Top Row) */}
        {activeLayoutMeta.supportsTopLeaders &&
          renderPersonStripPanel(
            'topLeaders',
            'Superior Leaders (Top Row Before You)',
            state.topLeaders
          )}

        {/* Lower Leaders / Team / Wishers AFTER You (Bottom Row) */}
        {activeLayoutMeta.supportsMultiWishers &&
          renderPersonStripPanel(
            'wishers',
            activeLayoutMeta.supportsTopLeaders
              ? 'Lower Leaders & Team (Bottom Row After You)'
              : strings.wishersTitle,
            state.wishers
          )}

        {/* Primary Action Dock */}
        <div className="utsav-editor-action-dock">
          <IonButton
            expand="block"
            color="tertiary"
            onClick={handleShuffleWish}
            className="utsav-dock-btn"
          >
            <IonIcon slot="start" icon={shuffleOutline} />
            {strings.shuffleWish}
          </IonButton>

          <IonButton
            expand="block"
            color="secondary"
            onClick={() => void handleAiPersonalizeWish()}
            disabled={aiWritingWish}
            className="utsav-dock-btn"
          >
            <IonIcon slot="start" icon={sparklesOutline} />
            {aiWritingWish ? 'Writing...' : 'AI Write Wish'}
          </IonButton>

          <IonButton
            expand="block"
            color="primary"
            onClick={() => setDrawerOpen(true)}
            className="utsav-dock-btn"
          >
            <IonIcon slot="start" icon={createOutline} />
            {strings.quickEdit}
          </IonButton>

          <IonButton
            expand="block"
            fill={state.watermarkRemoved ? 'solid' : 'outline'}
            color={state.watermarkRemoved ? 'success' : 'warning'}
            onClick={() => void handleRemoveWatermark()}
            disabled={state.watermarkRemoved || rewardLoading}
            className="utsav-dock-btn"
          >
            <IonIcon slot="start" icon={starOutline} />
            {state.watermarkRemoved
              ? strings.watermarkRemoved
              : strings.removeWatermark}
          </IonButton>
        </div>

        {/* Policy-safe Editor Bottom AdMob Banner */}
        <AdMobBannerSlot placement="editor-bottom" compact />

        {/* Prefilled Quick-Edit Drawer Modal */}
        <IonModal
          isOpen={drawerOpen}
          onDidDismiss={() => setDrawerOpen(false)}
          breakpoints={[0, 0.82, 0.96]}
          initialBreakpoint={0.82}
        >
          <IonHeader>
            <IonToolbar color="primary">
              <IonTitle>{strings.quickEdit}</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setDrawerOpen(false)}>Done</IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <IonList inset>
              <IonItem>
                <IonLabel position="stacked">{strings.headline}</IonLabel>
                <IonInput
                  value={state.headline}
                  onIonInput={(e) =>
                    setState((prev) => ({
                      ...prev,
                      headline: String(e.detail.value ?? '')
                    }))
                  }
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">{strings.recipientName}</IonLabel>
                <IonInput
                  value={state.recipientName}
                  onIonInput={(e) =>
                    setState((prev) => ({
                      ...prev,
                      recipientName: String(e.detail.value ?? '')
                    }))
                  }
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">Designation / Role (Optional)</IonLabel>
                <IonInput
                  value={state.recipientRole}
                  placeholder="e.g. District Secretary / Birthday Star"
                  onIonInput={(e) =>
                    setState((prev) => ({
                      ...prev,
                      recipientRole: String(e.detail.value ?? '')
                    }))
                  }
                />
              </IonItem>

              <IonItem>
                <IonLabel>Wish Tone</IonLabel>
                <IonSelect
                  value={state.tone}
                  interface="popover"
                  onIonChange={(e) =>
                    setState((prev) => ({ ...prev, tone: e.detail.value as WishTone }))
                  }
                >
                  {TONE_OPTIONS.map((t) => (
                    <IonSelectOption key={t.value} value={t.value}>
                      {t.label}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">{strings.wishText}</IonLabel>
                <IonTextarea
                  rows={3}
                  autoGrow
                  value={state.wishText}
                  onIonInput={(e) =>
                    setState((prev) => ({
                      ...prev,
                      wishText: String(e.detail.value ?? '')
                    }))
                  }
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">{strings.eventDateVenue}</IonLabel>
                <IonInput
                  value={state.eventMeta}
                  onIonInput={(e) =>
                    setState((prev) => ({
                      ...prev,
                      eventMeta: String(e.detail.value ?? '')
                    }))
                  }
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">{strings.senderFooter}</IonLabel>
                <IonInput
                  value={state.senderFooter}
                  onIonInput={(e) =>
                    setState((prev) => ({
                      ...prev,
                      senderFooter: String(e.detail.value ?? '')
                    }))
                  }
                />
              </IonItem>

              {activeLayoutMeta.supportsTopLeaders && (
                <>
                  <IonItem>
                    <IonLabel position="stacked">Top Leaders Heading</IonLabel>
                    <IonInput
                      value={state.topLeadersHeading}
                      onIonInput={(e) =>
                        setState((prev) => ({
                          ...prev,
                          topLeadersHeading: String(e.detail.value ?? '')
                        }))
                      }
                    />
                  </IonItem>
                  {state.topLeaders.map((leader, idx) => (
                    <IonItem key={leader.id}>
                      <IonLabel position="stacked">
                        Senior Leader #{idx + 1} (Name & Role)
                      </IonLabel>
                      <IonInput
                        value={leader.name}
                        placeholder="Name"
                        onIonInput={(e) => {
                          const val = String(e.detail.value ?? '');
                          setState((prev) => ({
                            ...prev,
                            topLeaders: prev.topLeaders.map((item) =>
                              item.id === leader.id ? { ...item, name: val } : item
                            )
                          }));
                        }}
                      />
                      <IonInput
                        value={leader.role ?? ''}
                        placeholder="Designation (e.g. President)"
                        onIonInput={(e) => {
                          const val = String(e.detail.value ?? '');
                          setState((prev) => ({
                            ...prev,
                            topLeaders: prev.topLeaders.map((item) =>
                              item.id === leader.id ? { ...item, role: val } : item
                            )
                          }));
                        }}
                      />
                    </IonItem>
                  ))}
                </>
              )}

              {activeLayoutMeta.supportsMultiWishers && (
                <>
                  <IonItem>
                    <IonLabel position="stacked">Bottom Team / Wishers Heading</IonLabel>
                    <IonInput
                      value={state.wishersHeading}
                      onIonInput={(e) =>
                        setState((prev) => ({
                          ...prev,
                          wishersHeading: String(e.detail.value ?? '')
                        }))
                      }
                    />
                  </IonItem>

                  {state.wishers.map((w, idx) => (
                    <IonItem key={w.id}>
                      <IonLabel position="stacked">
                        {activeLayoutMeta.supportsTopLeaders ? 'Team / Junior' : 'Wisher'} #{idx + 1}
                      </IonLabel>
                      <IonInput
                        value={w.name}
                        placeholder="Name"
                        onIonInput={(e) => {
                          const val = String(e.detail.value ?? '');
                          setState((prev) => ({
                            ...prev,
                            wishers: prev.wishers.map((item) =>
                              item.id === w.id ? { ...item, name: val } : item
                            )
                          }));
                        }}
                      />
                      <IonInput
                        value={w.role ?? ''}
                        placeholder="Role (Optional)"
                        onIonInput={(e) => {
                          const val = String(e.detail.value ?? '');
                          setState((prev) => ({
                            ...prev,
                            wishers: prev.wishers.map((item) =>
                              item.id === w.id ? { ...item, role: val } : item
                            )
                          }));
                        }}
                      />
                    </IonItem>
                  ))}
                </>
              )}
            </IonList>

            <div className="ion-padding-top" style={{ display: 'flex', gap: 8 }}>
              <IonButton
                expand="block"
                color="tertiary"
                onClick={handleShuffleWish}
                style={{ flex: 1 }}
              >
                <IonIcon slot="start" icon={shuffleOutline} />
                {strings.shuffleWish}
              </IonButton>
              <IonButton
                expand="block"
                color="secondary"
                onClick={() => void handleAiPersonalizeWish()}
                disabled={aiWritingWish}
                style={{ flex: 1 }}
              >
                <IonIcon slot="start" icon={sparklesOutline} />
                AI Write Wish
              </IonButton>
            </div>
          </IonContent>
        </IonModal>

        <IonAlert
          isOpen={Boolean(pendingProLayout)}
          header="Unlock Pro Layouts"
          message="Watch a quick Rewarded Interstitial Ad to unlock Photo Collage & Grand Poster multi-wisher layouts permanently."
          onDidDismiss={() => setPendingProLayout(null)}
          buttons={[
            { text: strings.cancel, role: 'cancel' },
            {
              text: 'Unlock with Ad',
              handler: () => {
                void handleUnlockProLayouts();
              }
            }
          ]}
        />
      </IonContent>
    </IonPage>
  );
};
