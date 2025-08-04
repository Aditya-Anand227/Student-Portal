import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import { RootState } from '../store';

export default function Signup() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  return (
    <View style={styles.container}>
      <Header title="Sign Up" menubar />
      <View style={styles.centered}>
        <Text style={styles.text}>Signup Screen (to be implemented)</Text>
      </View>
    </View>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: themeColors.onPrimary,
    fontSize: 20,
    fontWeight: 'bold',
  },
}); 