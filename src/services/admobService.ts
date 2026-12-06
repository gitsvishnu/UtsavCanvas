import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdPluginEvents,
  BannerAdPosition,
  BannerAdSize,
  InterstitialAdPluginEvents,
  RewardAdPluginEvents,
  RewardInterstitialAdPluginEvents,
  type AdMobBannerSize,
  type AdMobRewardInterstitialItem,
  type AdMobRewardItem
} from '@capacitor-community/admob';

/**
 * Dedicated UtsavCanvas AdMob App ID & Ad Unit IDs.
 * Test vs live ad serving is controlled via VITE_ADMOB_TESTING (.env / .env.production).
 */
export const ADMOB_APP_ID = 'ca-app-pub-6099520440961028~8707500611';

export const ADMOB_AD_UNITS = {
  android: {
    banner: 'ca-app-pub-6099520440961028/6342412918',
    interstitial: 'ca-app-pub-6099520440961028/3319442567',
    rewarded: 'ca-app-pub-6099520440961028/8997651364',
    rewardedInterstitial: 'ca-app-pub-6099520440961028/4009048560',
    native: 'ca-app-pub-6099520440961028/2633046856',
    appOpen: 'ca-app-pub-6099520440961028/4433213681'
  },
  ios: {
    banner: 'ca-app-pub-6099520440961028/6342412918',
    interstitial: 'ca-app-pub-6099520440961028/3319442567',
    rewarded: 'ca-app-pub-6099520440961028/8997651364',
    rewardedInterstitial: 'ca-app-pub-6099520440961028/4009048560',
    native: 'ca-app-pub-6099520440961028/2633046856',
    appOpen: 'ca-app-pub-6099520440961028/4433213681'
  }
};

const INTERSTITIAL_COOLDOWN_MS = 180_000; // 180 seconds policy cooldown

export type AdPlacementScreen = 'gallery' | 'editor' | 'none';

export interface AdMobRuntimeState {
  initialized: boolean;
  isNative: boolean;
  isTesting: boolean;
  bannerScreen: AdPlacementScreen;
  interstitialReady: boolean;
  rewardedInterstitialReady: boolean;
  lastAdEvent: string;
}

class AdMobService {
  private static instance: AdMobService | null = null;

  private initialized = false;
  private initPromise: Promise<void> | null = null;
  private bannerSizeListenerRegistered = false;
  private bannerScreen: AdPlacementScreen = 'none';
  private interstitialLoaded = false;
  private interstitialLoading = false;
  private rewardInterstitialLoaded = false;
  private rewardInterstitialLoading = false;
  private lastInterstitialShownAt = 0;
  private lastAdEvent = 'Idle';
  private listeners = new Set<(state: AdMobRuntimeState) => void>();

  private constructor() {}

  public static getInstance(): AdMobService {
    if (!AdMobService.instance) {
      AdMobService.instance = new AdMobService();
    }
    return AdMobService.instance;
  }

  public get isTesting(): boolean {
    return import.meta.env.VITE_ADMOB_TESTING === 'true';
  }

  public getState(): AdMobRuntimeState {
    return {
      initialized: this.initialized,
      isNative: Capacitor.isNativePlatform(),
      isTesting: this.isTesting,
      bannerScreen: this.bannerScreen,
      interstitialReady: this.interstitialLoaded,
      rewardedInterstitialReady: this.rewardInterstitialLoaded,
      lastAdEvent: this.lastAdEvent
    };
  }

