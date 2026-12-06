import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import type { BannerLanguage, UiLanguage, UserProfile } from '../types/banner';
import {
  BANNER_LANGUAGES,
  UI_LANGUAGE_OPTIONS,
  UI_STRINGS
} from '../i18n/uiStrings';

interface QuickProfileModalProps {
  isOpen: boolean;
  profile: UserProfile;
  onDismiss: () => void;
  onSave: (updated: UserProfile) => Promise<void> | void;
}

export const QuickProfileModal: React.FC<QuickProfileModalProps> = ({
  isOpen,
  profile,
  onDismiss,
  onSave
}) => {
  const [senderName, setSenderName] = useState(profile.senderName);
  const [city, setCity] = useState(profile.city);
  const [uiLanguage, setUiLanguage] = useState<UiLanguage>(profile.uiLanguage);
  const [defaultBannerLanguage, setDefaultBannerLanguage] = useState<BannerLanguage>(
    profile.defaultBannerLanguage
  );
  const [geminiApiKey, setGeminiApiKey] = useState(profile.geminiApiKey ?? '');

  useEffect(() => {
    if (isOpen) {
      setSenderName(profile.senderName);
      setCity(profile.city);
      setUiLanguage(profile.uiLanguage);
      setDefaultBannerLanguage(profile.defaultBannerLanguage);
      setGeminiApiKey(profile.geminiApiKey ?? '');
    }
  }, [isOpen, profile]);

  const strings = UI_STRINGS[uiLanguage] ?? UI_STRINGS.en;

  const handleSave = async () => {
    await onSave({
      ...profile,
      senderName: senderName.trim() || 'From: The Kulkarni Family',
      city: city.trim(),
      uiLanguage,
      defaultBannerLanguage,
      geminiApiKey: geminiApiKey.trim()
    });
    onDismiss();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onDismiss}>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>{strings.senderProfile}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onDismiss}>{strings.cancel}</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <p style={{ color: 'var(--ion-color-medium)', fontSize: 14, marginTop: 4 }}>
          Saved locally via Capacitor Preferences. Every template auto-fills your sender footer
          so you can share banners in under 10 seconds.
        </p>
        <IonList inset>
          <IonItem>
            <IonLabel position="stacked">{strings.senderFooter}</IonLabel>
            <IonInput
              value={senderName}
              placeholder={strings.senderPlaceholder}
              onIonInput={(e) => setSenderName(String(e.detail.value ?? ''))}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">City / Town</IonLabel>
            <IonInput
              value={city}
              placeholder={strings.cityPlaceholder}
              onIonInput={(e) => setCity(String(e.detail.value ?? ''))}
            />
          </IonItem>

          <IonItem>
            <IonLabel>{strings.uiLangLabel}</IonLabel>
            <IonSelect
              value={uiLanguage}
              interface="popover"
              onIonChange={(e) => setUiLanguage(e.detail.value as UiLanguage)}
            >
              {UI_LANGUAGE_OPTIONS.map((opt) => (
                <IonSelectOption key={opt.code} value={opt.code}>
                  {opt.label}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonLabel>{strings.bannerLangLabel}</IonLabel>
            <IonSelect
              value={defaultBannerLanguage}
              interface="popover"
              onIonChange={(e) => setDefaultBannerLanguage(e.detail.value as BannerLanguage)}
            >
              {BANNER_LANGUAGES.map((lang) => (
                <IonSelectOption key={lang.code} value={lang.code}>
                  {lang.nativeLabel} ({lang.englishLabel})
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Gemini API Key (Optional for Cloud AI)</IonLabel>
            <IonInput
              type="password"
              value={geminiApiKey}
              placeholder="Optional — on-device AI works without key"
              onIonInput={(e) => setGeminiApiKey(String(e.detail.value ?? ''))}
            />
          </IonItem>
        </IonList>

        <div className="ion-padding-top">
          <IonButton expand="block" color="secondary" onClick={handleSave}>
            {strings.saveProfile}
          </IonButton>
        </div>
      </IonContent>
    </IonModal>
  );
};
