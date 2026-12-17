// Provide these values in .env.local or the build environment.
module.exports = ({ config }) => {
  const env = process.env;
  const scheme = env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.split('.').reverse().join('.');
  const infoPlist = { ...config.ios.infoPlist };
  if (scheme) infoPlist.CFBundleURLTypes = [
    ...(infoPlist.CFBundleURLTypes || []), { CFBundleURLSchemes: [scheme] },
  ];
  return {
    ...config,
    ios: { ...config.ios, infoPlist },
    plugins: config.plugins.map(plugin => {
      if (!Array.isArray(plugin)) return plugin;
      const [name, options] = plugin;
      if (name === '@react-native-seoul/kakao-login') {
        return [name, { ...options, kakaoAppKey: env.KAKAO_APP_KEY || '' }];
      }
      if (name === 'react-native-google-mobile-ads') {
        return [name, { ...options, iosAppId: env.ADMOB_IOS_APP_ID || '',
          androidAppId: env.ADMOB_ANDROID_APP_ID || '' }];
      }
      return plugin;
    }),
  };
};
