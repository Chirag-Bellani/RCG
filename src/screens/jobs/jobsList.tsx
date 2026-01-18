import React, {useEffect, useState} from 'react';
import {View, StyleSheet, FlatList, RefreshControl, Text} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import JobCardSkeleton from '../../skeleton/jobCardSkeleton';
import {jobData} from '../../services';
import JobCard from './jobCard';
import COLORS from '../../constants/color';

type JobListProps = {
  id: number;
  company_logo_url: string; 
  job_profile: string;
  company_name: string;
  location: string;
  salary: string;
  contact: string;
  experience: string;
};

const JobList = ({navigation, route}) => {
  const [jobList, setJobList] = useState([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);

  const handleJobData = async () => {
    try {
      const memberList = await jobData(route.params.status);
      setJobList(memberList);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    handleJobData();
  }, [isFocused]);

  const onRefresh = () => {
    setRefreshing(true);
    handleJobData();
  };

  const renderItem = ({item}: {item: JobListProps}) => (
    <JobCard
      logo={item.company_logo_url}
      position={item.job_profile}
      companyName={item.company_name}
      location={item.location}
      salary={item.salary}
      contact={item.contact}
      experience={item.experience}
    />
  );

  return (
    <View style={styles.container}>
      {!loading && jobList.length === 0 && (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No Data</Text>
        </View>
      )}

      {loading && (
        <FlatList
          data={[1, 1, 1, 1]}
          showsVerticalScrollIndicator={false}
          renderItem={() => <JobCardSkeleton />}
        />
      )}
      {!loading && jobList.length !== 0 && (
        <FlatList
          data={jobList}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={styles.contentContainer}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    overflow: 'hidden',
  },
  contentContainer: {
    paddingVertical: 10,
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

export default JobList;
