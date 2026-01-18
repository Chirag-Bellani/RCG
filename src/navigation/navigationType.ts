import { CompositeNavigationProp, RouteProp } from '@react-navigation/native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import {
  BottomTabNavigationProp,
  BottomTabScreenProps as RNBottomTabScreenProps,
} from '@react-navigation/bottom-tabs';

export type AuthStackParamList = {
  Splace: undefined;
  OTPView: undefined;
};

export type AppStackParamList = {
  BottomNav: undefined;

  DetailsPage: undefined;

  Business:
    | {
        ids?: number;
      }
    | undefined;

  BusinessList: {
    type: {
      id: number;
      name?: string;
    };
  };

  Members: undefined;
  BODList: undefined;
  JobListHome: undefined;
  EventList: undefined;
  AchivementList: undefined;
  BloodList: undefined;
  ProjectList: undefined;

  BusinessDetails: undefined;

  MeetingHome: undefined;
  MeetingDetails: undefined;

  NotificationScreen: undefined;

  ExchangeList: undefined;
  ExchangeDetailPage: undefined;

  MemberProfile: undefined;
};
export type BottomTabParamList = {
  NewsList: undefined;
  Home: undefined;
  Profile: undefined;
};

export type RootNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<BottomTabParamList>,
  NativeStackNavigationProp<AppStackParamList>
>;

// Props for Screens with Navigation & Route
export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;
export type AppStackScreenProps<T extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, T>;

export type BottomTabScreenProps<T extends keyof BottomTabParamList> =
  RNBottomTabScreenProps<BottomTabParamList, T>;

// Route Props (If you only need route, without navigation)
export type AuthStackRouteProp<T extends keyof AuthStackParamList> = RouteProp<
  AuthStackParamList,
  T
>;
export type AppStackRouteProp<T extends keyof AppStackParamList> = RouteProp<
  AppStackParamList,
  T
>;
export type TabWithStackNavProp<T extends keyof BottomTabParamList> =
  CompositeNavigationProp<
    BottomTabNavigationProp<BottomTabParamList, T>,
    NativeStackNavigationProp<AppStackParamList>
  >;
