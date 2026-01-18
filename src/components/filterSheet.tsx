// FilterSheet.js
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
} from 'react-native';

import RangeSlider from 'rn-range-slider';
import { RadioButton, List } from 'react-native-paper';
import Dropdown from 'react-native-element-dropdown'; // Assuming you're using this package
import styles from '../assets/style/member';
import COLORS from '../constants/color';

type FilterSheetProps = {
  refRBSheet: React.RefObject<any>;
  setRefresh: (refresh: boolean) => void;
  refresh: boolean;

};
const FilterSheet: React.FC<FilterSheetProps> = ({ refRBSheet, setRefresh, refresh }) => {
  const [filterData, setFilterData] = useState({});
  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(0);

  const handleValueChange = useCallback(
    (newLow: number, newHigh: number) => {
      setLow(newLow);
      setHigh(newHigh);

      const FilterDataSet
       = filterData;
      FilterDataSet.ageMin = newLow;
      FilterDataSet.ageMax = newHigh;
      setFilterData({ ...FilterDataSet });
    },
    [filterData],
  );

  const filterType = [
    { name: 'Age', type: 'slider' },
    {
      name: 'Gender',
      type: 'radio',
      values: ['Male', 'Female'],
      key: 'gender',
      placeholder: 'Gender',
    },
    {
      name: 'Blood Group',
      type: 'dropdown',
      key: 'blood_group',
      placeholder: 'Select Blood Group',
    },
  ];

  return (
    <View style={{ backgroundColor: '#FFF', height: '100%', padding: 10 }}>
      <View >
        <Text >Member Filter</Text>
        <TouchableOpacity onPress={() => refRBSheet.current.close()}>
          <Image
           
            source={require('../../assets/Group_8169.png')}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ marginHorizontal: 0 }}>
        {filterType.map((d, i) => {
          // Extract keyboardType based on placeholder
          const keyboardType = d.placeholder === 'Age' ? 'numeric' : 'default';

          return (
            <View key={d.name} style={{ borderRadius: 20 }}>
              <List.Section>
                <List.Accordion
                  key={d.name}
                  theme={{ colors: { primary: '#000' } }}
                  title={d.name}
               
                >
                  <View >
                    {d.type === 'slider' && (
                      <View >
                        <RangeSlider
                          gravity="center"
                          min={0}
                          max={120}
                          step={1}
                          onValueChanged={handleValueChange}
                          style={{ padding: 0, marginVertical: 20 }}
                          renderThumb={() => <View/>}
                          renderRail={() => <View  />}
                          renderLabel={value => <Text>{value}</Text>}
                          allowLabelOverflow
                          floatingLabel
                          renderRailSelected={() => (
                            <View />
                          )}
                        />
                        <View >
                          <Text >{low}</Text>
                          <Text >{high}</Text>
                        </View>
                      </View>
                    )}

                    {d.type === 'input' && (
                      <TextInput
                        style={styles.input}
                        onChangeText={e => {
                          const FilterDataSet = filterData;
                          FilterDataSet[d.key] = e;
                          setFilterData({ ...FilterDataSet });
                        }}
                        value={filterData[d.key]}
                        autoComplete="off"
                        placeholder={d.placeholder}
                        placeholderTextColor="#c0c0c0"
                        keyboardType={keyboardType}
                      />
                    )}

                    {d.type === 'radio' && (
                      <View >
                        <Text >{d.placeholder}</Text>
                        {d.values.map(value => (
                          <View key={value}>
                            <RadioButton
                              value={value}
                              uncheckedColor={COLORS.primaryBackground}
                              color={COLORS.primaryBackground}
                              status={
                                filterData[d.key] === value
                                  ? 'checked'
                                  : 'unchecked'
                              }
                              onPress={() => {
                                const FilterDataSet = filterData;
                                FilterDataSet[d.key] = value;
                                setFilterData({ ...FilterDataSet });
                              }}
                            />
                            <Text>{value}</Text>
                          </View>
                        ))}
                      </View>
                    )}

                    {d.type === 'dropdown' && (
                      <Dropdown
                        style={styles.input}
                        data={[
                          { label: 'A+', value: 'A+' },
                          { label: 'A-', value: 'A-' },
                          { label: 'B+', value: 'B+' },
                          { label: 'B-', value: 'B-' },
                          { label: 'O+', value: 'O+' },
                          { label: 'O-', value: 'O-' },
                          { label: 'AB+', value: 'AB+' },
                          { label: 'AB-', value: 'AB-' },
                        ]}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Blood Group"
                        placeholderStyle={{ color: '#c0c0c0' }}
                        selectedTextStyle={{ color: '#000' }}
                        searchPlaceholder="Search..."
                        value={filterData[d.key]}
                        onChange={item => {
                          const FilterDataSet = filterData;
                          FilterDataSet[d.key] = item.value;
                          setFilterData({ ...FilterDataSet });
                        }}
                      />
                    )}
                  </View>
                </List.Accordion>
              </List.Section>
            </View>
          );
        })}

        <View style={styles.filterButtons}>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => {
              refRBSheet.current.close();
              setFilterData({});
              setLow(0);
              setHigh(0);
              setRefresh(!refresh);
            }}
          >
            <Text style={styles.clearButtonText}>Clear Filter</Text>
          </TouchableOpacity>
          <TouchableOpacity
            
            onPress={() => {
              refRBSheet.current.close();
              setRefresh(!refresh);
            }}
          >
            <Text >Apply Filter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default FilterSheet;
