import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { Fonts } from '../constants/fontFamily';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { RootState } from '../store';
import { formatDateTime } from '../utils/timer';

interface DetailsCardProps {
  course: any;
  onRemove?: () => void;
  onPress?: () => void;
}

const DetailsCard: React.FC<DetailsCardProps> = ({ course, onRemove, onPress }) => {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const navigation = useNavigation<StackNavigationProp<any>>();

  // Count lessons and quizzes (fallback to course_data if available)
  let lessonCount = 0;
  let quizCount = 0;
  if (course.sections) {
    lessonCount = course.sections.reduce((acc: number, s: any) => acc + (s.items?.filter((i: any) => i.type === 'lp_lesson').length || 0), 0);
    quizCount = course.sections.reduce((acc: number, s: any) => acc + (s.items?.filter((i: any) => i.type === 'lp_quiz').length || 0), 0);
  } else if (course.course_data?.result?.items) {
    lessonCount = course.course_data.result.items.lesson?.total || 0;
    quizCount = course.course_data.result.items.quiz?.total || 0;
  }

  return (
    <LinearGradient
      colors={[themeColors.surface, themeColors.background, themeColors.surface]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.cardHorizontal}
    >
      <TouchableOpacity
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
        activeOpacity={0.85}
        onPress={onPress ? onPress : () => navigation.navigate('CourseDetails', { id: course.id, fromMyCourses: true })}
      >
        {course.image ? (
          <Image source={{ uri: course.image }} style={styles.courseImageHorizontal} resizeMode="cover" />
        ) : null}
        <View style={styles.infoWrapperHorizontal}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={styles.courseNameHorizontal} numberOfLines={2}>{course.name}</Text>
            <Text style={styles.priceHorizontal}>{course.price_rendered || course.price || '$--'}</Text>
          </View>
          {/* Start and End Dates */}
          {(
            course.course_data?.start_time || course.startDate || course.start_date ||
            course.course_data?.end_time || course.endDate || course.end_date
          ) && (
            <View style={styles.datesRow}>
              {/* {(course.course_data?.start_time || course.startDate || course.start_date) && (
                <Text style={styles.dateText}>
                  Start: {(() => {
                    const d = course.course_data?.start_time || course.startDate || course.start_date;
                    try {
                      return d ? formatDateTime(d.replace(' ', 'T'), 'MMM DD, YYYY') : '-';
                    } catch {
                      return '-';
                    }
                  })()}
                </Text>
              )} */}
              {/* End Date: always show label if field exists */}
              {/* {(typeof course.course_data?.end_time !== 'undefined' || typeof course.endDate !== 'undefined' || typeof course.end_date !== 'undefined') && (
                <Text style={styles.dateText}>
                  End: {(() => {
                    const d = course.course_data?.end_time || course.endDate || course.end_date;
                    try {
                      return d ? formatDateTime(d.replace(' ', 'T'), 'MMM DD, YYYY') : '-';
                    } catch {
                      return '-';
                    }
                  })()}
                </Text>
              )} */}
            </View>
          )}
          <View style={styles.rowHorizontal}>
            {typeof course.instructor === 'object' ? (
              <Image source={{ uri: course.instructor?.avatar }} style={styles.avatarHorizontal} />
            ) : (
              <FontAwesome name="user-circle" size={20} color={themeColors.secondary} style={styles.avatarHorizontal} />
            )}
            <Text style={styles.instructorNameHorizontal}>{typeof course.instructor === 'object' ? course.instructor?.name : course.instructor || 'Unknown'}</Text>
          </View>
          <Text style={styles.durationHorizontal}>Duration: {course.duration}</Text>
          <View style={styles.metaRowHorizontal}>
            <Ionicons name="book-outline" size={14} color={themeColors.secondary} style={{ marginRight: 2 }} />
            <Text style={styles.metaTextHorizontal}>{lessonCount} lessons</Text>
            <Text style={styles.dotHorizontal}>•</Text>
            <Ionicons name="help-circle-outline" size={14} color={themeColors.secondary} style={{ marginRight: 2 }} />
            <Text style={styles.metaTextHorizontal}>{quizCount} quizzes</Text>
          </View>
          {onRemove && (
            <TouchableOpacity onPress={onRemove} style={styles.removeBtnHorizontal} activeOpacity={0.7}>
              <Text style={styles.removeTextHorizontal}>Remove</Text>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const style = (themeColors: any) => StyleSheet.create({
  card: {
    backgroundColor: themeColors.surface,
    borderRadius: spacing.small,
    marginBottom: spacing.major,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    width: '100%',
  },
  image: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: spacing.small,
    borderTopRightRadius: spacing.small,
    backgroundColor: '#eee',
  },
  content: {
    padding: spacing.minor,
  },
  courseName: {
    ...fontStyle.Major_Title,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: spacing.mini,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    ...fontStyle.Body_Title,
    color: themeColors.secondary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 16,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
    backgroundColor: themeColors.secondary,
  },
  instructorName: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 15,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.mini,
    marginBottom: spacing.mini,
  },
  metaText: {
    color: themeColors.onPrimary,
    fontSize: 13,
    opacity: 0.7,
  },
  dot: {
    color: themeColors.secondary,
    fontSize: 16,
    marginHorizontal: 6,
    fontWeight: 'bold',
  },
  extraRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 2,
  },
  extraText: {
    color: themeColors.onPrimary,
    fontSize: 14,
    opacity: 0.85,
    marginLeft: 2,
  },
  removeBtn: {
    alignSelf: 'flex-end',
    marginTop: spacing.minor,
  },
  removeText: {
    color: '#d9534f',
    fontWeight: 'bold',
    fontSize: 15,
    textDecorationLine: 'underline',
  },
  cardHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: themeColors.surface,
    borderRadius: spacing.small,
    marginBottom: spacing.major,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    minHeight: 90,
    maxHeight: 120,
    padding: 6,
    width: '100%',
  },
  courseImageHorizontal: {
    width: 90,
    height: 90,
    borderRadius: spacing.small,
    marginRight: spacing.minor,
    backgroundColor: '#eee',
  },
  infoWrapperHorizontal: {
    flex: 1,
    justifyContent: 'center',
  },
  courseNameHorizontal: {
    ...fontStyle.Major_Title,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 2,
  },
  rowHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  avatarHorizontal: {
    width: 22,
    height: 22,
    borderRadius: 11,
    marginRight: 6,
    backgroundColor: themeColors.secondary,
  },
  instructorNameHorizontal: {
    ...fontStyle.Minor_Regular,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 13,
  },
  durationHorizontal: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontSize: 13,
    marginBottom: 2,
    fontFamily: Fonts.SpaceMonoRegular,
  },
  priceHorizontal: {
    ...fontStyle.Body_Title,
    color: themeColors.secondary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 14,
    fontWeight: 'bold',
  },
  metaRowHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 2,
  },
  metaTextHorizontal: {
    color: themeColors.onPrimary,
    fontSize: 12,
    opacity: 0.7,
  },
  dotHorizontal: {
    color: themeColors.secondary,
    fontSize: 14,
    marginHorizontal: 4,
    fontWeight: 'bold',
  },
  removeBtnHorizontal: {
    alignSelf: 'flex-end',
    marginTop: spacing.minor,
  },
  removeTextHorizontal: {
    color: '#d9534f',
    fontWeight: 'bold',
    fontSize: 15,
    textDecorationLine: 'underline',
  },
  datesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
    gap: 10,
  },
  dateText: {
    color: themeColors.onPrimary,
    fontSize: 12,
    opacity: 0.7,
    marginRight: 8,
  },
});

export default DetailsCard; 