import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import DetailsCard from '../components/detailsCard';
import Header from '../components/Header';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { useMyCourses } from '../hooks/queries/useCourses';
import { useHideTabBar } from '../hooks/useHideTabBar';
import { RootState } from '../store';

export default function MyCourses() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const { data: courses, isLoading, isError, error, refetch } = useMyCourses();
  const [refreshing, setRefreshing] = React.useState(false);
  const navigation = useNavigation();


  
  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  useHideTabBar();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Courses" menubar />
      <View style={styles.heroSection}>
        <Text style={styles.heroMain}>
          Your Learning Journey <Text style={styles.heroEmoji}>📚</Text>
        </Text>
        <Text style={styles.heroSub}>All the courses you are enrolled in</Text>
      </View>
      {isLoading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={themeColors.secondary} />
        </View>
      ) : isError ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: 'red' }}>Error loading courses: {error?.message || 'Unknown error'}</Text>
        </View>
      ) : (
        <FlatList
          data={courses}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ padding: spacing.major, }}
          renderItem={({ item }) => <DetailsCard course={item} />}
          ListEmptyComponent={<Text style={{ color: themeColors.onPrimary, textAlign: 'center', marginTop: 40 }}>No courses found.</Text>}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[themeColors.secondary]}
              tintColor={themeColors.secondary}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  heroSection: {
    // backgroundColor: themeColors.surface,
    borderRadius: spacing.major,
    padding: spacing.major,
    marginHorizontal: spacing.minor,
    marginTop: spacing.major,
    alignItems: 'center',
    shadowColor: themeColors.surface,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  heroMain: {
    ...fontStyle.Major_Title,
    color: themeColors.secondary,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.08)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 2,
  },
  heroEmoji: {
    fontSize: 32,
  },
  heroSub: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontSize: 20,
    opacity: 0.7,
    textAlign: 'center',
  },
});
