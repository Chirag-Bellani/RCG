import { View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import MeetingList from './meetingList';
import COLORS from '../../constants/color';

const MeetingHome = () => {
  const Topbar = createMaterialTopTabNavigator();

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.primaryBackground }}>
      <Topbar.Navigator
        // tabBar={(props) => <CustomHeader {...props} />}
        screenOptions={{
          tabBarStyle: {
            borderTopRightRadius: 40,
            borderTopLeftRadius: 40,
          },
          tabBarActiveTintColor: COLORS.primaryBackground,
          tabBarInactiveTintColor: 'grey',
          tabBarLabelStyle: {
            fontSize: 15,
            padding: 3,
            fontWeight: '600',
            textTransform: 'capitalize',
          },
          tabBarIndicatorStyle: {
            backgroundColor: COLORS.primaryBackground,
            height: 2,
          },
        }}
      >
        <Topbar.Screen
          name="Upcoming"
          component={MeetingList}
          options={{ title: 'Upcoming' }}
          initialParams={{ status: 'Upcoming' }}
        />
        <Topbar.Screen
          name="Completed"
          component={MeetingList}
          options={{ title: 'Completed' }}
          initialParams={{ status: 'Completed' }}
        />
      </Topbar.Navigator>
    </View>
  );
};

export default MeetingHome;
