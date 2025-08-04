import { createDrawerNavigator } from "@react-navigation/drawer";
import React from "react";
import { useSelector } from "react-redux";
import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingScreen";
import { RootState } from "../store";

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  )};

  export default DrawerNavigator;