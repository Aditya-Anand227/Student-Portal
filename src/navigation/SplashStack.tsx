import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import SplashScreen from '../screens/SplashScreen';

const Stack = createStackNavigator();

const SplashStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="SplashScreen" component={SplashScreen} />
  </Stack.Navigator>
);

export default SplashStack; 