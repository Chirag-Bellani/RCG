import React, { createContext, useEffect, useState, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiPost, saveAuthToken } from '../services/env/apiUtility';

type AuthContextType = {
  login: (mobileNumber: string) => Promise<void>;
  logout: () => Promise<void>;  
  isLoading: boolean;
  userToken: string | null;
  userInfo: any;
  loginError: string;
};
export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [userToken, setUserToken] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState(null);
  const [loginError, setLoginError] = useState('');

  const login = async (mobileNumber: string) => {
    setIsLoading(true);
    try {
      const fcmToken = await AsyncStorage.getItem('fcmToken');

      const formData = new FormData();
      formData.append('mobile_no', mobileNumber);
      formData.append('fcm_token', fcmToken);

      const response = await apiPost('authenticate-user', formData);

      if (response.success) {
        setUserInfo(response.data);
        setUserToken(response.data.api_token);

        await AsyncStorage.setItem('userInfo', JSON.stringify(response.data));
        await saveAuthToken(response.data.api_token);

        const token = await AsyncStorage.getItem('authToken');
        console.log('tokenContext', token);
      } else {
        setLoginError(response.message);
      }
    } catch (error) {
      setLoginError('Invalid username or password');
      console.error('Login Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isLoggedIn = async () => {
    try {
      setIsLoading(true);
      const token = await AsyncStorage.getItem('authToken');
      const storedUserInfo = await AsyncStorage.getItem('userInfo');
      const parsedUserInfo = JSON.parse(storedUserInfo as string);

      if (parsedUserInfo) {
        setUserToken(token);
        setUserInfo(parsedUserInfo);
      }

      setIsLoading(false);
    } catch (e) {
      console.error('isLoggedIn error:', e);
    }
  };

  const logout = async () => {
    console.log('___________logout________');
    setIsLoading(true);

    try {
      const response = await apiPost('logout-user');

      if (response.success) {
        setUserToken(null);
        await AsyncStorage.removeItem('authToken');
        await AsyncStorage.removeItem('userInfo');
        setLoginError('');
        isLoggedIn();
      }
    } catch (error) {
       if (error instanceof Error)
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  const authContextValue = useMemo(
    () => ({
      login,
      logout,
      isLoading,
      userToken,
      userInfo, // ✅ include this if needed
      loginError,
    }),
    [login, logout, isLoading, userToken, userInfo, loginError],
  );

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};
