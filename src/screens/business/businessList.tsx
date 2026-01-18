import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import BusinessCard from '../../components/cardComponent/businessCard';
import { useIsFocused } from '@react-navigation/native';
import { businessData } from '../../services';
import COLORS from '../../constants/color';
import { AppStackScreenProps } from '../../navigation/navigationType';

interface Business {
  id: string | number;
  [key: string]: any;
}

const BusinessList: React.FC<AppStackScreenProps<'BusinessList'>> = ({
  navigation,
  route,
}) => {
  const { type } = route.params;

  const [businessList, setBusinessList] = useState<Business[]>([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const handleBusinessData = async (categoryId: number | string) => {
    try {
      setLoading(true);
      const response = await businessData(categoryId, '', '');
      
      // FIX: Handle the response properly
      // The response likely has a .data property like getBusinessCategory
      let businessListData: Business[] = [];
      
      if (response && response.data) {
        businessListData = Array.isArray(response.data) ? response.data : [];
      } else if (Array.isArray(response)) {
        businessListData = response;
      }
      
      setBusinessList(businessListData);
    } catch (error) {
      console.error('Error fetching business data:', error);
      setBusinessList([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (isFocused && type?.id) {
      handleBusinessData(type.id);
    }
  }, [isFocused, type?.id]);

  const renderItem = ({ item }: { item: Business }) => (
    <BusinessCard
      key={item.id}
      data={item}
      onpress={() => navigation.navigate('BusinessDetails', { business: item })}
    />
  );

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.primaryBackground }}>
      <View style={styles.container}>
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primaryBackground} />
          </View>
        )}

        {!loading && businessList.length === 0 && (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No Data</Text>
          </View>
        )}

        {!loading && businessList.length > 0 && (
          <FlatList
            data={businessList}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={styles.flatListContentContainer}
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              handleBusinessData(type.id);
            }}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    overflow: 'hidden',
  },
  flatListContentContainer: {
    paddingTop: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    color: COLORS.primaryBackground,
    fontSize: 16,
  },
});

export default BusinessList;