  public subscribe(listener: (state: AdMobRuntimeState) => void): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(eventMsg?: string) {
    if (eventMsg) {
      this.lastAdEvent = eventMsg;
    }
    const snapshot = this.getState();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public getAdUnitIds() {
    const platform = Capacitor.getPlatform();
    return platform === 'ios' ? ADMOB_AD_UNITS.ios : ADMOB_AD_UNITS.android;
  }

  /**
   * 1. Request UMP Consent (`requestConsentInfo`), initialize AdMob SDK,
   * and register adaptive banner SizeChanged offset listener.
   */
  public async initialize(): Promise<void> {
    if (this.initialized) return;
    if (this.initPromise) return this.initPromise;

    this.initPromise = (async () => {
      if (!Capacitor.isNativePlatform()) {
        this.initialized = true;
        this.emit(
          this.isTesting ? 'Web Preview (Test Mode)' : 'Web Preview (Prod IDs Ready)'
        );
        return;
      }

      try {
        const consentInfo = await AdMob.requestConsentInfo();
        if (
          consentInfo.isConsentFormAvailable &&
          consentInfo.status === AdmobConsentStatus.REQUIRED
        ) {
          await AdMob.showConsentForm();
        }
      } catch (consentErr) {
        console.warn('[AdMobService] UMP consent check skipped/failed:', consentErr);
      }

      try {
        await AdMob.initialize({
          initializeForTesting: this.isTesting
        });

        if (!this.bannerSizeListenerRegistered) {
          this.bannerSizeListenerRegistered = true;
          await AdMob.addListener(
            BannerAdPluginEvents.SizeChanged,
            (size: AdMobBannerSize) => {
              const height = size?.height && size.height > 0 ? size.height : 0;
              document.documentElement.style.setProperty('--utsav-ad-offset', `${height}px`);
            }
          );
        }

        this.initialized = true;
        this.emit('AdMob SDK Initialized');
      } catch (initErr) {
        console.error('[AdMobService] AdMob.initialize failed:', initErr);
      }
    })();

    return this.initPromise;
  }

  /**
   * 2a. Show Adaptive Bottom Banner on Home/Gallery or Editor.
   */
  public async showBottomBanner(screen: AdPlacementScreen = 'gallery'): Promise<void> {
    await this.initialize();
    this.bannerScreen = screen;

    if (!Capacitor.isNativePlatform()) {
      this.emit(`Adaptive Banner active (${screen})`);
      return;
    }

    try {
      await AdMob.removeBanner();
    } catch {
      // Ignore if no banner is currently attached
    }

    try {
      await AdMob.showBanner({
        adId: this.getAdUnitIds().banner,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0,
        isTesting: this.isTesting
      });
      this.emit(`Native Adaptive Banner shown (${screen})`);
    } catch (err) {
      console.warn('[AdMobService] showBottomBanner error:', err);
    }
  }

  /**
   * 2b. Show Adaptive Banner anchored safely for the Editor screen.
   */
  public async showEditorBanner(): Promise<void> {
    return this.showBottomBanner('editor');
  }

  /**
   * 2c. Remove/hide banner cleanly and reset CSS offset.
   */
  public async hideBanner(): Promise<void> {
    if (this.bannerScreen === 'none') return;
    this.bannerScreen = 'none';
    this.emit('Banner hidden');
    document.documentElement.style.setProperty('--utsav-ad-offset', '0px');

    if (!Capacitor.isNativePlatform()) return;

    try {
      await AdMob.removeBanner();
    } catch {
      try {
        await AdMob.hideBanner();
      } catch (err) {
        console.warn('[AdMobService] hideBanner error:', err);
      }
    }
  }

  /**
   * 3a. Preload Interstitial when entering the Canvas Editor.
   */
  public async preloadExportInterstitial(): Promise<void> {
    await this.initialize();
    if (!Capacitor.isNativePlatform()) {
      this.interstitialLoaded = true;
      this.emit('Interstitial preloaded');
      return;
    }
    if (this.interstitialLoaded || this.interstitialLoading) return;

    this.interstitialLoading = true;
    let loadedHandle: PluginListenerHandle | null = null;
    let failedHandle: PluginListenerHandle | null = null;

    try {
      loadedHandle = await AdMob.addListener(InterstitialAdPluginEvents.Loaded, () => {
        this.interstitialLoaded = true;
        this.interstitialLoading = false;
        this.emit('Interstitial loaded');
        void loadedHandle?.remove();
        void failedHandle?.remove();
      });

      failedHandle = await AdMob.addListener(InterstitialAdPluginEvents.FailedToLoad, () => {
        this.interstitialLoaded = false;
        this.interstitialLoading = false;
        void loadedHandle?.remove();
        void failedHandle?.remove();
      });

      await AdMob.prepareInterstitial({
        adId: this.getAdUnitIds().interstitial,
        isTesting: this.isTesting
      });
    } catch (err) {
      this.interstitialLoading = false;
      this.interstitialLoaded = false;
      void loadedHandle?.remove();
      void failedHandle?.remove();
      console.warn('[AdMobService] preloadExportInterstitial failed:', err);
    }
  }

  /**
   * 3b. Show Export Interstitial respecting the 180-second cooldown timer.
   */
  public async showExportInterstitial(): Promise<boolean> {
    const now = Date.now();
    const elapsed = now - this.lastInterstitialShownAt;

    if (this.lastInterstitialShownAt > 0 && elapsed < INTERSTITIAL_COOLDOWN_MS) {
      const remainingSec = Math.ceil((INTERSTITIAL_COOLDOWN_MS - elapsed) / 1000);
      this.emit(`Interstitial cooldown (${remainingSec}s left)`);
      return false;
    }

    if (!Capacitor.isNativePlatform()) {
      this.lastInterstitialShownAt = Date.now();
      this.emit('Export Interstitial shown');
      return true;
    }

    if (!this.interstitialLoaded) {
      await this.preloadExportInterstitial();
      if (!this.interstitialLoaded) return false;
    }

    return new Promise<boolean>((resolve) => {
      let settled = false;
      let dismissedHandle: PluginListenerHandle | null = null;
      let failedHandle: PluginListenerHandle | null = null;

      const finish = (shown: boolean) => {
        if (settled) return;
        settled = true;
        this.interstitialLoaded = false;
        void dismissedHandle?.remove();
        void failedHandle?.remove();
        void this.preloadExportInterstitial();
        resolve(shown);
      };

      void (async () => {
        try {
          dismissedHandle = await AdMob.addListener(InterstitialAdPluginEvents.Dismissed, () => {
            this.lastInterstitialShownAt = Date.now();
            this.emit('Export Interstitial dismissed');
            finish(true);
          });
          failedHandle = await AdMob.addListener(
            InterstitialAdPluginEvents.FailedToShow,
            () => {
              finish(false);
            }
          );

          await AdMob.showInterstitial();
        } catch (err) {
          console.warn('[AdMobService] showExportInterstitial error:', err);
          finish(false);
        }
      })();
    });
  }

  /**
   * 4. Show Rewarded Video Ad (Remove Watermark / Unlock VIP Template).
   * Grants reward ONLY inside RewardAdPluginEvents.Rewarded listener.
   */
  public async showRewardedAd(onRewardEarned: () => void): Promise<boolean> {
    await this.initialize();

    if (!Capacitor.isNativePlatform()) {
      await new Promise((r) => setTimeout(r, 550));
      onRewardEarned();
      this.emit('Rewarded Video completed');
      return true;
    }

    return new Promise<boolean>((resolve) => {
      let rewardGranted = false;
      let settled = false;
      const handles: PluginListenerHandle[] = [];

      const cleanup = () => {
        handles.forEach((h) => {
          void h.remove();
        });
      };

      const finish = (result: boolean) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(result);
      };

      void (async () => {
        try {
          handles.push(
            await AdMob.addListener(
              RewardAdPluginEvents.Rewarded,
              (_reward: AdMobRewardItem) => {
                if (!rewardGranted) {
                  rewardGranted = true;
                  onRewardEarned();
                  this.emit('Rewarded Video reward earned');
                }
              }
            )
          );

          handles.push(
            await AdMob.addListener(RewardAdPluginEvents.Dismissed, () => {
              finish(rewardGranted);
            })
          );

          handles.push(
            await AdMob.addListener(RewardAdPluginEvents.FailedToLoad, () => {
              finish(false);
            })
          );

          handles.push(
            await AdMob.addListener(RewardAdPluginEvents.FailedToShow, () => {
              finish(false);
            })
          );

          await AdMob.prepareRewardVideoAd({
            adId: this.getAdUnitIds().rewarded,
            isTesting: this.isTesting
          });

          await AdMob.showRewardVideoAd();
        } catch (err) {
          console.warn('[AdMobService] showRewardedAd error:', err);
          finish(false);
        }
      })();
    });
  }

