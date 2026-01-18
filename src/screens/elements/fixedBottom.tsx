import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
const { height } = Dimensions.get('window');

const FixedBottom = ({ children }: { children: React.ReactNode }) => {
  const bottomOffset = height > 700 ? height * 0.15 : height * 0.25;

  return (
    <View style={[styles.container, { bottom: bottomOffset }]}>{children}</View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',

    left: 0,
    right: 0,
    justifyContent: 'center', // Center children vertically
    alignItems: 'center', // Center children horizontally
  },
  btn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default FixedBottom;
