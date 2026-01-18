// CustomHeader.js
import React from 'react';
import { StyleSheet, ImageBackground } from 'react-native';
import BottomNavBar from './BottomNavBar';

const CustomHeader = props => {
  return (
    <ImageBackground
      source={require('../../assets/image/navBottom-01.png')} // Replace with your image
      style={styles.tabBar}>
      <BottomNavBar {...props} />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 60, // Adjust height as needed
  },
});

export default CustomHeader;
