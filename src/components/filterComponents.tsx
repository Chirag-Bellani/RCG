// FilterComponents.js
import React from 'react';
import { View, Text } from 'react-native';
import RangeSlider from 'rn-range-slider';
import styles from '../assets/style/member';

type CustomRangeSliderProps = {
    low: number;
    high: number;
    handleValueChange: (low: number, high: number) => void;

};
export const CustomRangeSlider: React.FC<CustomRangeSliderProps> = ({ low, high, handleValueChange }) => (
    <View style={{ paddingHorizontal: 20 }}>
        <RangeSlider
            gravity={'center'}
            min={0}
            max={120}
            step={1}
            onValueChanged={handleValueChange}
            style={{ padding: 0, marginVertical: 20 }}
            renderThumb={() => <View  />}
            renderRail={() => <View  />}
            renderLabel={value => <Text>{value}</Text>}
            allowLabelOverflow={true}
            floatingLabel={true}
            renderRailSelected={() => <View  />}
        />
        <View >
            <Text >{low}</Text>
            <Text >{high}</Text>
        </View>
    </View>
);
