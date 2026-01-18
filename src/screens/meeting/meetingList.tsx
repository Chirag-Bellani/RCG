import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import MeetingCard from './meetingCard';
import MeetingCardSkeleton from '../../skeleton/meetingCartSkeleton';
import { getYearList, meetingData } from '../../services';
import YearTabs from '../../components/yearTabs';
import mainStyles from '../../assets/style/main';
import COLORS from '../../constants/color';
import { useRoute, useIsFocused } from '@react-navigation/native';
const MeetingList = ({ navigation }) => {
  const route = useRoute();
  console.log('check route', route?.params);
  const status = route?.params?.status ?? 'Upcoming'; // Fallback if undefined
  const [meetingList, setMeetingList] = useState([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);
  const [yearRanges, setYearRanges] = useState([]);
  const [selectedYearId, setSelectedYearId] = useState<number | null>(null);

  const handleMeetingData = async yearId => {
    try {
      const meetingList = await meetingData(status, yearId);
      setMeetingList(meetingList);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };
  useEffect(() => {
    if (isFocused) {
      fetchYearRanges();
    }
  }, [isFocused]);

  const fetchYearRanges = async () => {
    try {
      const response = await getYearList();

      setYearRanges(response);

      const currentYear = response.find(y => y.is_current === 1);
      if (currentYear) {
        setSelectedYearId(currentYear.id);
        handleMeetingData(currentYear.id);
      } else {
        setSelectedYearId(response[0].id);
        handleMeetingData(response[0].id);
      }
    } catch (error) {
      console.error('Error fetching year ranges:', error);
    }
  };

  const renderItem = ({ item }) => (
    <MeetingCard
      key={item.id}
      title={item.type}
      date={item.meeting_date_dmy}
      time={item.meeting_time}
      status={item.status}
      location={item.location}
      onPress={() =>
        navigation.navigate('MeetingDetails', {
          meeting: item,
          status: status,
        })
      }
    />
  );

  const keyExtractor = item => item.id.toString();

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={mainStyles.yearTabContainer}>
          <YearTabs
            yearRanges={yearRanges}
            selectedYearId={selectedYearId}
            onYearSelect={(yearId: number) => {
              setSelectedYearId(yearId);
              handleMeetingData(yearId);
            }}
            loading={loading}
          />
        </View>
        {!loading && meetingList.length === 0 && (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>
              No meetings found for selected year
            </Text>
          </View>
        )}

        {loading && (
          <FlatList
            data={[1, 1, 1, 1]}
            showsVerticalScrollIndicator={false}
            renderItem={() => <MeetingCardSkeleton />}
          />
        )}
        {!loading && meetingList.length !== 0 && (
          <FlatList
            data={meetingList}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            onRefresh={() => handleMeetingData(selectedYearId)}
            refreshing={refreshing}
            contentContainerStyle={styles.scrollView}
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
    overflow: 'hidden', // Ensures the content inside is clipped to the rounded borders
  },
  scrollView: {
    marginTop: 10, // Offset to accommodate the rounded corner at the top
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

export default MeetingList;
