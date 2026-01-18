import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import COLORS from '../../constants/color';

const HOFModule = props => {
  const { HOF } = props;

  return (
    <View style={{ height: '70%', marginVertical: 10, padding: 20 }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 70 }}>
        {HOF.map((d, i) => (
          <View
            key={d.id}
            style={{
              padding: 10,
              borderBottomColor: '#70707010',
              borderBottomWidth: 1,
            }}
          >
            <Text
              style={{
                color: '#979797',
                fontSize: 16,
                fontWeight: '500',
                marginVertical: 2,
              }}
            >
              {d.title}
            </Text>
            <Text
              style={{
                color: COLORS.primaryBackground,
                fontSize: 17,
                fontWeight: '500',
                marginVertical: 2,
              }}
            >
              {d.value}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};
export default HOFModule;
