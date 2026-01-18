import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from '../screens/login/splash';
import OTPView from '../screens/login/otpView';
import { StatusBar } from 'react-native';
import COLORS from '../constants/color';
import { AuthStackParamList } from './navigationType';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => {
  return (
    <>
      <StatusBar
        barStyle="light-content" // or "dark-content"
        backgroundColor={COLORS.primaryBackground} // Change to your desired color
      />
      <Stack.Navigator>
        <Stack.Screen
          name="Splace"
          component={Splash}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="OTPView"
          component={OTPView}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </>
  );
};
export default AuthStack;
