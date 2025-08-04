import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { useQuizDetails } from '../hooks/queries/useCourses';
import { RootState } from '../store';

export default function QuizPopup({ visible, quizId, onClose }: { visible: boolean, quizId: number | null, onClose: () => void }) {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const { data: quiz, isLoading, isError, error } = useQuizDetails(quizId || 0, !!quizId && visible);

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.popup}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Ionicons name="close" size={28} color={themeColors.onPrimary} />
          </TouchableOpacity>
          {isLoading ? (
            <ActivityIndicator size="large" color={themeColors.secondary} style={{ marginTop: 40 }} />
          ) : isError ? (
            <Text style={[styles.errorText, { marginTop: 40 }]}>Error loading quiz: {error?.message || 'Unknown error'}</Text>
          ) : quiz ? (
            <ScrollView contentContainerStyle={{ padding: spacing.major }}>
              <Text style={styles.title}>{quiz.name}</Text>
              <View style={styles.divider} />
              <Text style={styles.content}>{quiz.description?.replace(/<[^>]+>/g, '') || 'No description available.'}</Text>
            </ScrollView>
          ) : (
            <Text style={{ marginTop: 40, color: themeColors.onPrimary }}>No quiz data.</Text>
          )}
        </View>
      </View>
    </Modal>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    width: '92%',
    maxHeight: '85%',
    backgroundColor: themeColors.primary,
    borderRadius: spacing.small,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  closeBtn: {
    position: 'absolute',
    right: 8,
    top: 8,
    zIndex: 10,
    padding: 8,
  },
  title: {
    ...fontStyle.Major_Title,
    color: themeColors.secondary,
    fontFamily: 'SpaceMono-Bold',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: spacing.minor,
    textAlign: 'center',
    marginTop: spacing.major,
  },
  divider: {
    height: 1,
    backgroundColor: themeColors.secondary,
    opacity: 0.15,
    marginVertical: spacing.minor,
    borderRadius: 2,
  },
  content: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontSize: 16,
    marginTop: spacing.minor,
    lineHeight: 22,
    // fontFamily: 'SpaceMono-Regular',
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    fontSize: 16,
  },
}); 