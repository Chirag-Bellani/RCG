import React, {useEffect, useState} from 'react';
import {StyleSheet, View, RefreshControl, Text, FlatList} from 'react-native';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import * as Animatable from 'react-native-animatable';
import CardDetail from '../../components/cardComponent/cardDetail';
import CardSkeletonStructure from '../../skeleton/cardSkeletonStructure';
import {getYearList, projectData} from '../../services';
import YearTabs from '../../components/yearTabs';
import mainStyles from '../../assets/style/main';
import COLORS from '../../constants/color';
const ProjectList = () => {
  const [projectList, setProjectList] = useState([]);
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);
  const [yearLoading, setYearLoading] = useState(false);

  const [yearRanges, setYearRanges] = useState([]);
  const [selectedYearId, setSelectedYearId] = useState<number | null>(null);

  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const handleProjectData = async (yearId: number) => {
    if (!yearId) return;
    try {
      setLoading(true);
      const data = await projectData('Project', yearId);
      setProjectList(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const fetchYearRanges = async () => {
    setYearLoading(true);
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
    } finally {
      setYearLoading(false);
    }
  };

  const renderCardInfo = ({item, index}) => (
    <Animatable.View
      animation="fadeInUp"
      duration={1000}
      delay={index * 20}
      style={styles.card}>
      <CardDetail
        key={item.id}
        date={item.project_date_dmy}
        title={item.title}
        catagory={item.get_selected_category.name}
        description={item.description}
        imageurl={item.header_image_url}
        onPress={() => navigation.navigate('DetailsPage', {data: item})}
      />
    </Animatable.View>
  );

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
            loading={yearLoading}
          />
        </View>

        <View style={styles.scrollView}>
          {!loading && projectList.length === 0 && (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>
                No projects for selected year
              </Text>
            </View>
          )}

          {loading && (
            <FlatList
              data={[1, 2, 3]}
              renderItem={() => <CardSkeletonStructure />}
              showsVerticalScrollIndicator={false}
            />
          )}

          {!loading && projectList.length > 0 && (
            <FlatList
              data={projectList}
              renderItem={renderCardInfo}
              keyExtractor={(item, index) => index.toString()}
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
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    overflow: 'hidden',
  },

  scrollView: {
    flex: 1,
    marginTop: 5,
  },
  card: {
    padding: 15,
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

export default ProjectList;
