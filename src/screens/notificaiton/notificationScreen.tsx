import { View, Text, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useIsFocused } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import { notificationData } from '../../services';
import COLORS from '../../constants/color';


type NotificationItem = {
  title: string;
  description: string;
};  

const NotifiactionScreen = () => {
  const isFocused = useIsFocused();
  const [notificationList, setNotificationList] = useState([]);
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);

  const handleNotificationData = async () => {
    try {
      const notificationList = await notificationData();
      setNotificationList(notificationList);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const renderCardInfo = ({ item }: { item: NotificationItem }) => {
    return (
      <View style={styles.cardContent}>
        <Text
          style={{
            color: 'black',
            fontSize: 14,
            fontWeight: '500',
            marginBottom: 5,
          }}
        >
          {item.title}
        </Text>
        <Text style={{ fontSize: 13, marginBottom: 2, color: '#000' }}>
          {item.description}
        </Text>
      </View>
    );
  };

  useEffect(() => {
    handleNotificationData();
  }, [isFocused]);

  return (
    <View
      style={{
        backgroundColor: COLORS.primaryBackground,
        flex: 1,
      }}
    >
      <View
        style={{
          backgroundColor: '#f6f6f6',
          borderTopRightRadius: 40,
          borderTopLeftRadius: 40,
          height: '100%',
          padding: 15,
        }}
      >
        {!loading && notificationList.length === 0 && (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>
              Not received Notifications yet
            </Text>
          </View>
        )}
        {!loading && notificationList.length !== 0 && (
          <FlashList
            data={notificationList}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => <View>{renderCardInfo({ item })}</View>}
            estimatedItemSize={200}
            refreshing={refreshing}
            showsVerticalScrollIndicator={false}
            onRefresh={handleNotificationData}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '92%',
    alignSelf: 'center',
    marginTop: 20,
    backgroundColor: '#fff',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },

  cardContent: {
    marginTop: '2%',
    borderColor: 'lightgrey',
    borderWidth: 1,
    borderRadius: 20,
    padding: 10,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  noDataText: {
    color: COLORS.primaryBackground,
    alignSelf: 'center',
  },
});

export default NotifiactionScreen;
