import React, { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTextarea,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { sparklesOutline } from 'ionicons/icons';
import { BANNER_LANGUAGES, UI_STRINGS } from '../i18n/uiStrings';
import { generateAiCustomTemplate } from '../services/aiTemplateService';
import {
  BANNER_LAYOUTS,
  type BannerLanguage,
  type BannerLayoutId,
  type BannerTemplate,
  type OccasionCategory,
  type UserProfile,
  type WishTone
} from '../types/banner';

interface CustomTemplateModalProps {
  isOpen: boolean;
  profile: UserProfile;
  defaultLanguage: BannerLanguage;
  onDismiss: () => void;
  onCreated: (template: BannerTemplate) => Promise<void> | void;
}

const PROMPT_STARTERS = [
  'Grand Leader Birthday flex banner with saffron royal look and senior leaders',
  'Warm Marathi Birthday banner with multiple wisher photos',
  'Royal Paithani Wedding Save The Date with marigold flowers',
  'Vibrant Diwali festival greeting in Gujarati with glowing diyas',
  'Peaceful Bhavpurna Shradhanjali ivory tribute card'
];

export const CustomTemplateModal: React.FC<CustomTemplateModalProps> = ({
  isOpen,
  profile,
  defaultLanguage,
  onDismiss,
  onCreated
}) => {
  const [promptText, setPromptText] = useState('');
  const [occasion, setOccasion] = useState<OccasionCategory>('BIRTHDAY');
  const [language, setLanguage] = useState<BannerLanguage>(defaultLanguage);
  const [tone, setTone] = useState<WishTone>('warm');
  const [layoutHint, setLayoutHint] = useState<'auto' | BannerLayoutId>('auto');
  const [generating, setGenerating] = useState(false);

  const strings = UI_STRINGS[profile.uiLanguage] ?? UI_STRINGS.en;

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const result = await generateAiCustomTemplate({
        promptText: promptText.trim() || `${occasion} celebration banner`,
        occasion,
        language,
        tone,
        layoutHint: layoutHint === 'auto' ? undefined : layoutHint,
        geminiApiKey: profile.geminiApiKey
      });
      await onCreated(result.template);
      setPromptText('');
      onDismiss();
    } finally {
      setGenerating(false);
    }
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onDismiss}>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>✨ AI Custom Template Studio</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onDismiss}>{strings.cancel}</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <p style={{ color: 'var(--ion-color-medium)', fontSize: 13.5, marginTop: 4 }}>
          Describe the banner you want (event, colors, leader hierarchy, or style). Our AI
          composer creates a ready-to-edit custom template in seconds.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
          {PROMPT_STARTERS.map((starter) => (
            <IonChip
              key={starter}
              color="secondary"
              outline
              onClick={() => setPromptText(starter)}
              style={{ fontSize: 11.5 }}
            >
              <IonLabel>{starter.slice(0, 38)}...</IonLabel>
            </IonChip>
          ))}
        </div>

        <IonList inset>
          <IonItem>
            <IonLabel position="stacked">Describe Your Custom Template</IonLabel>
            <IonTextarea
              rows={3}
              autoGrow
              value={promptText}
              placeholder="e.g. Saffron leader birthday banner with senior leaders on top and team at bottom"
              onIonInput={(e) => setPromptText(String(e.detail.value ?? ''))}
            />
          </IonItem>

          <IonItem>
            <IonLabel>Occasion</IonLabel>
            <IonSelect
              value={occasion}
              interface="popover"
              onIonChange={(e) => setOccasion(e.detail.value as OccasionCategory)}
            >
              {(Object.keys(strings.occasions) as OccasionCategory[]).map((occ) => (
                <IonSelectOption key={occ} value={occ}>
                  {strings.occasions[occ]}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonLabel>{strings.bannerLangLabel}</IonLabel>
            <IonSelect
              value={language}
              interface="popover"
              onIonChange={(e) => setLanguage(e.detail.value as BannerLanguage)}
            >
              {BANNER_LANGUAGES.map((lang) => (
                <IonSelectOption key={lang.code} value={lang.code}>
                  {lang.nativeLabel} ({lang.englishLabel})
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonLabel>Tone</IonLabel>
            <IonSelect
              value={tone}
              interface="popover"
              onIonChange={(e) => setTone(e.detail.value as WishTone)}
            >
              <IonSelectOption value="warm">Warm</IonSelectOption>
              <IonSelectOption value="traditional">Traditional</IonSelectOption>
              <IonSelectOption value="poetic">Poetic</IonSelectOption>
              <IonSelectOption value="funny">Funny</IonSelectOption>
              <IonSelectOption value="respectful">Respectful</IonSelectOption>
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonLabel>{strings.layoutLabel}</IonLabel>
            <IonSelect
              value={layoutHint}
              interface="popover"
              onIonChange={(e) => setLayoutHint(e.detail.value as 'auto' | BannerLayoutId)}
            >
              <IonSelectOption value="auto">✨ Let AI Choose Best Layout</IonSelectOption>
              {BANNER_LAYOUTS.map((l) => (
                <IonSelectOption key={l.id} value={l.id}>
                  {l.label}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
        </IonList>

        <div className="ion-padding-top">
          <IonButton
            expand="block"
            color="secondary"
            onClick={() => void handleGenerate()}
            disabled={generating}
          >
            {generating ? (
              <IonSpinner name="crescent" />
            ) : (
              <>
                <IonIcon slot="start" icon={sparklesOutline} />
                Generate Custom Template with AI
              </>
            )}
          </IonButton>
        </div>
      </IonContent>
    </IonModal>
  );
};
