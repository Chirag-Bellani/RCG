import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Dimensions,
  FlatList,
} from 'react-native';

import RBSheet from 'react-native-raw-bottom-sheet';
import Icon from 'react-native-vector-icons/FontAwesome';
import { RadioButton, List } from 'react-native-paper';
import RangeSlider from 'rn-range-slider';
import styles from '../../assets/style/member';
import mainStyles from '../../assets/style/main';
import MemberCard from '../../components/cardComponent/memberCard';
import { useIsFocused } from '@react-navigation/native';
import * as Animatable from 'react-native-animatable';
import MemberCardSkeleton from '../../skeleton/memberCardSkeleton';
import { getMemberData } from '../../services';
import { searchFilter } from '../../utils';
import COLORS from '../../constants/color';

type Member = {
  id: number;
  get_selected_user: {
    name: string;
    mobile_no: string;
    email: string;
  };
};
type FilterData = {
  ageMin?: number;
  ageMax?: number;
  taluka?: string;
  qualification?: string;
  gender?: string;
  bloodGroup?: string;
  maritalStatus?: string;
  city?: string;
};
type MemberCardProps = {
  data: Member;
  type: 'Member';
};  
type MemberListProps = {
  id: number;
  type: 'Member';
};
const Members = () => {
  const refRBSheet = useRef();
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<boolean>(true);
  const [filterData, setFilterData] = useState<FilterData>({});
  const [refreshing, setRefreshing] = useState(true);
  const isFocused = useIsFocused();
  const [filterMemberData, setfilterMemberData] = useState<Member[]>([]);
  const [masterMemberData, setmasterMemberData] = useState<Member[]>([]);

  const filterType = [
    {
      FilterByAge: 0,
      name: 'Filter By Age',
      type: 'slider',
      placeholder: 'Age',
      key: 'age',
    },
    {
      FilterByTaluka: 0,
      name: 'Filter By Taluka',
      type: 'input',
      placeholder: 'Taluka',
      key: 'taluka',
    },
    {
      FilterByEducation: 0,
      name: 'Filter By Education',
      type: 'input',
      placeholder: 'Education',
      key: 'qualification',
    },
    {
      FilterByGender: 0,
      name: 'Filter By Gender',
      type: 'radio',
      placeholder: 'Gender',
      key: 'gender',
      values: ['Male', 'Female'],
    },
    {
      FilterByBloodGroup: 0,
      name: 'Filter By Blood Group',
      type: 'select',
      key: 'bloodGroup',
      placeholder: 'Blood Group',
    },
    {
      FilterByMaritalStatus: 0,
      name: 'Filter By Marital Status',
      type: 'radio',
      placeholder: 'Marital Status',
      key: 'maritalStatus',
      values: ['Married', 'Unmarried'],
    },
    {
      FilterByCity: 0,
      name: 'Filter By City',
      type: 'input',
      key: 'city',
      placeholder: 'City',
    },
  ];

  const handleSearch = (text: string) => {
    const filteredData = searchFilter(text, masterMemberData, [
      'get_selected_user.name',
      'get_selected_user.mobile_no',
      'get_selected_user.email',
    ]);
    setfilterMemberData(filteredData);
    setSearch(text);
  };

  const handleMemberData = async () => {
    try {
      const memberList = await getMemberData('MEMBER');
      setfilterMemberData(memberList);
      setmasterMemberData(memberList);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const renderThumb = () => (
    <View
      style={{
        backgroundColor: COLORS.primaryBackground,
        borderRadius: 200,
        width: 20,
        height: 20}}/>
  );
  const renderRail = () => (
    <View
      style={{
        borderColor: '#fc970020',
        borderRadius: 200,
        borderWidth: 5,
        width: '100%'}}/>
  );
  const renderRailSelected = () => (
    <View
      style={{
        borderColor: '#fc970080',
        backgroundColor: '#fc970080',
        borderRadius: 200,
        borderWidth: 5}}/>
  );

  const renderLabel = ({value}: {value: number}) => <Text>{value}</Text>;

  const handleValueChange = useCallback(
    (newLow: number, newHigh: number) => {
      const FilterDataSet = filterData;
      FilterDataSet.ageMin = newLow;
      FilterDataSet.ageMax = newHigh;
      setFilterData({ ...FilterDataSet });
    },
    [filterData],
  );

  const handlePress = () => setExpanded(!expanded);

  const renderItem = ({ item, index }: { item: Member; index: number }) => {
    return (
      <Animatable.View
        animation="fadeInUp" // **Added fade-in effect**
        duration={1000} // **Animation duration**
        delay={index * 20} // **Stagger delay based on index**
        style={styles.card}>
        <MemberCard data={item} key={item.id} type={'Member'} />
      </Animatable.View>
    );
  };

  useEffect(() => {
    handleMemberData();
  }, [isFocused]);
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.primaryBackground }}>
      <View style={mainStyles.layout}>
        <Animatable.View
          style={mainStyles.searchContainer}
          animation="fadeIn"
          duration={1000}>
          <TextInput
            placeholder="Search Member..."
            placeholderTextColor="#c0c0c0"
            keyboardType="default"
            value={search}
            onChangeText={e => handleSearch(e)}
            style={mainStyles.searchInput}
          />
        </Animatable.View>

        {!loading && filterMemberData.length === 0 && (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>
              {' '}
              No Data Available for selected year
            </Text>
          </View>
        )}
        {loading && (
          <FlatList
            data={[1, 1, 1, 1, 1, 1, 1, 1]}
            showsVerticalScrollIndicator={false}
            renderItem={() => <MemberCardSkeleton />}/>
        )}
        {!loading && filterMemberData.length !== 0 && (
          <FlatList
            data={filterMemberData}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            showsVerticalScrollIndicator={false}
            refreshing={refreshing}
            onRefresh={handleMemberData}/>)}

        <RBSheet
          ref={refRBSheet}
          animationType="slide"
          closeOnDragDown={false}
          dragFromTopOnly={true}
          height={Dimensions.get('window').height - 60}
          closeOnPressMask={false}
          customStyles={{
            wrapper: {
              backgroundColor: '#00000049',
            },
            draggableIcon: {
              backgroundColor: COLORS.primaryBackground,
              width: 70,
            },
            container: {
              backgroundColor: '#FFF',
              borderTopLeftRadius: 35,
              borderTopRightRadius: 35}}}>
          <View
            style={{ backgroundColor: '#FFf', height: '100%', padding: 10 }}>
            <View
              style={{
                width: '100%',
                height: 55,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                style={{
                  backgroundColor: COLORS.primaryBackground,
                  alignContent: 'center',
                  justifyContent: 'center',
                  borderRadius: 100,
                  width: 45,
                  height: 45,
                }}
                onPress={() => refRBSheet.current.close()}>
                <Icon
                  name="chevron-left"
                  size={20}
                  color="#FFF"
                  style={{ alignSelf: 'center' }}
                />
              </TouchableOpacity>
              <Text
                style={{
                  color: COLORS.primaryBackground,
                  fontSize: 24,
                  alignSelf: 'center',
                  textTransform: 'uppercase',
                  fontWeight: 'bold'}}>
                Filters
              </Text>
              <TouchableOpacity
                style={{
                  backgroundColor: COLORS.primaryBackground,
                  alignContent: 'center',
                  justifyContent: 'center',
                  borderRadius: 100,
                  width: 45,
                  height: 45,
                }}
                onPress={() => refRBSheet.current.close()}>
                <Icon
                  name="check"
                  size={20}
                  color="#FFF"
                  style={{ alignSelf: 'center' }}/>
              </TouchableOpacity>
            </View>
            <View style={{ marginTop: 10, paddingBottom: 20 }}>
              {filterType.map((filter, i) => {
                return (
                  <View key={filter.name} style={{ marginTop: 15 }}>
                    <List.Accordion
                      title={filter.name}
                      expanded={expanded === i}
                      onPress={() => {
                        if (expanded === i) {
                          handlePress();
                        } else {
                          setExpanded(i);
                        }
                      }}
                      style={{
                        backgroundColor: '#f2f2f2',
                        borderRadius: 5,
                        borderColor: '#f2f2f2',
                        borderWidth: 1}}>
                      {filter.type === 'input' && (
                        <View
                          style={{
                            padding: 10,
                            paddingLeft: 15,
                            backgroundColor: '#FFF',
                            borderRadius: 5}}>
                          <TextInput
                            keyboardType="default"
                            placeholder={filter.placeholder}
                            value={filterData[filter.key] ? filterData[filter.key] : ''}
                            onChangeText={e => {
                              const FilterDataSet = filterData;
                              FilterDataSet[filter.key] = e;
                              setFilterData({ ...FilterDataSet });
                            }}
                            style={{
                              width: '100%',
                              height: 40,
                              borderRadius: 5,
                              borderColor: '#f2f2f2',
                              borderWidth: 1,
                              padding: 10}}/>
                        </View>
                      )}
                      {filter.type === 'radio' && (
                        <View
                          style={{
                            padding: 10,
                            paddingLeft: 15,
                            backgroundColor: '#FFF',
                            borderRadius: 5}}>
                          <RadioButton.Group
                            onValueChange={e => {
                              const FilterDataSet = filterData;
                              FilterDataSet[filter.key] = e;
                              setFilterData({ ...FilterDataSet });
                            }}
                            value={filterData[filter.key]  ? filterData[filter.key] : ''}>
                            {filter.values.map((item, j) => (
                              <View
                                key={item.id}
                                style={{
                                  flexDirection: 'row',
                                  alignContent: 'center',
                                  alignItems: 'center',
                                  marginBottom: 5,
                                }}>
                                <RadioButton
                                  value={item}
                                  // style={{ backgroundColor: '#f2f2f2' }}
                                  color={COLORS.primaryBackground}/>
                                <Text style={{ marginLeft: 10 }}>{item}</Text>
                              </View>
                            ))}
                          </RadioButton.Group>
                        </View>
                      )}
                      {filter.type === 'slider' && (
                        <View
                          style={{
                            padding: 10,
                            paddingLeft: 15,
                            backgroundColor: '#FFF',
                            borderRadius: 5}}>
                          <RangeSlider
                            style={{
                              height: 80 }}
                            min={18}
                            max={65}
                            step={1}
                            renderThumb={renderThumb}
                            renderRail={renderRail}
                            renderRailSelected={renderRailSelected}
                            renderLabel={renderLabel }
                            onValueChanged={handleValueChange}
                          />
                        </View>
                      )}
                    </List.Accordion>
                  </View>
                );
              })}
            </View>
          </View>
        </RBSheet>
      </View>
    </View>
  );
};

export default Members;