  /**
   * 5. Preload & Show Rewarded Interstitial Ad (Unlock Pro Collage / Poster Layouts).
   * Grants reward ONLY inside RewardInterstitialAdPluginEvents.Rewarded listener.
   */
  public async preloadRewardedInterstitial(): Promise<void> {
    await this.initialize();
    if (!Capacitor.isNativePlatform()) {
      this.rewardInterstitialLoaded = true;
      return;
    }
    if (this.rewardInterstitialLoaded || this.rewardInterstitialLoading) return;

    this.rewardInterstitialLoading = true;
    try {
      await AdMob.prepareRewardInterstitialAd({
        adId: this.getAdUnitIds().rewardedInterstitial,
        isTesting: this.isTesting
      });
      this.rewardInterstitialLoaded = true;
    } catch (err) {
      this.rewardInterstitialLoaded = false;
      console.warn('[AdMobService] preloadRewardedInterstitial failed:', err);
    } finally {
      this.rewardInterstitialLoading = false;
    }
  }

  public async showRewardedInterstitial(onRewardEarned: () => void): Promise<boolean> {
    await this.initialize();

    if (!Capacitor.isNativePlatform()) {
      await new Promise((r) => setTimeout(r, 550));
      onRewardEarned();
      this.emit('Rewarded Interstitial completed');
      return true;
    }

    return new Promise<boolean>((resolve) => {
      let rewardGranted = false;
      let settled = false;
      const handles: PluginListenerHandle[] = [];

      const cleanup = () => {
        handles.forEach((h) => {
          void h.remove();
        });
      };

      const finish = (result: boolean) => {
        if (settled) return;
        settled = true;
        this.rewardInterstitialLoaded = false;
        cleanup();
        void this.preloadRewardedInterstitial();
        resolve(result);
      };

      void (async () => {
        try {
          handles.push(
            await AdMob.addListener(
              RewardInterstitialAdPluginEvents.Rewarded,
              (_reward: AdMobRewardInterstitialItem) => {
                if (!rewardGranted) {
                  rewardGranted = true;
                  onRewardEarned();
                  this.emit('Rewarded Interstitial reward earned');
                }
              }
            )
          );

          handles.push(
            await AdMob.addListener(RewardInterstitialAdPluginEvents.Dismissed, () => {
              finish(rewardGranted);
            })
          );

          handles.push(
            await AdMob.addListener(RewardInterstitialAdPluginEvents.FailedToLoad, () => {
              finish(false);
            })
          );

          handles.push(
            await AdMob.addListener(RewardInterstitialAdPluginEvents.FailedToShow, () => {
              finish(false);
            })
          );

          if (!this.rewardInterstitialLoaded) {
            await AdMob.prepareRewardInterstitialAd({
              adId: this.getAdUnitIds().rewardedInterstitial,
              isTesting: this.isTesting
            });
          }

          await AdMob.showRewardInterstitialAd();
        } catch (err) {
          console.warn('[AdMobService] showRewardedInterstitial error:', err);
          finish(false);
        }
      })();
    });
  }
}

export const admobService = AdMobService.getInstance();
