import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

type SplashStackParamList = {
  Splash: undefined;
  Login: undefined;
  Main: undefined;
};

export default function SplashScreen() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  return (
    <View style={[styles.container, { backgroundColor: themeColors.splash }]}> 
      <Image
        source={require('../../assets/images/desunacademy.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {   
    width: 300,
    height: 300,
  },
});
