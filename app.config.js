module.exports = {
  expo: {
    name: 'Billboard Detection',
    slug: 'billboard-detection',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/images/icon.png',
    scheme: 'myapp',
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    platforms: ['ios', 'android', 'web'],
    
    ios: {
      supportsTablet: true,
      infoPlist: {
        NSCameraUsageDescription: 'This app needs camera access to capture billboard images for violation reporting.',
        NSLocationWhenInUseUsageDescription: 'This app needs location access to tag billboard locations for violation reports.'
      }
    },
    
    android: {
      package: 'com.billboarddetection.app',
      versionCode: 1,
      adaptiveIcon: {
        foregroundImage: './assets/images/icon.png',
        backgroundColor: '#2563EB'
      },
      permissions: [
        'android.permission.CAMERA',
        'android.permission.ACCESS_FINE_LOCATION',
        'android.permission.ACCESS_COARSE_LOCATION',
        'android.permission.WRITE_EXTERNAL_STORAGE'
      ]
    },
    
    web: {
      bundler: 'metro',
      output: 'single',
      favicon: './assets/images/favicon.png'
    },
    
    plugins: [
      'expo-router',
      'expo-font', 
      'expo-web-browser',
      'expo-camera',
      'expo-location'
    ],
    
    experiments: {
      typedRoutes: true
    }
  }
};
