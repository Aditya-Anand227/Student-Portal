import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Login from '../screens/Login';
import { RootState } from '../store';
import { restoreToken, updateUserDetails } from '../store/reducers/authSlice';
import { getAsyncData } from '../utils/asyncStroage';
import CombinedNavigation from './CombineNavigation';
import SplashStack from './SplashStack';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const [splashVisible, setSplashVisible] = useState<boolean>(true);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [initialRoute, setInitialRoute] = useState<'Login' | 'Main'>('Login');
  const token = useSelector((state: RootState) => state.authReducer.userToken);
  const dispatch = useDispatch();

  useEffect(() => {
    setTimeout(() => {
      setSplashVisible(false);
    }, 2000);
  }, []);

  useEffect(() => {
    if (!splashVisible) {
      const checkAuth = async () => {
        let userToken = token;
        if (!userToken) {
          userToken = await getAsyncData('auth_token');
          if (userToken) {
            dispatch(restoreToken({ token: userToken, signType: 'student' }));
          }
        }
        const userDetails = await getAsyncData('user_details');
        if (userDetails) {
          dispatch(updateUserDetails({ userDetails }));
        }
        setInitialRoute(userToken ? 'Main' : 'Login');
        setCheckingAuth(false);
      };
      checkAuth();
    }
  }, [splashVisible]);

  if (splashVisible || checkingAuth) {
    return (
      <NavigationContainer>
        <SplashStack />
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Main" component={CombinedNavigation} />
      </Stack.Navigator>
    </NavigationContainer>
  );
} 