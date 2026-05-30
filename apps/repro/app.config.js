const onDemandFilesystem = process.env.EXPO_REPRO_ON_DEMAND_FS !== '0';

module.exports = {
  expo: {
    name: 'SDK 56 Fast Refresh Repro',
    slug: 'expo-sdk56-fast-refresh-repro',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    scheme: 'sdk56fastrefresh',
    userInterfaceStyle: 'light',
    ios: {
      bundleIdentifier: 'dev.maxmove.sdk56fastrefreshrepro',
      supportsTablet: true,
    },
    android: {
      package: 'dev.maxmove.sdk56fastrefreshrepro',
      adaptiveIcon: {
        backgroundColor: '#E6F4FE',
        foregroundImage: './assets/android-icon-foreground.png',
        backgroundImage: './assets/android-icon-background.png',
        monochromeImage: './assets/android-icon-monochrome.png',
      },
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: './assets/favicon.png',
    },
    experiments: {
      typedRoutes: true,
      autolinkingModuleResolution: true,
      onDemandFilesystem,
    },
    extra: {
      onDemandFilesystem,
    },
  },
};
