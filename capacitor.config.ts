import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.geomath3d.app',
  appName: 'GeoMath 3D',
  webDir: 'out',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#315BD5',
      showSpinner: false,
    },
  },
};

export default config;
