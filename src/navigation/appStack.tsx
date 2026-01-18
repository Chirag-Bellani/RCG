import React from 'react';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';
import BottomNavBar from './bottomNavBar';
import Business from '../screens/business/business';
import { SafeAreaView, StatusBar } from 'react-native';
import DetailsPage from '../screens/details/detailsPage';
import BusinessList from '../screens/business/businessList';
import BODList from '../screens/bod/bodList';
import Members from '../screens/member/member';
import EventList from '../screens/event/eventList';
import AchivementList from '../screens/achivement/achivementList';
import BloodList from '../screens/blood/bloodList';
import ProjectList from '../screens/projects/projectsList';
import JobListHome from '../screens/jobs/jobHome';
import MeetingHome from '../screens/meeting/meetingHome';
import MeetingDetails from '../screens/meeting/meetingDetails';
import BusinessDetails from '../screens/business/businessDetails';
import NotificationScreen from '../screens/notificaiton/notificationScreen';
import ExchangeList from '../screens/exchange/exchangeList';
import ExchangeDetailPage from '../screens/exchange/exchangeDetailsPage';
import MemberProfile from '../screens/profile/memberProfile';
import COLORS from '../constants/color';
import { AppStackParamList } from './navigationType';

const Stack = createStackNavigator<AppStackParamList> ();

const AppStack = () => {
  return (
    <>
      <SafeAreaView
        style={{ flex: 0, backgroundColor: COLORS.primaryBackground }}
      />
      <SafeAreaView
        style={{ flex: 1, backgroundColor: COLORS.secondaryBackground }}
      >
        <StatusBar
          barStyle="light-content" // or "dark-content"
          backgroundColor={COLORS.primaryBackground} // Change to your desired color
        />
        <Stack.Navigator
          screenOptions={{
            ...TransitionPresets.SlideFromRightIOS, // You can choose other presets as well
          }}
        >
          <Stack.Screen
            name="BottomNav"
            component={BottomNavBar}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="DetailsPage"
            component={DetailsPage}
            options={{
              headerShown: true,
              headerTitle: 'Details',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="Business"
            component={Business}
            options={{
              headerTitle: 'BUSINESS CATEGORIES',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="BusinessList"
            component={BusinessList}
            options={{
              headerTitle: 'ALL BUSINESS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />

          <Stack.Screen
            name="Members"
            component={Members}
            options={{
              headerTitle: 'CLUB MEMBERS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="BODList"
            component={BODList}
            options={{
              headerTitle: 'CLUB BOD',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="JobListHome"
            component={JobListHome}
            options={{
              headerTitle: 'JOBS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="EventList"
            component={EventList}
            options={{
              headerTitle: 'EVENTS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="AchivementList"
            component={AchivementList}
            options={{
              headerTitle: 'AWARDS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="BloodList"
            component={BloodList}
            options={{
              headerTitle: 'BLOOD HELP',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="ProjectList"
            component={ProjectList}
            options={() => ({
              headerTitle: 'PROJECT SHOWCASE',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            })}
          />

          <Stack.Screen
            name="BusinessDetails"
            component={BusinessDetails}
            options={{
              headerTitle: 'BUSSINESS DETAILS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="MeetingHome"
            component={MeetingHome}
            options={{
              headerTitle: 'MEETINGS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="MeetingDetails"
            component={MeetingDetails}
            options={{
              headerTitle: 'MEETING DETAILS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="NotificationScreen"
            component={NotificationScreen}
            options={{
              headerTitle: 'NOTIFICATION',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="ExchangeList"
            component={ExchangeList}
            options={{
              headerTitle: 'R.I.D.E',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="ExchangeDetailPage"
            component={ExchangeDetailPage}
            options={{
              headerTitle: 'R.I.D.E DETAILS',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
          <Stack.Screen
            name="MemberProfile"
            component={MemberProfile}
            options={{
              headerTitle: 'MEMBER PROFILE',
              headerTintColor: '#fff',
              headerBackTitleVisible: false,
              headerStyle: {
                backgroundColor: COLORS.primaryBackground,
              },
            }}
          />
        </Stack.Navigator>
      </SafeAreaView>
    </>
  );
};

export default AppStack;
