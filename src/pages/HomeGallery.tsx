import React, { useMemo, useState } from 'react';
import {
  IonAlert,
  IonBadge,
  IonButton,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonLabel,
  IonPage,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonToolbar,
  useIonToast,
  useIonViewDidEnter
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import {
  imagesOutline,
  languageOutline,
  lockClosed,
  lockOpen,
  peopleOutline,
  personCircleOutline,
  sparkles,
  sparklesOutline,
  trashOutline
} from 'ionicons/icons';
import { TEMPLATES_SEED } from '../data/templatesSeed';
import {
  BANNER_LANGUAGES,
  UI_LANGUAGE_OPTIONS,
  UI_STRINGS,
  getBannerLanguageMeta
} from '../i18n/uiStrings';
import { admobService } from '../services/admobService';
import {
  deleteCustomTemplate,
  formatSenderFooter,
  saveCustomTemplate,
  saveUserProfile,
  unlockVipTemplateInProfile
} from '../services/preferencesService';
import {
  BANNER_LAYOUTS,
  type BannerLanguage,
  type BannerTemplate,
  type OccasionCategory,
  type UiLanguage,
  type UserProfile
} from '../types/banner';
import { QuickProfileModal } from '../components/QuickProfileModal';
import { CustomTemplateModal } from '../components/CustomTemplateModal';
import { AdMobBannerSlot } from '../components/AdMobBannerSlot';

interface HomeGalleryProps {
  profile: UserProfile;
  onProfileChange: (updated: UserProfile) => void;
  customTemplates: BannerTemplate[];
  onCustomTemplatesChange: (updated: BannerTemplate[]) => void;
}

type GalleryFilter = 'ALL' | 'HIERARCHY' | OccasionCategory;

const OCCASION_FILTERS: GalleryFilter[] = [
  'ALL',
  'HIERARCHY',
  'BIRTHDAY',
  'WEDDING',
  'ANNIVERSARY',
  'MILESTONE',
  'FESTIVAL',
  'TRIBUTE'
];

function getEventIconBadge(occasion: OccasionCategory, isHierarchy: boolean): string {
  if (isHierarchy) return '🏛️';
  switch (occasion) {
    case 'BIRTHDAY':
      return '🎂';
    case 'WEDDING':
      return '💍';
    case 'ANNIVERSARY':
      return '🥂';
    case 'MILESTONE':
      return '🏡';
    case 'FESTIVAL':
      return '🪔';
    case 'TRIBUTE':
    default:
      return '🕯️';
  }
}

export const HomeGallery: React.FC<HomeGalleryProps> = ({
  profile,
  onProfileChange,
  customTemplates,
  onCustomTemplatesChange
}) => {
  const history = useHistory();
  const [presentToast] = useIonToast();

  const [selectedFilter, setSelectedFilter] = useState<GalleryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [bannerLanguage, setBannerLanguage] = useState<BannerLanguage>(
    profile.defaultBannerLanguage
  );
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [customStudioOpen, setCustomStudioOpen] = useState(false);
  const [pendingVipTemplate, setPendingVipTemplate] = useState<BannerTemplate | null>(null);
  const [unlockingVip, setUnlockingVip] = useState(false);

  const strings = UI_STRINGS[profile.uiLanguage] ?? UI_STRINGS.en;
  const activeBannerLangMeta = getBannerLanguageMeta(bannerLanguage);

  useIonViewDidEnter(() => {
    void admobService.showBottomBanner('gallery');
  });

  const allTemplates = useMemo(
    () => [...customTemplates, ...TEMPLATES_SEED],
    [customTemplates]
  );

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTemplates.filter((t) => {
      if (selectedFilter === 'HIERARCHY') {
        if (t.defaultLayout !== 'leader-hierarchy' && t.defaultLayout !== 'wishers-strip') {
          return false;
        }
      } else if (selectedFilter !== 'ALL' && t.occasion !== selectedFilter) {
        return false;
      }
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.subOccasion.toLowerCase().includes(q) ||
        t.occasion.toLowerCase().includes(q)
      );
    });
  }, [allTemplates, selectedFilter, searchQuery]);

  const topTemplates = useMemo(() => filteredTemplates.slice(0, 4), [filteredTemplates]);
  const remainingTemplates = useMemo(() => filteredTemplates.slice(4), [filteredTemplates]);

  const handleUiLanguageChange = async (nextUi: UiLanguage) => {
    const updated: UserProfile = { ...profile, uiLanguage: nextUi };
    onProfileChange(updated);
    await saveUserProfile(updated);
  };

  const handleBannerLanguageChange = async (nextLang: BannerLanguage) => {
    setBannerLanguage(nextLang);
    const updated: UserProfile = { ...profile, defaultBannerLanguage: nextLang };
    onProfileChange(updated);
    await saveUserProfile(updated);
  };

  const openEditorForTemplate = (template: BannerTemplate) => {
    history.push(`/editor/${template.id}?lang=${bannerLanguage}`);
  };

  const handleTemplateTap = (template: BannerTemplate) => {
    const isUnlocked = !template.isVip || profile.unlockedTemplateIds.includes(template.id);
    if (isUnlocked) {
      openEditorForTemplate(template);
      return;
    }
    setPendingVipTemplate(template);
  };

  const handleDeleteCustom = async (e: React.MouseEvent, templateId: string) => {
    e.stopPropagation();
    const updated = await deleteCustomTemplate(templateId);
    onCustomTemplatesChange(updated);
  };

  const handleConfirmUnlockVip = async () => {
    const target = pendingVipTemplate;
    setPendingVipTemplate(null);
    if (!target) return;

    setUnlockingVip(true);
    let earned = false;

    await admobService.showRewardedAd(() => {
      earned = true;
    });

    setUnlockingVip(false);

    if (earned) {
      const updated = await unlockVipTemplateInProfile(target.id);
      onProfileChange(updated);
      await presentToast({
        message: `${target.name} unlocked!`,
        duration: 1800,
        color: 'success'
      });
      openEditorForTemplate(target);
    } else {
      await presentToast({
        message: 'Complete the video ad to unlock this VIP template.',
        duration: 2200,
        color: 'warning'
      });
    }
  };

  const renderTemplateCard = (tpl: BannerTemplate) => {
    const loc = tpl.localized[bannerLanguage] ?? tpl.localized.en;
    const isUnlocked = !tpl.isVip || profile.unlockedTemplateIds.includes(tpl.id);
    const layoutMeta = BANNER_LAYOUTS.find((l) => l.id === tpl.defaultLayout);
    const isHierarchy = tpl.defaultLayout === 'leader-hierarchy';
    const isCustomAi = tpl.id.startsWith('custom-ai-');
    const eventEmoji = getEventIconBadge(tpl.occasion, isHierarchy);

    return (
      <div key={tpl.id} className="utsav-template-card-wrap">
        <button
          type="button"
          className="utsav-template-card"
          onClick={() => handleTemplateTap(tpl)}
          disabled={unlockingVip}
        >
          <div
            className="utsav-card-preview"
            style={{
              background: `linear-gradient(155deg, ${tpl.palette.bgGradientStart}, ${tpl.palette.bgGradientMid}, ${tpl.palette.bgGradientEnd})`,
              borderColor: tpl.palette.frameStrokeColor
            }}
          >
            <div className="utsav-card-top-row">
              <span
                className="utsav-card-occasion-pill"
                style={{
                  backgroundColor: tpl.palette.badgeBgColor,
                  color: tpl.palette.badgeTextColor
                }}
              >
                {eventEmoji} {strings.occasions[tpl.occasion]}
              </span>
              {isCustomAi ? (
                <IonBadge color="tertiary">AI</IonBadge>
              ) : (
                tpl.isVip && (
                  <IonBadge color={isUnlocked ? 'success' : 'warning'}>
                    <IonIcon
                      icon={isUnlocked ? lockOpen : lockClosed}
                      style={{ marginRight: 3, verticalAlign: 'middle' }}
                    />
                    {strings.vipBadge}
                  </IonBadge>
                )
              )}
            </div>

            {layoutMeta?.supportsTopLeaders && (
              <div className="utsav-card-mini-avatars" title="Senior Leaders Row">
                <span />
                <span />
                <span />
              </div>
            )}

            <div
              className="utsav-card-headline"
              style={{
                color: tpl.palette.headlineColor,
                fontFamily:
                  tpl.headlineFontByLang[bannerLanguage] ?? activeBannerLangMeta.headlineFont
              }}
            >
              {loc.headline}
            </div>

            <div
              className="utsav-card-photo-badge"
              style={{ borderColor: tpl.palette.frameStrokeColor }}
            >
              <span>{isHierarchy ? 'YOU' : '+ Photo'}</span>
            </div>

            {layoutMeta?.supportsMultiWishers && (
              <div className="utsav-card-wishers-dots">
                <IonIcon icon={layoutMeta.supportsTopLeaders ? peopleOutline : imagesOutline} />
                <span>
                  {layoutMeta.supportsTopLeaders
                    ? 'Seniors → You → Team'
                    : 'Multi-Wishers'}
                </span>
              </div>
            )}

            <div
              className="utsav-card-recipient"
              style={{ color: tpl.palette.accentPrimary }}
            >
              {loc.recipientPlaceholder}
            </div>

            <div
              className="utsav-card-footer"
              style={{
                backgroundColor: tpl.palette.footerBgColor,
                color: tpl.palette.footerTextColor
              }}
            >
              {profile.senderName}
            </div>
          </div>

          <div className="utsav-card-meta">
            <div className="utsav-card-title">{tpl.name}</div>
            <div className="utsav-card-sub">
              {tpl.subOccasion} • {layoutMeta?.label}
            </div>
          </div>
        </button>

        {isCustomAi && (
          <button
            type="button"
            className="utsav-custom-delete-btn"
            onClick={(e) => void handleDeleteCustom(e, tpl.id)}
            aria-label="Delete custom template"
          >
            <IonIcon icon={trashOutline} />
          </button>
        )}
      </div>
    );
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="utsav-header-toolbar">
          <div className="utsav-topbar">
            <div>
              <div className="utsav-brand-row">
                <IonIcon icon={sparkles} className="utsav-brand-icon" />
                <span className="utsav-brand-title">{strings.appName}</span>
              </div>
              <p className="utsav-brand-subtitle">{strings.tagline}</p>
            </div>

            <div className="utsav-topbar-actions">
              <div className="utsav-ui-lang-pill">
                <IonIcon icon={languageOutline} />
                <IonSelect
                  aria-label={strings.uiLangLabel}
                  interface="popover"
                  value={profile.uiLanguage}
                  onIonChange={(e) => void handleUiLanguageChange(e.detail.value as UiLanguage)}
                >
                  {UI_LANGUAGE_OPTIONS.map((opt) => (
                    <IonSelectOption key={opt.code} value={opt.code}>
                      {opt.label}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </div>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="utsav-gallery-content">
        {/* Quick Sender Profile Strip */}
        <div className="utsav-profile-strip" onClick={() => setProfileModalOpen(true)}>
          <div className="utsav-profile-left">
            <IonIcon icon={personCircleOutline} className="utsav-profile-avatar" />
            <div>
              <div className="utsav-profile-label">{strings.senderProfile}</div>
              <div className="utsav-profile-value">
                {formatSenderFooter(profile.senderName, profile.city)}
              </div>
            </div>
          </div>
          <IonButton fill="clear" size="small" color="light">
            {strings.editProfile}
          </IonButton>
        </div>

        {/* AI Custom Template Studio Banner CTA */}
        <div className="utsav-ai-studio-cta" onClick={() => setCustomStudioOpen(true)}>
          <div>
            <div className="utsav-ai-cta-title">
              <IonIcon icon={sparklesOutline} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              AI Custom Template Studio
            </div>
            <div className="utsav-ai-cta-sub">
              Describe your event, hierarchy, or theme — AI generates a custom banner template
            </div>
          </div>
          <IonButton size="small" color="secondary">
            Create
          </IonButton>
        </div>

        {/* Search Events & Designs */}
        <div style={{ padding: '0 8px' }}>
          <IonSearchbar
            value={searchQuery}
            debounce={150}
            placeholder="Search Leader Hierarchy, Birthday Wishers, Diwali, Haldi..."
            onIonInput={(e) => setSearchQuery(String(e.detail.value ?? ''))}
            className="utsav-searchbar"
          />
        </div>

        {/* Banner Content Language Switcher */}
        <div className="utsav-section-block">
          <div className="utsav-section-header">
            <span>{strings.bannerLangLabel}</span>
            <span className="utsav-section-hint">{activeBannerLangMeta.nativeLabel}</span>
          </div>
          <div className="utsav-scroll-row">
            {BANNER_LANGUAGES.map((lang) => {
              const active = lang.code === bannerLanguage;
              return (
                <IonChip
                  key={lang.code}
                  color={active ? 'secondary' : 'medium'}
                  outline={!active}
                  className={`utsav-lang-chip ${active ? 'is-active' : ''}`}
                  onClick={() => void handleBannerLanguageChange(lang.code)}
                >
                  <IonLabel>{lang.nativeLabel}</IonLabel>
                </IonChip>
              );
            })}
          </div>
        </div>

        {/* Occasion Categories + Party Hierarchy Filter */}
        <div className="utsav-section-block">
          <div className="utsav-scroll-row">
            {OCCASION_FILTERS.map((cat) => {
              const active = selectedFilter === cat;
              const label =
                cat === 'ALL'
                  ? strings.allOccasions
                  : cat === 'HIERARCHY'
                    ? '🏛️ Leader / Multi-Photo'
                    : strings.occasions[cat];
              return (
                <IonChip
                  key={cat}
                  color={active ? 'primary' : 'medium'}
                  outline={!active}
                  className={`utsav-occasion-chip ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedFilter(cat)}
                >
                  <IonLabel>{label}</IonLabel>
                </IonChip>
              );
            })}
          </div>
        </div>

        <p className="utsav-gallery-hint">
          {strings.createInTenSec} ({filteredTemplates.length} designs)
        </p>

        <div className="utsav-template-grid">
          {topTemplates.map((tpl) => renderTemplateCard(tpl))}
        </div>

        {remainingTemplates.length > 0 && (
          <div style={{ padding: '4px 14px 12px' }}>
            <AdMobBannerSlot placement="gallery-inline" />
          </div>
        )}

        {remainingTemplates.length > 0 && (
          <div className="utsav-template-grid">
            {remainingTemplates.map((tpl) => renderTemplateCard(tpl))}
          </div>
        )}

        <AdMobBannerSlot placement="gallery-bottom" />

        <QuickProfileModal
          isOpen={profileModalOpen}
          profile={profile}
          onDismiss={() => setProfileModalOpen(false)}
          onSave={async (updated) => {
            onProfileChange(updated);
            setBannerLanguage(updated.defaultBannerLanguage);
            await saveUserProfile(updated);
          }}
        />

        <CustomTemplateModal
          isOpen={customStudioOpen}
          profile={profile}
          defaultLanguage={bannerLanguage}
          onDismiss={() => setCustomStudioOpen(false)}
          onCreated={async (createdTemplate) => {
            const updatedList = await saveCustomTemplate(createdTemplate);
            onCustomTemplatesChange(updatedList);
            await presentToast({
              message: `Custom AI template "${createdTemplate.name}" created!`,
              duration: 2000,
              color: 'success'
            });
            openEditorForTemplate(createdTemplate);
          }}
        />

        <IonAlert
          isOpen={Boolean(pendingVipTemplate)}
          header={strings.unlockVipTitle}
          message={strings.unlockVipMessage}
          onDidDismiss={() => setPendingVipTemplate(null)}
          buttons={[
            {
              text: strings.cancel,
              role: 'cancel'
            },
            {
              text: strings.watchAdUnlock,
              handler: () => {
                void handleConfirmUnlockVip();
              }
            }
          ]}
        />
      </IonContent>
    </IonPage>
  );
};
