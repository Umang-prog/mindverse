import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.mindverse.atlas',
  appName: 'MINDVERSE',
  webDir: 'dist',
  backgroundColor: '#04060B',
  android: {
    allowMixedContent: false,
    backgroundColor: '#04060B',
    buildOptions: {
      keystorePath: undefined,
      keystoreAlias: undefined,
    },
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'DARK',
      backgroundColor: '#04060B',
    },
  },
};

export default config;
