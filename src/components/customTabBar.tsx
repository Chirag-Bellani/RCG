// CustomTabBar.js
import React, { use } from 'react';
import {
  View,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import COLORS from '../constants/color';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CustomTabBar = props => {
  const TAB_HEIGHT = 70;
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.container,
        {
          height: TAB_HEIGHT + insets.bottom,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <ImageBackground
        source={require('../assets/image/navBottom-removebg-preview.png')}
        style={styles.background}
      >
        {props.state.routes.map((route, index) => {
          const { options } = props.descriptors[route.key];

          const isFocused = props.state.index === index;

          const onPress = () => {
            const event = props.navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              props.navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            props.navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          let iconName;
          let iconSize = 25; // Default icon size

          if (route.name === 'Home') {
            iconName = isFocused ? 'home' : 'home-outline';
            iconSize = 45; // Bigger icon size for Home
          } else if (route.name === 'Profile') {
            iconName = isFocused ? 'person' : 'person-outline';
          } else if (route.name === 'NewsList') {
            iconName = isFocused ? 'newspaper' : 'newspaper-outline';
          }

          return (
            <TouchableOpacity
              key={route.name}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tab}
            >
              <Icon
                name={iconName}
                size={iconSize}
                color={isFocused ? COLORS.primaryBackground : 'gray'}
              />
            </TouchableOpacity>
          );
        })}
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 70,
    zIndex: 1,
  },
  background: {
    flex: 1,
    flexDirection: 'row',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderTopWidth: 10,
    borderTopColor: 'transparent',
  },
});

export default CustomTabBar;
