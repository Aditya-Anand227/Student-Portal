import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { RouteProp, useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Animated, Easing, FlatList, Image, Modal, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import CustomAlert from '../components/customAlert';
import Header from '../components/Header';
import LessonPopup from '../components/LessonPopup';
import Loader from '../components/Loader';
import QuizPopup from '../components/QuizPopup';
import { Fonts } from '../constants/fontFamily';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { useCourseBatches, useCourseDetails } from '../hooks/queries/useCourses';
import { useHideTabBar } from '../hooks/useHideTabBar';
import { RootState } from '../store';
import { isInCart } from '../utils/asyncCart';
import { formatDateTime } from '../utils/timer';

type MainStackParamList = {
  Courses: undefined;
  CourseDetails: { id: number; fromMyCourses?: boolean };
  Login: undefined;
  PaymentInfo: { id: number };
};

type CourseDetailsRouteProp = RouteProp<MainStackParamList, 'CourseDetails'>;

type Batch = {
  batch_id: string;
  batch_name: string;
  batch_start: string;
  batch_end: string;
  timings: { day: string; start_time: string; end_time: string }[];
};

type AlertProps = {
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  type?: 'info' | 'warning' | 'danger';
};

export default function CourseDetails() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);

  const userId = useSelector((state: RootState) => state.authReducer.userDetails?.id);
  const styles = style(themeColors);
  const route = useRoute<CourseDetailsRouteProp>();
  const { id, fromMyCourses } = route.params || {};
  const navigation = useNavigation<StackNavigationProp<MainStackParamList>>();

  const { data: course, isLoading, isError, error, refetch } = useCourseDetails(id);
  const { data: batchData, isLoading: isBatchesLoading, isError: isBatchesError } = useCourseBatches(id);
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [inCart, setInCart] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const [lessonPopupVisible, setLessonPopupVisible] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertProps, setAlertProps] = useState<AlertProps>({
    title: '',
    message: '',
    confirmText: 'OK',
    type: 'info',
  });
  const [batchesModalVisible, setBatchesModalVisible] = useState(false);
  const [quizPopupVisible, setQuizPopupVisible] = useState(false);
  const [selectedQuizId, setSelectedQuizId] = useState<number | null>(null);
  const [sectionAnimations, setSectionAnimations] = useState<{ [key: number]: Animated.Value }>({});
  const [showAllSections, setShowAllSections] = useState(false);
  const SECTIONS_TO_SHOW = 3;

  const handleSectionToggle = (sectionId: number) => {
    if (!sectionAnimations[sectionId]) {
      // Initialize and then animate in callback
      setSectionAnimations(prev => {
        const newVal = new Animated.Value(0);
        setTimeout(() => {
          if (openSection === sectionId) {
            // Collapse
            Animated.timing(newVal, {
              toValue: 0,
              duration: 350,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: false,
            }).start(() => setOpenSection(null));
          } else {
            // Expand
            setOpenSection(sectionId);
            Animated.timing(newVal, {
              toValue: 1,
              duration: 350,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: false,
            }).start();
          }
        }, 10);
        return { ...prev, [sectionId]: newVal };
      });
    } else {
      setTimeout(() => {
        if (openSection === sectionId) {
          // Collapse
          Animated.timing(sectionAnimations[sectionId], {
            toValue: 0,
            duration: 350,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }).start(() => setOpenSection(null));
        } else {
          // Expand
          setOpenSection(sectionId);
          Animated.timing(sectionAnimations[sectionId], {
            toValue: 1,
            duration: 350,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }).start();
        }
      }, 10);
    }
  };

  useHideTabBar();

 
 

  useFocusEffect(
    React.useCallback(() => {
      if (userId) {
        isInCart(userId, id).then(setInCart);
      }
    }, [id, userId])
  );

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const SOCIAL_TYPES = ['facebook', 'twitter', 'youtube', 'linkedin',];




  const renderSection = ({ item, index }: any) => {
    const isOpen = openSection === item.id;
    const lessonCount = item.items?.filter((i: any) => i.type === 'lp_lesson').length || 0;
    const quizCount = item.items?.filter((i: any) => i.type === 'lp_quiz').length || 0;
    const animation = sectionAnimations[item.id] || new Animated.Value(0);
    const animatedHeight = animation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 500], 
    });
    const animatedOpacity = animation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    });
    
    return (
      <LinearGradient
        colors={[themeColors.background, themeColors.background, themeColors.surface]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.sectionCardModern}
      >
        <TouchableOpacity
          style={styles.sectionHeaderModern}
          activeOpacity={0.8}
          onPress={() => handleSectionToggle(item.id)}
        >
          <View style={styles.sectionAccent} />
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitleModern}>{item.title}</Text>
            <Text style={styles.sectionMetaModern}>{lessonCount} lessons • {quizCount} quizzes</Text>
            {item.description ? (
              <Text style={styles.sectionDescriptionModern}>{item.description}</Text>
            ) : null}
          </View>
          <Ionicons
            name={isOpen ? 'chevron-up' : 'chevron-down'}
            size={22}
            color={themeColors.secondary}
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>
        <Animated.View style={{ height: isOpen ? animatedHeight : 0, opacity: isOpen ? animatedOpacity : 0, overflow: 'hidden' }}>
          {/* Always render the content, but let animation control visibility */}
          <View style={styles.lessonsListModern} pointerEvents={isOpen ? 'auto' : 'none'}>
            {item.items && item.items.map((lesson: any, idx: number) => (
              <TouchableOpacity
                key={lesson.id || idx}
                style={styles.lessonItemModern}
                activeOpacity={0.85}
                onPress={() => {
                  if (lesson.type === 'lp_lesson') {
                    setSelectedLessonId(lesson.id);
                    setLessonPopupVisible(true);
                  } else if (lesson.type === 'lp_quiz') {
                    setSelectedQuizId(lesson.id);
                    setQuizPopupVisible(true);
                  }
                }}
              >
                <Ionicons
                  name={lesson.type === 'lp_lesson' ? 'book-outline' : 'help-circle-outline'}
                  size={18}
                  color={themeColors.secondary}
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.lessonTextModern}>{lesson.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </LinearGradient>
    );
  };



  function formatDate(dateString: string) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }



  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <Header title="Course Details" menubar />
          <Loader visible={true} />
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !course) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <Header title="Course Details" menubar />
          <Text>Error loading course: {error?.message || 'Unknown error'}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Course Details" menubar />
      <ScrollView >
        <View

          style={styles.headerSection}
        >
          {course.image ? (
            <Image source={{ uri: course.image }} style={styles.courseImageHeader} resizeMode="cover" />
          ) : null}
          <View style={styles.titlePriceRow}>
            <Text style={styles.courseName} numberOfLines={2}>{course.name}</Text>
            <Text style={styles.coursePrice}>{course.price_rendered}</Text>
          </View>
          {typeof course.count_students !== 'undefined' && (
            <View style={styles.statsRow}>
              <Ionicons name="people-outline" size={18} color={themeColors.secondary} style={{ marginRight: 6 }} />
              <Text style={styles.courseStat}>{course.count_students} students enrolled</Text>
            </View>
          )}
          {course.date_modified ? (
            <Text style={styles.lastUpdated}>Last updated: {formatDate(course.date_modified)}</Text>
          ) : null}
          <View style={styles.courseMetaRow}>
            <Text style={styles.courseDuration}>{course.duration}</Text>
          </View>
          {course.content ? (
            <Text style={styles.courseContent}>{stripHtml(course.content)}</Text>
          ) : null}
          <View style={styles.instructorRow}>
            <Image source={{ uri: course.instructor?.avatar }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.instructorName}>{course.instructor?.name}</Text>
              <View style={styles.socialRow}>
                {SOCIAL_TYPES.map(type => {
                  const url = course.instructor?.social?.[type];
                  return (
                    <TouchableOpacity
                      key={type}
                      style={styles.socialIcon}
                      onPress={() => { if (url) { /* Linking.openURL(url) */ } }}
                      disabled={!url}
                    >
                      <FontAwesome
                        name={type as any}
                        size={20}
                        color={getSocialColor(type)}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
          {/* Batches Section */}
          <View style={{ marginTop: 12 }}>
            {/* Buttons Row: Show Batches & Payment Info */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginVertical: spacing.major }}>
              <TouchableOpacity
                style={{
                  backgroundColor: themeColors.secondary,
                  padding: spacing.small,
                  borderRadius: 8,
                  alignItems: 'center',
                  flex: 1,
                  marginRight: 8,
                }}
                onPress={() => setBatchesModalVisible(true)}
              >
                <Text style={{ color: themeColors.primary, fontWeight: 'bold', fontSize: 16 }}>
                  Show batches
                </Text>
              </TouchableOpacity>
              {fromMyCourses && (
                <TouchableOpacity
                  onPress={() => navigation.navigate('PaymentInfo', { id })}
                  style={{
                    backgroundColor: themeColors.secondary,
                    padding: spacing.small,
                    borderRadius: 8,
                    alignItems: 'center',
                    flex: 1,
                    marginLeft: 8,
                  }}
                >
                  <Text style={{ color: themeColors.primary, fontWeight: 'bold', fontSize: 16 }}>Payment info</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        <View style={styles.sectionsContainer}>
          <FlatList
            data={showAllSections ? course.sections : course.sections.slice(0, SECTIONS_TO_SHOW)}
            keyExtractor={item => item.id?.toString() || item.title}
            renderItem={({ item, index }) => renderSection({ item, index })}
            contentContainerStyle={{ paddingHorizontal:spacing.small }}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={[themeColors.secondary]}
                tintColor={themeColors.secondary}
              />
            }
          />
          {course.sections.length > SECTIONS_TO_SHOW && (
            <TouchableOpacity
              onPress={() => setShowAllSections(!showAllSections)}
              style={{ alignSelf: 'center', marginBottom:spacing.major,
                borderWidth:1, paddingVertical:spacing.medium, paddingHorizontal:spacing.major,
                borderColor:themeColors.secondary
                
               }}
            >
              <Text style={{ color: themeColors.secondary, fontWeight: 'bold', }}>
                {showAllSections
                  ? 'Show less'
                  : `Show all ${course.sections.length} sections`}
              </Text>
            </TouchableOpacity>
          )}
        </View>
        <LessonPopup
          visible={lessonPopupVisible}
          lessonId={selectedLessonId}
          onClose={() => setLessonPopupVisible(false)}
        />
        <QuizPopup
          visible={quizPopupVisible}
          quizId={selectedQuizId}
          onClose={() => setQuizPopupVisible(false)}
        />
        <CustomAlert
          visible={alertVisible}
          onClose={() => setAlertVisible(false)}
          title={alertProps.title}
          message={alertProps.message}
          confirmText={alertProps.confirmText}
          cancelText={alertProps.cancelText}
          onConfirm={alertProps.onConfirm}
          onCancel={alertProps.onCancel}
          type={alertProps.type}
          themeColors={themeColors}
        />
      </ScrollView>
      <Modal
        visible={batchesModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setBatchesModalVisible(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.4)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <View style={{
            backgroundColor: '#fff',
            borderRadius: 18,
            padding: 20,
            width: '90%',
            maxHeight: '80%',
          }}>
            <Text style={{
              fontWeight: 'bold',
              color: themeColors.secondary,
              fontSize: 18,
              marginBottom: 10,
              alignSelf: 'center',
            }}>Batches</Text>
            {isBatchesLoading && <Text style={{ color: themeColors.secondary }}>Loading batches...</Text>}
            {isBatchesError && <Text style={{ color: 'red' }}>Failed to load batches.</Text>}
            {batchData?.data && batchData.data.length > 0 ? (
              <ScrollView style={{ maxHeight: 350 }}>
                {batchData.data.map((batch: Batch, idx: number) => (
                  <View
                    key={batch.batch_id || idx}
                    style={{
                      marginBottom: 18,
                      padding: 14,
                      borderRadius: 12,
                      backgroundColor: '#f8f8f8',
                      borderWidth: 1,
                      borderColor: '#eee',
                    }}
                  >
                    <Text style={{
                      color: themeColors.secondary,
                      fontWeight: 'bold',
                      fontSize: 16,
                      marginBottom: 6,
                      textTransform: 'uppercase',
                      letterSpacing: 0.5,
                    }}>{batch.batch_name}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                      <Ionicons name="calendar-outline" size={16} color={themeColors.secondary} style={{ marginRight: 6 }} />
                      <Text style={{ color: '#333', fontSize: 14 }}>{formatDate(batch.batch_start)}</Text>
                      <Text style={{ color: themeColors.secondary, fontWeight: 'bold', marginHorizontal: 6, fontSize: 15 }}>→</Text>
                      <Text style={{ color: '#333', fontSize: 14 }}>{formatDate(batch.batch_end)}</Text>
                    </View>
                    {batch.timings && batch.timings.length > 0 && batch.timings.map((timing, i) => (
                      <View
                        key={i}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          marginBottom: 3,
                        }}
                      >
                        <Ionicons name="time-outline" size={15} color={themeColors.secondary} style={{ marginRight: 6 }} />
                        <Text style={{ color: '#333', fontWeight: '600', fontSize: 14, marginRight: 8 }}>{timing.day}:</Text>
                        <Text style={{ color: themeColors.secondary, fontWeight: 'bold', fontSize: 14 }}>
                          {formatDateTime(`1970-01-01T${timing.start_time}`, 'h:mm A')}
                        </Text>
                        <Text style={{ color: '#333', fontSize: 13, marginHorizontal: 4 }}>-</Text>
                        <Text style={{ color: themeColors.secondary, fontWeight: 'bold', fontSize: 14 }}>
                          {formatDateTime(`1970-01-01T${timing.end_time}`, 'h:mm A')}
                        </Text>
                      </View>
                    ))}
                  </View>
                ))}
              </ScrollView>
            ) : (
              <Text style={{ color: '#333', marginTop: 8, alignSelf: 'center' }}>No batches till now</Text>
            )}
            <TouchableOpacity
              onPress={() => setBatchesModalVisible(false)}
              style={{
                marginTop: 16,
                alignSelf: 'center',
                backgroundColor: themeColors.secondary,
                padding: 10,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: themeColors.primary, fontWeight: 'bold' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function getSocialColor(type: string) {
  switch (type) {
    case 'twitter': return '#1DA1F2';
    case 'linkedin': return '#0077B5';
    case 'github': return '#333';
    case 'facebook': return '#1877F3';
    case 'youtube': return '#FF0000';
    default: return '#888';
  }
}

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, '').replace(/\n/g, ' ').trim();
}

const style = (themeColors: any) => StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: themeColors.primary,

  },
  headerSection: {

    marginBottom: spacing.minor,
    marginTop: spacing.minor,
    width: "95%",
    alignSelf: "center",
    borderRadius: spacing.extraLarge,


  },
  titlePriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.minor,
    paddingRight: spacing.mini
  },
  courseName: {
    ...fontStyle.Major_Title,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: 'bold',
    fontSize: 22,
    flex: 1,
    marginRight: 10,
  },
  instructorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: spacing.minor,
    borderWidth: 2,
    borderColor: themeColors.secondary,
  },
  instructorName: {
    ...fontStyle.Body_Title,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: '600',
    fontSize: 18,
    marginBottom: spacing.mini,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  socialIcon: {
    marginRight: 10,
  },

  sectionsContainer: {

    flex: 1,
    width: "100%"

  },

  sectionCardModern: {
    flexDirection: 'column',
    backgroundColor: themeColors.surface,
    borderRadius: spacing.major,
    marginBottom: spacing.major,
    // overflow: 'hidden',
    // shadowColor: themeColors.surface,
    // shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    // shadowRadius: 6,


  },
  sectionHeaderModern: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.minor,
    paddingHorizontal: spacing.minor,


  },
  sectionAccent: {
    width: 5,
    height: '100%',
    backgroundColor: themeColors.secondary,
    borderRadius: 3,
    marginRight: 12,
  },
  sectionTitleModern: {
    ...fontStyle.Minor_Title,
    color: themeColors.secondary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 2,
  },
  sectionMetaModern: {
    color: themeColors.onPrimary,
    fontSize: 13,
    opacity: 0.7,
    marginBottom: 2,
  },
  sectionDescriptionModern: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    opacity: 0.7,
    fontSize: 14,
    marginTop: 2,
    marginBottom: 2,
  },
  lessonsListModern: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  lessonItemModern: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 6,
    marginVertical: 2,
    backgroundColor: themeColors.section,
  },
  lessonTextModern: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 15,
  },
  courseImageHeader: {
    width: '100%',
    height: 180,
    borderRadius: spacing.major,
    marginBottom: spacing.minor,
  },
  courseMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: spacing.mini,
  },
  coursePrice: {
    ...fontStyle.Body_Regular,
    color: themeColors.secondary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: 'bold',
    fontSize: 22,

    flexShrink: 0,

  },
  courseDuration: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 15,
    opacity: 0.7,
  },
  courseContent: {
    // ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    // fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 16,
    marginBottom: spacing.minor,
    opacity: 0.65,
  },
  courseStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: spacing.mini,
  },
  courseStat: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 15,
    opacity: 0.7,
    marginRight: 16,
  },
  courseStatNumber: {
    color: themeColors.secondary,
    fontWeight: 'bold',
  },
  buyNowButton: {
    backgroundColor: themeColors.secondary,
    borderRadius: spacing.small,
    paddingVertical: spacing.body,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.major,
    marginBottom: spacing.minor,
    shadowColor: themeColors.secondary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
    width: "90%",
    alignSelf: "center"
  },
  buyNowButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: Fonts.SpaceMonoRegular,
    letterSpacing: 1,
  },
  lastUpdated: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    opacity: 0.6,
    fontSize: 13,
    marginBottom: spacing.mini,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.mini,
    marginLeft: 2,
  },
}); 