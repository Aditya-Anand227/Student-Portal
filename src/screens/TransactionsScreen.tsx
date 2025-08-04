import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Animated, Easing, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import spacing from '../constants/spaceing';
import { RootState } from '../store';
import { useHideTabBar } from '../hooks/useHideTabBar';

// Grouped dummy data
const transactionsByCourse: {
  courseName: string;
  paid: { name: string; amount: number; date: string; referenceId: string }[];
}[] = [
    {
      courseName: 'ReactJS Course',
      paid: [
        { name: 'Installment #1', amount: 5000, date: '2024-06-01', referenceId: 'REF123456' },
        { name: 'Installment #2', amount: 3000, date: '2024-07-01', referenceId: 'REF654321' },
      ],
    },
    {
      courseName: 'NodeJS Course',
      paid: [
        { name: 'Installment #1', amount: 4000, date: '2024-06-10', referenceId: 'REF789012' },
      ],
    },
  ];

export default function TransactionsScreen() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  // State to track expanded installment: { courseIdx, installmentIdx }
  const [expanded, setExpanded] = useState<{ courseIdx: number; installmentIdx: number } | null>(null);
  const [animation] = useState(new Animated.Value(0));

  const handleToggle = (courseIdx: number, installmentIdx: number) => {
    if (expanded && expanded.courseIdx === courseIdx && expanded.installmentIdx === installmentIdx) {
      Animated.timing(animation, {
        toValue: 0,
        duration: 350,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start(() => setExpanded(null));
    } else {
      setExpanded({ courseIdx, installmentIdx });
      Animated.timing(animation, {
        toValue: 1,
        duration: 350,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start();
    }
  };
  useHideTabBar();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Transactions" menubar />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
        {transactionsByCourse.length === 0 && (
          <Text style={styles.emptyText}>No transactions found.</Text>
        )}
        {transactionsByCourse.map((course, courseIdx) => (
          <LinearGradient
            key={courseIdx}
            colors={[themeColors.surface, themeColors.background, themeColors.surface]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.courseCard}
          >
            <Text style={styles.courseNameText}>{course.courseName}</Text>
            {/* Paid Installments */}
            <Text style={styles.sectionTitle}>Paid Installments</Text>
            {course.paid.length === 0 ? (
              <Text style={styles.emptySubText}>No paid installments.</Text>
            ) : (
              course.paid.map((item, installmentIdx) => {
                const isExpanded = expanded && expanded.courseIdx === courseIdx && expanded.installmentIdx === installmentIdx;
                // Animation values
                const animatedHeight = animation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 80], // minHeight: 80
                });
                const animatedOpacity = animation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 1],
                });
                return (
                  <TouchableOpacity
                    key={installmentIdx}
                    style={styles.installmentItem}
                    activeOpacity={0.8}
                    onPress={() => handleToggle(courseIdx, installmentIdx)}
                  >
                    <Ionicons name="checkmark-circle" size={20} color="green" style={{ marginRight: spacing.mini }} />
                    <View style={{ flex: 1 }}>
                      {!isExpanded ? (
                        // Collapsed: show installment name and amount
                        <Text style={styles.installmentMain}>{item.name}   ₹{item.amount}</Text>
                      ) : (
                        // Expanded: show date and reference id in a larger gradient section with animation
                        <Animated.View style={[styles.animatedDrop, { height: animatedHeight, opacity: animatedOpacity }]}>
                          <LinearGradient
                            colors={[themeColors.background, themeColors.surface]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.expandedDetails}
                          >
                            <Text style={styles.installmentMain}>{item.name}   ₹{item.amount}</Text>
                            <Text style={styles.installmentExpandedDate}>Date: {item.date}</Text>
                            <Text style={styles.installmentDetails}>Ref: {item.referenceId}</Text>
                          </LinearGradient>
                        </Animated.View>
                      )}
                    </View>
                    <Ionicons
                      name={isExpanded ? 'chevron-up' : 'chevron-down'}
                      size={18}
                      color={themeColors.secondary}
                      style={{ marginLeft: spacing.mini }}
                    />
                  </TouchableOpacity>
                );
              })
            )}
          </LinearGradient>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  courseCard: {
    backgroundColor: themeColors.surface,
    borderRadius: spacing.medium,
    padding: spacing.medium,
    marginBottom: spacing.major,

    borderColor: themeColors.section,
  },
  courseNameText: {
    color: themeColors.secondary,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  sectionTitle: {
    color: themeColors.secondary,
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 6,
    marginTop: 4,
  },
  installmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: themeColors.background,
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: themeColors.section,
  },
  installmentMain: {
    color: themeColors.onPrimary,
    fontWeight: 'bold',
    fontSize: 15,
  },
  installmentName: {
    color: themeColors.onPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  installmentDetails: {
    color: themeColors.onPrimary,
    fontSize: 13,
    marginTop: 2,
  },
  emptyText: {
    color: themeColors.onPrimary,
    fontSize: 16,
    opacity: 0.7,
    textAlign: 'center',
    marginTop: 40,
  },
  emptySubText: {
    color: themeColors.onPrimary,
    fontSize: 14,
    opacity: 0.6,
    marginBottom: 8,
    marginLeft: 8,
  },
  expandedDetails: {
    marginTop: spacing.mini,
    borderRadius: spacing.small,
    paddingBottom: spacing.major,
    minHeight: 80,
    justifyContent: 'center',
  },
  installmentExpandedDate: {
    color: themeColors.secondary,
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: spacing.mini,
    marginBottom: spacing.mini,
  },
  animatedDrop: {
    overflow: 'hidden',
  },
}); 