import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.utsavcanvas.app',
  appName: 'UtsavCanvas',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: false
  },
  plugins: {
    AdMob: {
      // UtsavCanvas AdMob App ID configured in android/app/src/main/AndroidManifest.xml (ca-app-pub-6099520440961028~8707500611).
      // Test vs production ad serving is controlled via VITE_ADMOB_TESTING in .env / .env.production.
      testingDevices: [],
      initializeForTesting: false
    },
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#1B0B2E',
      showSpinner: false
    }
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false
  }
};

export default config;
