import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, TextInput, View, Text} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import BloodRequirementCard from './bloodRequirementCard'; // Ensure the path is correct
import BloodRequirementCardSkeleton from '../../skeleton/bloodRequirementCardSkeleton';
import mainStyles from '../../assets/style/main';
import {BloodData} from '../../services';
import {searchFilter} from '../../utils';
import COLORS from '../../constants/color';
import { AppStackScreenProps } from '../../navigation/navigationType';


type BloodListProps = {
  id: number;
  blood_group: string;
  mobile_no: string;  
  patient_name: string;
  location: string;
  unit: string;
};



const BloodList : React.FC<AppStackScreenProps<'BloodList'>> = ({navigation}) => {
  const [search, setSearch] = useState('');
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);
  const [filterBloodData, setfilterBloodData] = useState<BloodListProps[]>([]);
  const [masterBloodData, setmasterBloodData] = useState<BloodListProps[]>([]);

  const handleBloodData = async () => {
    try {
      const bloodList = await BloodData();
      setfilterBloodData(bloodList);
      setmasterBloodData(bloodList);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleSearch = (text: string) => {
    const filteredData = searchFilter(text, masterBloodData, [
      'blood_group',
      'mobile_no',
      'patient_name',
    ]);
    setfilterBloodData(filteredData);
    setSearch(text);
  };

  useEffect(() => {
    handleBloodData();
  }, [isFocused]);

  const renderItem = ({item}: {item: BloodListProps}) => (
    <BloodRequirementCard
      key={item.id}
      bloodGroup={item.blood_group}
      location={item.location}
      contact={item.mobile_no}
      personName={item.patient_name}
      address={item.location}
      unit={item.unit}
      urgency={'Urgency'}
    />
  );

  return (
    <View style={{flex: 1, backgroundColor: COLORS.primaryBackground}}>
      <View style={mainStyles.layout}>
        <View style={mainStyles.searchContainer}>
          <TextInput
            placeholder="Search Here..."
            placeholderTextColor="#c0c0c0"
            keyboardType="default"
            value={search}
            onChangeText={e => handleSearch(e)}
            style={mainStyles.searchInput}
          />
        </View>
        {!loading && filterBloodData.length === 0 && (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No Data</Text>
          </View>
        )}

        {loading && (
          <FlatList
            data={[1, 1, 1, 1]}
            showsVerticalScrollIndicator={false}
            renderItem={() => <BloodRequirementCardSkeleton />}
          />
        )}
        {!loading && filterBloodData.length !== 0 && (
          <FlatList
            data={filterBloodData}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            refreshing={refreshing}
            onRefresh={BloodData}
            contentContainerStyle={styles.flatListContent}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    overflow: 'hidden', // Ensures the content inside is clipped to the rounded borders
  },
  flatListContent: {
    paddingVertical: 10, // Optional: to add some padding between items
  },
  searchContainer: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginTop: 10,
  },
  searchInput: {
    backgroundColor: '#FFF',
    color: '#c0c0c0',
    width: '100%',
    height: 60,
    borderRadius: 8,
    paddingHorizontal: 18,
    borderColor: '#000',
    borderWidth: 0.3,
  },
  searchButton: {
    backgroundColor: COLORS.primaryBackground,
    width: 60,
    height: 60,
    borderRadius: 10,
    marginLeft: -60,
    justifyContent: 'center',
  },
  searchIcon: {
    alignSelf: 'center',
    marginTop: -4,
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

export default BloodList;
