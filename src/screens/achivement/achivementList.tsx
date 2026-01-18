import React, {useEffect, useState} from 'react';
import {StyleSheet, View, RefreshControl, Text} from 'react-native';
import CardDetail from '../../components/cardComponent/cardDetail';
import {FlatList} from 'react-native-gesture-handler';
import {useIsFocused} from '@react-navigation/native'; // Make sure the path is correct based on your file structure
import CardSkeletonStructure from '../../skeleton/cardSkeletonStructure';
import {getYearList, projectData} from '../../services';
import YearTabs from '../../components/yearTabs';
import mainStyles from '../../assets/style/main';
import COLORS from '../../constants/color';
import { AppStackScreenProps } from '../../navigation/navigationType';
type AchivementListProps = {
  id: number; 
  project_date_dmy: string;
  title: string;
  get_selected_category: { name: string };
  description: string;
  header_image_url: string;
};




const AchivementList : React.FC<AppStackScreenProps<'AchivementList'>> = ({navigation}) => {
  const [achivementList, setAchivementList] = useState([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);
  const [yearRanges, setYearRanges] = useState([]);
  const [selectedYearId, setSelectedYearId] = useState<number | null>(null);

  const handleAchivementData = async (yearId: number) => {
    try {
      const projectList = await projectData('Achivement', yearId);
      setAchivementList(projectList);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const renderCardInfo = ({item}: {item: AchivementListProps}) => {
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

      const currentYear = response.find((y: any) => y.is_current === 1);
      if (currentYear) {
        setSelectedYearId(currentYear.id);
        handleAchivementData(currentYear.id);
      } else {
        setSelectedYearId(response[0].id);
        handleAchivementData(response[0].id);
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
              handleAchivementData(yearId);
            }}
            loading={loading}
          />
        </View>
        <View style={styles.scrollView}>
          {!loading && achivementList.length === 0 && (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>
                Achievement Data Not Available for selected year
              </Text>
            </View>
          )}
          {loading && (
            <FlatList
              data={[1, 1]}
              showsVerticalScrollIndicator={false}
              renderItem={() => <CardSkeletonStructure />}
            />
          )}
          {!loading && achivementList.length > 0 && (
            <FlatList
              data={achivementList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderCardInfo}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{paddingBottom: 20}}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={() => selectedYearId !== null && handleAchivementData(selectedYearId)}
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
    overflow: 'hidden', // Ensures the content inside is clipped to the rounded borders
  },
  scrollView: {
    flex: 1,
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

export default AchivementList;
