import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Alert, FlatList, Image, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import Loader from '../components/Loader';
import ReusableFormPopup from '../components/ReusableFormPopup';
import { Fonts } from '../constants/fontFamily';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { useCourses } from '../hooks/queries/useCourses';
import { RootState } from '../store';

type MainStackParamList = {
  Courses: undefined;
  CourseDetails: { id: number };
};

export default function Courses() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const navigation = useNavigation<StackNavigationProp<MainStackParamList>>();

  const { data: courses, isLoading, isError, error, refetch } = useCourses();
  const [refreshing, setRefreshing] = React.useState(false);
  const [selectedTab, setSelectedTab] = React.useState<'current' | 'upcoming'>('current');
  const [formPopupVisible, setFormPopupVisible] = React.useState(false);

  // Dummy data for upcoming courses
  const upcomingCourses = [
    {
      id: 101,
      name: 'Design Course',
      price_rendered: '$99',
      instructor: { name: 'Jane Doe', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
      duration: '4 weeks',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
      referAmount: 5,
    },
    {
      id: 102,
      name: 'Grooming Course',
      price_rendered: '$79',
      instructor: { name: 'John Smith', avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
      duration: '3 weeks',
      image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=400&q=80',
      referAmount: 7,
    },

    {
      id: 103,
      name: 'Photography Basics',
      price_rendered: '$120',
      instructor: { name: 'Emily Clark', avatar: 'https://randomuser.me/api/portraits/women/46.jpg' },
      duration: '5 weeks',
      image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
      referAmount: 10,
    },

    {
      id: 107,
      name: 'Public Speaking',
      price_rendered: '$60',
      instructor: { name: 'Michael Lee', avatar: 'https://randomuser.me/api/portraits/men/47.jpg' },
      duration: '2 weeks',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80',
      referAmount: 3,
    },

    {
      id: 104,
      name: 'Public Speaking',
      price_rendered: '$60',
      instructor: { name: 'Michael Lee', avatar: 'https://randomuser.me/api/portraits/men/47.jpg' },
      duration: '2 weeks',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80',
      referAmount: 4,
    },

    {
      id: 105,
      name: 'Public Speaking',
      price_rendered: '$60',
      instructor: { name: 'Michael Lee', avatar: 'https://randomuser.me/api/portraits/men/47.jpg' },
      duration: '2 weeks',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80',
      referAmount: 6,
    },

    {
      id: 106,
      name: 'Public Speaking',
      price_rendered: '$60',
      instructor: { name: 'Michael Lee', avatar: 'https://randomuser.me/api/portraits/men/47.jpg' },
      duration: '2 weeks',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80',
      referAmount: 5,
    },
  ];

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    if (refetch) {
      await refetch();
    }
    setRefreshing(false);
  }, [refetch]);

  const handleReferSubmit = (data: { name: string; email: string; phone: string }) => {
    
    const referenceId = 'REF' + Date.now();
    Alert.alert(
      'Reference Submitted',
      `Thank you, your reference has been submitted!\nReference ID: ${referenceId}`
    );
  };

  const renderCourse = ({ item }: any) => (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={() => {
        if (selectedTab === 'current') {
          navigation.navigate('CourseDetails', { id: item.id });
        } else {
          Alert.alert('Coming soon!', 'This course is not yet available.');
        }
      }}
      style={styles.cardTouchable}
    >
      
      <LinearGradient
        colors={[themeColors.surface, themeColors.background, themeColors.surface]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardHorizontalModern}
      >
        <Image source={{ uri: item.image }} style={styles.courseImageModern} resizeMode="cover" />
        <View style={styles.infoWrapperModern}>
          <View style={styles.courseTitleRowModern}>
            <Text style={styles.courseNameModern} numberOfLines={2}>{item.name}</Text>
            <Text style={styles.priceModern}>{item.price_rendered}</Text>
          </View>
          <View style={styles.rowModern}>
            <Image source={{ uri: item.instructor?.avatar }} style={styles.avatarModern} />
            <Text style={styles.instructorNameModern}>{item.instructor?.name}</Text>
          </View>
          <Text style={styles.durationModern}>Duration: {item.duration}</Text>
          {selectedTab === 'upcoming' && (
            <TouchableOpacity
              style={styles.referButton}
              onPress={e => {
                e.stopPropagation && e.stopPropagation();
                setFormPopupVisible(true);
              }}
            >
              <Text style={styles.referButtonText}>
                Refer to get
                <Text style={{ color: 'yellow', fontWeight: 'bold',  }}>${item.referAmount}</Text>
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  // Tab bar portion
  const renderTabs = () => (
    <View style={styles.tabBar}>
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => setSelectedTab('current')}
        activeOpacity={0.8}
      >
        <Text style={styles.tabText}>Current Courses</Text>
        <View style={[styles.tabIndicator, selectedTab === 'current' && styles.tabIndicatorActive]} />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => setSelectedTab('upcoming')}
        activeOpacity={0.8}
      >
        <Text style={styles.tabText}>Upcoming Courses</Text>
        <View style={[styles.tabIndicator, selectedTab === 'upcoming' && styles.tabIndicatorActive]} />
      </TouchableOpacity>
    </View>
  );

  if (isLoading && selectedTab === 'current') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Header title="Courses" menubar hideBack />
          {renderTabs()}
          <Loader visible={true} />
        </View>
      </SafeAreaView>
    );
  }

  if (isError && selectedTab === 'current') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Header title="Courses" menubar hideBack />
          {renderTabs()}
          <Text>Error loading courses: {error?.message || 'Unknown error'}</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Choose data based on tab
  const dataToShow = selectedTab === 'current' ? courses : upcomingCourses;
  const showRefresh = selectedTab === 'current';

  return (
    <SafeAreaView style={styles.safeArea}>
      
      <View style={styles.container}>
        <Header title="Courses" menubar hideBack />
        <View style={styles.heroSection}>
          <Text style={styles.heroMain}>
            {selectedTab === 'current' ? (
              <>Ready to learn? <Text style={styles.heroEmoji}>🎓</Text></>
            ) : (
              <>Coming soon! <Text style={styles.heroEmoji}>🚀</Text></>
            )}
          </Text>
          <Text style={styles.heroSub}>
            {selectedTab === 'current' ? 'Explore our courses...' : 'Check out our upcoming courses!'}
          </Text>
        </View>
        {renderTabs()}
        <View style={styles.cardsSection}>
          <FlatList
            data={dataToShow}
            keyExtractor={item => item.id.toString()}
            renderItem={renderCourse}
            contentContainerStyle={{ padding: spacing.minor,}}
            showsVerticalScrollIndicator={false}
            refreshControl={
              showRefresh ? (
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={[themeColors.secondary]}
                  tintColor={themeColors.secondary}
                />
              ) : undefined
            }
          />
        </View>
        <ReusableFormPopup
          visible={formPopupVisible}
          onClose={() => setFormPopupVisible(false)}
          onSubmit={handleReferSubmit}
          themeColors={themeColors}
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
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  cardTouchable: {
    borderRadius: spacing.small,
    marginBottom: spacing.major,
    overflow: 'hidden',
  },
  cardHorizontalModern: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: themeColors.surface,
    borderRadius: spacing.small,
    borderWidth: 1,
    borderColor: themeColors.section,
    shadowColor: themeColors.surface,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    minHeight: 110,
    padding: 8,
    elevation: 4,

  },
  courseImageModern: {
    width: 100,
    height: 100,
    borderRadius: spacing.small,
    marginRight: spacing.major,
    backgroundColor: '#eee',
  },
  infoWrapperModern: {
    flex: 1,
    justifyContent: 'center',
  },
  courseTitleRowModern: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  courseNameModern: {
    ...fontStyle.Major_Title,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: 'bold',
    fontSize: 17,
    flex: 1,
    marginRight: 8,
  },
  priceModern: {
    ...fontStyle.Body_Title,
    color: themeColors.secondary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'right',
    flexShrink: 0,
  },
  rowModern: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  avatarModern: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
    backgroundColor: themeColors.secondary,
  },
  instructorNameModern: {
    ...fontStyle.Minor_Regular,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 14,
  },
  durationModern: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontSize: 13,
    fontFamily: Fonts.SpaceMonoRegular,
    opacity: 0.8,
    marginTop: 2,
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
    fontSize: 28,
  },
  heroSub: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontSize: 20,
    opacity: 0.7,
    textAlign: 'center',
  },
  cardsSection: {
    flex: 1,
    overflow: 'hidden',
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
  referButton: {
    marginTop: 10,
    backgroundColor: themeColors.secondary,
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 20,
    alignSelf: 'flex-start',
   
  },
  referButtonText: {
    color: themeColors.primary,
    fontWeight: 'bold',
    fontSize: 15,
    
  },
}); 