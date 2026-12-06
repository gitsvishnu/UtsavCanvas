import React, { useEffect, useState } from 'react';
import { IonBadge, IonIcon } from '@ionic/react';
import { megaphoneOutline } from 'ionicons/icons';
import {
  ADMOB_AD_UNITS,
  admobService,
  type AdMobRuntimeState
} from '../services/admobService';

interface AdMobBannerSlotProps {
  placement: 'gallery-inline' | 'gallery-bottom' | 'editor-bottom';
  compact?: boolean;
}

/**
 * Policy-safe AdMob Banner slot:
 * - On native Android/iOS, reserves dynamic Adaptive Banner height (`--utsav-ad-offset`)
 *   updated by BannerAdPluginEvents.SizeChanged so native overlays never cover buttons.
 * - On web/browser preview, renders a Google AdMob preview strip showing active unit ID & mode.
 */
export const AdMobBannerSlot: React.FC<AdMobBannerSlotProps> = ({
  placement,
  compact = false
}) => {
  const [adState, setAdState] = useState<AdMobRuntimeState>(() => admobService.getState());

  useEffect(() => {
    return admobService.subscribe(setAdState);
  }, []);

  if (adState.isNative && placement !== 'gallery-inline') {
    return (
      <div
        style={{ height: 'var(--utsav-ad-offset, 60px)', width: '100%' }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`utsav-admob-slot ${compact ? 'is-compact' : ''} ${
        placement === 'gallery-inline' ? 'is-inline-card' : 'is-docked-banner'
      }`}
    >
      <div className="utsav-admob-left">
        <IonBadge color="warning" className="utsav-ad-tag">
          Ad
        </IonBadge>
        <div className="utsav-admob-text">
          <div className="utsav-admob-title">
            {placement === 'gallery-inline'
              ? 'AdMob Sponsored • Festive Print & Frame Studio'
              : `Google AdMob Adaptive Banner (${adState.isTesting ? 'Test' : 'Live'})`}
          </div>
          <div className="utsav-admob-sub">
            Unit: {ADMOB_AD_UNITS.android.banner} • {adState.lastAdEvent}
          </div>
        </div>
      </div>
      <IonIcon icon={megaphoneOutline} className="utsav-admob-icon" />
    </div>
  );
};
