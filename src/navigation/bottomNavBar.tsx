import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import Home from '../screens/home/home';
import NewsList from '../screens/news/newsList';
import Profile from '../screens/profile/profile';
import CustomTabBar from '../components/customTabBar';
import COLORS from '../constants/color';
import { AppStackScreenProps, BottomTabParamList } from './navigationType';


type RenderCustomTabBarProps = {
  state: any;
  descriptors: any;
  navigation: any;
};
const Tab = createBottomTabNavigator<BottomTabParamList>();

// ✅ Moved outside to fix sonar warning
const RenderCustomTabBar = (props: RenderCustomTabBarProps) => <CustomTabBar {...props} />;

const HeaderRightButton = ({ onPress }: { onPress: () => void }) => {
  return (
    <TouchableOpacity onPress={onPress} style={{ marginRight: 10 }}>
      <Icon name="notifications-outline" size={25} color="#fff" />
    </TouchableOpacity>
  );
};

const AppNavigator: React.FC<AppStackScreenProps<'BottomNav'>> = ({
  navigation,
}) => {
  return (
    <Tab.Navigator
      tabBar={RenderCustomTabBar}
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          let iconSize = route.name === 'Home' ? 30 : 25;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'NewsList') {
            iconName = focused ? 'newspaper' : 'newspaper-outline';
          }

          return <Icon name={iconName || ""} size={iconSize} color={color} />;
        },
        tabBarActiveTintColor: '#ED8C1F',
        tabBarInactiveTintColor: 'gray',
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      })}
    >
      <Tab.Screen
        name="NewsList"
        component={NewsList}
        options={{
          headerTitle: 'News',
          headerTintColor: '#fff',
          headerStyle: {
            backgroundColor: COLORS.primaryBackground,
          },
        }}
      />
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          headerTitle: 'ROTARACT',
          headerTintColor: '#fff',
          headerTitleAlign: 'left',
          headerStyle: {
            backgroundColor: COLORS.primaryBackground,
          },
          headerRight: () => (
            <HeaderRightButton
              onPress={() => navigation.navigate('NotificationScreen')}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    elevation: 0,
    backgroundColor: 'red',
    borderRadius: 0,
    height: 70,
  },
});
