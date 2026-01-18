import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Keyboard,
  FlatList,
  Text,
} from 'react-native';
import Card from './businessCategoryCard';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useIsFocused } from '@react-navigation/native';
import BusinessCardSkeleton from '../../skeleton/businessCardSkeleton';
import mainStyles from '../../assets/style/main';
import { getBusinessCategory } from '../../services';
import { searchFilter } from '../../utils';
import COLORS from '../../constants/color';

interface BusinessCategory {
  id: number;
  name: string;
  [key: string]: any;
}

const Business = () => {
  const [search, setSearch] = useState('');
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filterBusinessData, setfilterBusinessData] = useState<BusinessCategory[]>([]);
  const [masterBusinessData, setmasterBusinessData] = useState<BusinessCategory[]>([]);
  const isFocused = useIsFocused();

  const handleBusinessCategoryData = async () => {
    try {
      setLoading(true);
      const response = await getBusinessCategory();
      const businessCategoryList = (response.data as BusinessCategory[]) || [];
      setfilterBusinessData(businessCategoryList);
      setmasterBusinessData(businessCategoryList);
    } catch (error) {
      console.error('Error fetching business categories:', error);
      setfilterBusinessData([]);
      setmasterBusinessData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (text: string) => {
    const filteredData = searchFilter(text, masterBusinessData, ['name']);
    setfilterBusinessData(filteredData);
    setSearch(text);
  };

  useEffect(() => {
    if (isFocused) {
      handleBusinessCategoryData();
    }
  }, [isFocused]);

  const renderItem = ({ item }: { item: BusinessCategory }) => (
    <Card key={item.id} BusinessData={item} />
  );

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.primaryBackground }}>
      <View style={mainStyles.layout}>
        <View style={mainStyles.searchContainer}>
          <TextInput
            placeholder="Search By Business Category..."
            placeholderTextColor="#c0c0c0"
            keyboardType="default"
            value={search}
            onChangeText={handleSearch}
            style={mainStyles.searchInput}
          />
          <TouchableOpacity
            style={mainStyles.searchButton}
            onPress={() => {
              setRefresh(!refresh);
              Keyboard.dismiss();
            }}
          >
            <Icon
              style={mainStyles.searchIcon}
              name="search"
              size={26}
              color="#FFF"
            />
          </TouchableOpacity>
        </View>

        {loading && (
          <FlatList
            data={[1, 1, 1, 1]}
            showsVerticalScrollIndicator={false}
            renderItem={() => <BusinessCardSkeleton />}
            keyExtractor={(_, index) => `skeleton-${index}`}
          />
        )}

        {!loading && filterBusinessData.length === 0 && (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No Data</Text>
          </View>
        )}

        {!loading && filterBusinessData.length > 0 && (
          <FlatList
            data={filterBusinessData}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.flatListContent}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  flatListContent: {
    paddingTop: 10,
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

export default Business;