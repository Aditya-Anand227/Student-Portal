import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import BlogDetails from '../screens/BlogDetails';
import Blogs from '../screens/Blogs';
import Carts from '../screens/Carts';
import CourseDetails from '../screens/CourseDetails';
import MyCourses from '../screens/MyCourses';
import PaymentScreen from '../screens/payment';
import PaymentInfo from '../screens/PaymentInfo';
import SettingScreen from '../screens/SettingScreen';
import SkillDetails from '../screens/SkillDetails';
import SkillEnhancer from '../screens/SkillEnhancer';
import TransactionsScreen from '../screens/TransactionsScreen';

const Stack = createStackNavigator();

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="SettingScreen" component={SettingScreen} />
    <Stack.Screen name="Carts" component={Carts} />
    <Stack.Screen name="CourseDetails" component={CourseDetails} />
    <Stack.Screen name="MyCourses" component={MyCourses} />
    <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
    <Stack.Screen name="PaymentInfo" component={PaymentInfo} />
    <Stack.Screen name="Transactions" component={TransactionsScreen} />
    <Stack.Screen name="SkillEnhancer" component={SkillEnhancer} />
    <Stack.Screen name="SkillDetails" component={SkillDetails} />
    <Stack.Screen name="BlogDetails" component={BlogDetails} />
    <Stack.Screen name="Blogs" component={Blogs} />
  </Stack.Navigator>
);

export default ProfileStack; 