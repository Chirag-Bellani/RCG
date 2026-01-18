import {View} from 'react-native';
import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import JobList from './jobsList';
import COLORS from '../../constants/color';

const JobListHome = () => {
  const Topbar = createMaterialTopTabNavigator();

  return (
    <View style={{flex: 1, backgroundColor: COLORS.primaryBackground}}>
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
        }}>
        <Topbar.Screen
          name="PrivateJobList"
          component={JobList}
          options={{title: 'Private'}}
          initialParams={{status: 'Private'}}
        />
        <Topbar.Screen
          name="GovernmentJobList"
          component={JobList}
          options={{title: 'Goverment'}}
          initialParams={{status: 'Government'}}
        />
      </Topbar.Navigator>
    </View>
  );
};

export default JobListHome;
