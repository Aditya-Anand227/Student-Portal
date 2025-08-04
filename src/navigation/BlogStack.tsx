import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import BlogDetails from '../screens/BlogDetails';
import Blogs from '../screens/Blogs';

const Stack = createStackNavigator();

const BlogStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Blogs" component={Blogs} />
    <Stack.Screen name="BlogDetails" component={BlogDetails} />
  </Stack.Navigator>
);

export default BlogStack; 