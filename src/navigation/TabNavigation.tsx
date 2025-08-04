import { Ionicons } from '@expo/vector-icons';
import Zocial from '@expo/vector-icons/Zocial';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import BlogStack from './BlogStack';
import MainStack from './MainStack';
import ProfileStack from './ProfileStack';

const Tab = createBottomTabNavigator();

const TabNavigator = () => (
    <Tab.Navigator 
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Courses') {
            iconName = focused ? 'book' : 'book-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          } else if (route.name === 'Blogs') {
            return <Zocial name="blogger" size={size} color={color} />;
          } else {
            iconName = 'book';
            return <Ionicons name={iconName} size={size} color={color} />;
          }
        },
      })}
    >
      <Tab.Screen name="Courses" component={MainStack}  />
      <Tab.Screen name="Blogs" component={BlogStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );

  export default TabNavigator;