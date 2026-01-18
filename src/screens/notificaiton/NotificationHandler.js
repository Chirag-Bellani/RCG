import notifee, {
  AndroidImportance,
  AndroidVisibility,
} from '@notifee/react-native';
import { Platform, PermissionsAndroid } from 'react-native';
import { getApp } from '@react-native-firebase/app';
import {
  getMessaging,
  onMessage,
  onNotificationOpenedApp,
  getInitialNotification,
  setBackgroundMessageHandler,
  requestPermission,
  AuthorizationStatus,
} from '@react-native-firebase/messaging';

let channelId; // cache channelId so we don’t create it on every message

export const setupNotificationListeners = async () => {
  const app = getApp();
  const messagingInstance = getMessaging(app);

  // Create notification channel once
  channelId = await createChannel();

  // Foreground notifications
  onMessage(messagingInstance, async remoteMessage => {
    if (Platform.OS === 'android') {
      await displayNotification(remoteMessage);
    }
  });

  // Background and kill state notifications
  setBackgroundMessageHandler(async remoteMessage => {
    console.log('Background notification:', remoteMessage);
    if (Platform.OS === 'android') {
      await displayNotification(remoteMessage);
    }
  });

  onNotificationOpenedApp(remoteMessage => {
    console.log('Notification opened from background:', remoteMessage);
    onNotificationTap(remoteMessage);
  });

  const initialNotification = await getInitialNotification();
  if (initialNotification) {
    console.log('Kill state Notification:', initialNotification);
    onNotificationTap(initialNotification);
  }
};

const displayNotification = async remoteMessage => {
  try {
    if (!remoteMessage?.notification) {
      console.warn('Received data-only message, no UI notification shown');
      return;
    }

    await notifee.displayNotification({
      title: remoteMessage.notification.title,
      body: remoteMessage.notification.body,
      android: {
        channelId,
        smallIcon: 'ic_notification',
        color: '#FF5722',
        largeIcon: 'ic_notification_large',
        timestamp: Date.now(),
        showTimestamp: true,
        pressAction: { id: 'default' },
      },
      data: {
        screen: 'ProjectList',
        params: { messageId: remoteMessage?.messageId ?? '123' },
      },
    });
  } catch (err) {
    console.error('Display notification error:', err);
  }
};

export const requestNotificationPermission = async () => {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
      console.log('Android notification permission denied');
      return;
    }
  }

  const authStatus = await requestPermission();
  const enabled =
    authStatus === AuthorizationStatus.AUTHORIZED ||
    authStatus === AuthorizationStatus.PROVISIONAL;

  console.log(
    'Authorization status:',
    authStatus,
    enabled ? '(Granted)' : '(Denied)',
  );
};

export const onNotificationTap = event => {
  const { notification, pressAction } = event;
  console.log('Notification tapped:', notification);

  if (pressAction?.id === 'default') {
    const { screen, params } = notification?.data || {};
    if (screen) {
      navigationRef.current?.navigate(screen, params);
    }
  }
};

const createChannel = async () => {
  try {
    return await notifee.createChannel({
      id: 'Rotract',
      name: 'Rotract Gandhidham',
      importance: AndroidImportance.HIGH,
      visibility: AndroidVisibility.PUBLIC,
    });
  } catch (err) {
    console.error('Channel creation failed:', err);
    return 'default';
  }
};
