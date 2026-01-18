import React, {useEffect, useState} from 'react';
import {StyleSheet, View, RefreshControl, Text} from 'react-native';
import CardDetail from '../../components/cardComponent/cardDetail';
import {FlatList} from 'react-native-gesture-handler';
import {useIsFocused} from '@react-navigation/native'; // Make sure the path is correct based on your file structure
import CardSkeleton from '../../skeleton/cardSkeletonStructure';
import {getYearList, projectData} from '../../services';
import YearTabs from '../../components/yearTabs';
import mainStyles from '../../assets/style/main';
import COLORS from '../../constants/color';
import { BottomTabScreenProps } from '../../navigation/navigationType';

const NewsList  : React.FC<BottomTabScreenProps<'NewsList'>> = ({navigation}) => {
  const [projectList, setProjectList] = useState([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);
  const [yearRanges, setYearRanges] = useState([]);
  const [selectedYearId, setSelectedYearId] = useState<number | null>(null);

  const handleProjectData = async (yearId: number) => {
    try {
      const projectList = await projectData('News', yearId);
      setProjectList(projectList);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const renderCardInfo = ({item}: {item: any}) => {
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

  const fetchYearRanges = async () => {
    try {
      const response = await getYearList();

      setYearRanges(response);

      const currentYear = response.find(y => y.is_current === 1);
      if (currentYear) {
        setSelectedYearId(currentYear.id);
        handleProjectData(currentYear.id);
      } else {
        setSelectedYearId(response[0].id);
        handleProjectData(response[0].id);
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
            yearRanges={yearRanges}
            selectedYearId={selectedYearId}
            onYearSelect={(yearId: number) => {
              setSelectedYearId(yearId);
              handleProjectData(yearId);
            }}
            loading={loading}
          />
        </View>
        <View style={styles.scrollView}>
          {/* <Header title="DGS" onNotificationPress={handleNotificationPress} /> */}
          {!loading && projectList.length === 0 && (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>News Not Available</Text>
            </View>
          )}

          {loading && (
            <FlatList
              data={[1, 1, 1]}
              showsVerticalScrollIndicator={false}
              renderItem={() => <CardSkeleton />}
            />
          )}
          {!loading && projectList.length !== 0 && (
            <FlatList
              data={projectList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderCardInfo}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{paddingBottom: 20}}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={() => handleProjectData(selectedYearId)}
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
    alignSelf: 'center',
  },
  noDataText: {
    color: COLORS.primaryBackground,
  },
});

export default NewsList;
