import React, {useEffect, useState} from 'react';
import {StyleSheet, View, RefreshControl, Text} from 'react-native';
import CardDetail from '../../components/cardComponent/cardDetail';
import {FlatList} from 'react-native-gesture-handler';
import {useIsFocused} from '@react-navigation/native';
import CardSkeletonStructure from '../../skeleton/cardSkeletonStructure';
import {getYearList, projectData} from '../../services';
import YearTabs from '../../components/yearTabs';
import mainStyles from '../../assets/style/main';
import COLORS from '../../constants/color';
import { AppStackScreenProps } from '../../navigation/navigationType';


type EventListProps = {
  yearRange: undefined | [];
  id: number;
  project_date_dmy: string;
  title: string;
  description: string;
  header_image_url: string;
  get_selected_category: {
    name: number | string;
  };
};

type YearRange = {
  id: number;
  is_current: number;
  [key: string]: any;
};

const EventList : React.FC<AppStackScreenProps<'EventList'>> = ({navigation}) => {
  const [eventList, setEventList] = useState([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);
  const [yearRanges, setYearRanges] = useState([]);
  const [selectedYearId, setSelectedYearId] = useState(null);




  const renderCardInfo = ({item}: {item: EventListProps}) => {
    return (
      <CardDetail
        key={item.id}
        date={item.project_date_dmy}
        title={item.title}
        catagory={item.get_selected_category.name}
        description={item.description}
        imageurl={item.header_image_url}
        onPress={() => navigation.navigate('DetailsPage', {data: item})}
      />
    );
  };

  const handleEventData = async (yearId: number) => {
    try {
      const response = await projectData('Event', yearId);
      setEventList(response as EventListProps[]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const fetchYearRanges = async () => {
    try {
      const response = await getYearList();
      const yearData = response as YearRange[];

      setYearRanges(yearData as []);

      const currentYear = yearData.find(y => y.is_current === 1);
      if (currentYear) {
        setSelectedYearId(currentYear.id);
        handleEventData(currentYear.id);
      } else if (yearData.length > 0) {
        setSelectedYearId(yearData[0].id);
        handleEventData(yearData[0].id);
      }
    } catch (error) {
      console.error('Error fetching year ranges:', error);
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchYearRanges();
    }
  }, [isFocused]);

  return (
    <View style={{flex: 1, backgroundColor: COLORS.primaryBackground}}>
      <View style={styles.container}>
        <View style={mainStyles.yearTabContainer}>
          <YearTabs
            yearRanges={yearRanges || []}
            selectedYearId={selectedYearId}
            onYearSelect={(yearId: number) => {
              setSelectedYearId(yearId);
              handleEventData(yearId);
            }}
            loading={loading}
          />
        </View>

        <View style={styles.scrollView}>
          {!loading && eventList.length === 0 && (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>
                Events Not Available for selected year
              </Text>
            </View>
          )}

          {loading && (
            <FlatList
              data={[1, 1, 1]}
              showsVerticalScrollIndicator={false}
              renderItem={() => <CardSkeletonStructure />}
            />
          )}

          {!loading && eventList.length > 0 && (
            <FlatList
              data={eventList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderCardInfo}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{paddingBottom: 20}}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={() =>
                    selectedYearId !== null && handleEventData(selectedYearId)
                  }
                />
              }
            />
          )}
        </View>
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
    overflow: 'hidden',
  },
  scrollView: {
    flex: 1,
    marginTop: 10,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    color: COLORS.primaryBackground,
    textAlign: 'center',
    alignSelf: 'center',
  },
});

export default EventList;
