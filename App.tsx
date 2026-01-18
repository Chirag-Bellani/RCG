/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import FlashMessage from 'react-native-flash-message';
import VersionCheck from 'react-native-version-check';
import { setupNotificationListeners } from './src/screens/notificaiton/NotificationHandler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthProvider } from './src/context/authContext';
import AppNav from './src/navigation/appNav';
import { requestNotificationPermission } from './src/utils';
import { getApp } from '@react-native-firebase/app';
import { getMessaging } from '@react-native-firebase/messaging';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App(): React.JSX.Element {
  useEffect(() => {
    getToken();
    requestNotificationPermission();
    setupNotificationListeners();
    return () => {
      setupNotificationListeners();
    };
  }, []);

  const getToken = async () => {
    try {
      const app = getApp(); // get the current Firebase app
      const messagingInstance = getMessaging(app);

      const fcmToken = await messagingInstance.getToken();
      console.log('FCM Token:', fcmToken);

      await AsyncStorage.setItem('fcmToken', fcmToken);
    } catch (error) {
      console.error('Failed to get FCM token:', error);
    }
  };
  useEffect(() => {
    const checkAppVersion = async () => {
      try {
        const latestVersion =
          Platform.OS === 'ios'
            ? await fetch(
                `https://itunes.apple.com/in/lookup?bundleId=com.jatayu.rotaractgandhidham`,
              )
                .then(r => r.json())
                .then(res => {
                  return res?.results[0]?.version;
                })
            : await VersionCheck.getLatestVersion({
                provider: 'playStore',
                packageName: 'com.rotaractgandhidham',
                ignoreErrors: true,
              });

        let currentVersion = 1;

        if (Platform.OS === 'android') {
          currentVersion = await VersionCheck.getCurrentVersion({
            provider: 'playStore',
            packageName: 'com.rotaractgandhidham',
            ignoreErrors: true,
          });
        } else if (Platform.OS === 'ios') {
          // Add a null check here for iOS
          currentVersion = VersionCheck.getCurrentVersion();
        }
        console.log('currentVersion', currentVersion);
        console.log('latestVersion', latestVersion);
        if (latestVersion > currentVersion && latestVersion !== undefined) {
          Alert.alert(
            'Update Required',
            'A new version of the app is available. Please update to continue using the app.',
            [
              {
                text: 'Update Now',
                onPress: async () => {
                  let url;
                  if (Platform.OS === 'ios') {
                    const appStoreUrl = await VersionCheck.getAppStoreUrl({
                      appID: 'com.jatayu.rotaractgandhidham',
                    });
                    url = appStoreUrl;
                  } else {
                    const playStoreUrl = await VersionCheck.getPlayStoreUrl({
                      packageName: 'com.rotaractgandhidham',
                    });
                    url = playStoreUrl;
                  }
                  // console.log(url);
                  Linking.openURL(url);
                },
              },
            ],
            { cancelable: false },
          );
        } else {
          // App is up-to-date; proceed with the app
        }
      } catch (error) {
        // Handle error while checking app version
        console.error('Error checking app version:', error);
      }
    };

    checkAppVersion();
  }, []);

  return (
    <>
      <AuthProvider>
        <SafeAreaProvider>
          <AppNav />
        </SafeAreaProvider>
      </AuthProvider>
      <FlashMessage duration={3000} position="top" floating />
    </>
  );
}

export default App;
