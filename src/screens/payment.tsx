import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import DetailsCard from '../components/detailsCard';
import spacing from '../constants/spaceing';
import { RootState } from '../store';

const dummyPaidCourses = [
  { id: 1, name: 'React Native Basics', price_rendered: '$99' },
  { id: 2, name: 'Advanced JavaScript', price_rendered: '$120' },
];

const dummyPendingCourses = [
  { id: 3, name: 'UI/UX Design', price_rendered: '$80' },
  { id: 4, name: 'Python for Beginners', price_rendered: '$60' },
];

export default function PaymentScreen() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const [selectedTab, setSelectedTab] = useState<'paid' | 'pending'>('paid');

  const dataToShow = selectedTab === 'paid' ? dummyPaidCourses : dummyPendingCourses;

  const renderTabs = () => (
    <View style={styles.tabBar}>
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => setSelectedTab('paid')}
        activeOpacity={0.8}
      >
        <Text style={styles.tabText}>Paid</Text>
        <View style={[styles.tabIndicator, selectedTab === 'paid' && styles.tabIndicatorActive]} />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => setSelectedTab('pending')}
        activeOpacity={0.8}
      >
        <Text style={styles.tabText}>Pending</Text>
        <View style={[styles.tabIndicator, selectedTab === 'pending' && styles.tabIndicatorActive]} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payments" menubar />
      {renderTabs()}
      <View style={{ flex: 1, padding: spacing.minor }}>
        <FlatList
          data={dataToShow}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <DetailsCard course={item} />
          )}
          ListEmptyComponent={<Text style={{ color: themeColors.onPrimary, textAlign: 'center', marginTop: 40 }}>No courses found.</Text>}
        />
      </View>
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    borderRadius: 0,
    marginHorizontal: spacing.minor,
    marginTop: spacing.minor,
    marginBottom: spacing.minor,
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: themeColors.section,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  tabText: {
    color: themeColors.onPrimary,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  tabIndicator: {
    height: 3,
    width: '80%',
    backgroundColor: 'transparent',
    borderRadius: 2,
  },
  tabIndicatorActive: {
    backgroundColor: themeColors.secondary,
  },
}); 