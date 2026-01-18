import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import COLORS from '../../constants/color';

const RadioButtons = props => {
  const radioPress = () => {
    props.setChecked(props?.item?.id);
  };
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 5,
      }}
    >
      <TouchableOpacity onPress={radioPress}>
        <View
          style={[
            {
              height: 24,
              width: 24,
              borderRadius: 12,
              borderWidth: 2,
              borderColor: COLORS.primaryBackground,
              alignItems: 'center',
              justifyContent: 'center',
            },
            props.style,
          ]}
        >
          {props?.checked === props?.item?.id && (
            <View
              style={{
                height: 12,
                width: 12,
                borderRadius: 6,
                backgroundColor: COLORS.primaryBackground,
              }}
            />
          )}
        </View>
      </TouchableOpacity>
      <Text
        style={{
          marginLeft: 5,
          color: '#000',
        }}
      >
        {props?.item?.label}
      </Text>
    </View>
  );
};

export default RadioButtons;
