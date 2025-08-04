import { createDrawerNavigator } from "@react-navigation/drawer";
import React from "react";
import ProfileScreen from "../screens/ProfileScreen";
import TabNavigator from "./TabNavigation";

const Drawer = createDrawerNavigator();

const CombinedNavigation = () => (
    <Drawer.Navigator screenOptions={{headerShown: false}}>
      <Drawer.Screen name="Main Tabs" component={TabNavigator} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
    </Drawer.Navigator>
  );

  export default CombinedNavigation;