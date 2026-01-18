import React, { useEffect, useState } from 'react';
import { StyleSheet, View, RefreshControl, Text } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { useIsFocused } from '@react-navigation/native';
import * as Animatable from 'react-native-animatable';
import ExchangeCard from './exchangeCard';
import CardSkeletonStructure from '../../skeleton/cardSkeletonStructure';
import { exchangeProgram, getYearList } from '../../services';
import YearTabs from '../../components/yearTabs';
import mainStyles from '../../assets/style/main';
import COLORS from '../../constants/color';
import { AppStackScreenProps } from '../../navigation/navigationType';


type ExchangeListProps = {
  yearRange: undefined | [];
  id: number;
  exchange_program_date: string;
  last_date_of_apply_dmy: string;
  title: string;
  discrict: string;
  description: string;
  header_image_url: string;
  type: string;
 
  state: string;
};



const ExchangeList : React.FC<AppStackScreenProps<'ExchangeList'>> = ({ navigation }) => {
  const [projectList, setProjectList] = useState([]);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState(true);
  const [loading, setLoading] = useState(true);
  const [yearRanges, setYearRanges] = useState([]);
  const [selectedYearId, setSelectedYearId] = useState<number | null>(null);

  const handleExchangeData = async (yearId: number) => {
    try {
      const projectList = await exchangeProgram(yearId);
      setProjectList(projectList);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const renderCardInfo = ({ item, index }: { item: ExchangeListProps; index: number }) => {
    return (
      <Animatable.View
        animation="fadeInUp"
        duration={1000}
        delay={index * 20}
        style={styles.card}
      >
        <ExchangeCard
          key={item.id}
          lastapplydate={item.last_date_of_apply_dmy}
          date={item.exchange_program_date}
          title={item.title}
          catagory={item.type}
          discrict={item.discrict}
          description={item.description}
          imageurl={item.header_image_url}
          State={item.state}
          onPress={() =>
            navigation.navigate('ExchangeDetailPage', {
              data: item,
              type: 'projectList',
            })
          }
        />
      </Animatable.View>
    );
  };

  const fetchYearRanges = async () => {
    try {
      const response = await getYearList();

      setYearRanges(response);

      const currentYear = response.find((y: any) => y.is_current === 1);
      if (currentYear) {
        setSelectedYearId(currentYear.id);
        handleExchangeData(currentYear.id);
      } else {
        setSelectedYearId(response[0].id);
        handleExchangeData(response[0].id);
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
    <View style={{ flex: 1, backgroundColor: COLORS.primaryBackground }}>
      <View style={styles.container}>
        <View style={mainStyles.yearTabContainer}>
          <YearTabs
            yearRanges={yearRanges}
            selectedYearId={selectedYearId}
            onYearSelect={(yearId: number) => {
              setSelectedYearId(yearId);
              handleExchangeData(yearId);
            }}
            loading={loading}
          />
        </View>
        <View style={styles.scrollView}>
          {/* <Header title="DGS" onNotificationPress={handleNotificationPress} /> */}

          {!loading && projectList.length === 0 && (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>
                Exchange Data Not Available for selected year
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

          {!loading && projectList.length !== 0 && (
            <FlatList
              data={projectList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderCardInfo}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={() => handleExchangeData(selectedYearId || 0)}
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
    overflow: 'hidden', // Ensures the content inside is clipped to the rounded borders
  },
  card: {
    backgroundColor: '#FFF',
    padding: 15,
    // marginVertical: 10,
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

export default ExchangeList;
