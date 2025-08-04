import { RouteProp, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import spacing from '../constants/spaceing';
import { RootState } from '../store';

// Define the type for the params
interface SkillDetailsParams {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: [string, string];
}

export default function SkillDetails() {
  const route = useRoute<RouteProp<Record<string, SkillDetailsParams>, string>>();
  const { title, description, icon } = route.params || {};
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);

  const dummyParagraphs: Record<string, string> = {
    'Grooming': `Grooming plays a crucial role in building first impressions. It’s not just about wearing the right clothes, but also about maintaining hygiene and presenting yourself with confidence. From daily skincare routines to dressing appropriately for the occasion, grooming gives you the edge in both personal and professional scenarios.

Beyond appearance, grooming reflects discipline. The way you carry yourself, your posture, and even how well-kept your shoes are—these small details speak volumes about your attitude and reliability. Investing in grooming is investing in self-respect.`,

    'Resume Writing': `Your resume is your personal marketing document. It should highlight your achievements, skills, and experiences in a clean and concise format. Recruiters typically spend less than 10 seconds on a resume, so it's vital to create a structure that is easy to scan and impactful.

Use action verbs, quantify results where possible, and tailor your resume to the specific job role. A well-written resume demonstrates not just your qualifications, but also your attention to detail and professionalism.`,

    'Interview Preparation': `Preparation is the foundation of a successful interview. Start by researching the company thoroughly—know their products, services, and work culture. Prepare answers for commonly asked questions and have a few thoughtful questions ready for the interviewer.

Practice makes perfect. Rehearse your responses, work on body language, and ensure you're confident in presenting your strengths. Remember, interviews are not just about answering questions, but also about showcasing your enthusiasm and fit for the role.`,

    'Communication Skills': `Effective communication  is a two-way street. It involves not just speaking clearly, but also listening actively. Great communicators are those who can articulate their thoughts in a way that resonates with others while being open and receptive to feedback.

In professional settings, communication can determine the success of collaborations, project clarity, and leadership. Work on your verbal, non-verbal, and written communication skills—it pays off in every aspect of life.`,

    'Leadership': `Leadership is not about authority—it's about influence and inspiration. Great leaders lead by example, build trust, and empower others to succeed. Whether you're managing a team or a solo contributor, leadership skills help you take initiative and drive impact.

Key traits of leadership include empathy, decision-making, accountability, and vision. Start by owning small responsibilities and gradually grow your ability to lead teams and projects with confidence.`,
  };

  const dummyText = dummyParagraphs[title || ''] || 'This section provides valuable information to enhance your skills. Stay tuned for more updates and resources.';

  // Dummy images for each category
  const dummyImages: Record<string, string> = {
    'Grooming': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    'Resume Writing': 'https://images.unsplash.com/photo-1515168833906-d2a3b82b3029?auto=format&fit=crop&w=600&q=80',
    'Interview Preparation': 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
    'Communication Skills': 'https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=600&q=80',
    'Leadership': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80',
  };
  const imageUrl = dummyImages[title || ''] || 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80';


  
  return (
    <SafeAreaView style={styles.container}>
      <Header title={title || 'Skill Blog'} menubar={false} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <LinearGradient
          colors={[themeColors.background, themeColors.background, themeColors.surface]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.articleCard}
        >
          <View style={styles.imageWrapper}>
            <View style={styles.imageShadow} />
            <View style={styles.imageBorder}>
              <Image source={{ uri: imageUrl }} style={styles.articleImage} resizeMode="cover" />
            </View>
          </View>
          <View style={styles.iconWrapper}>{icon}</View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.blogText}>{dummyText}</Text>
        </LinearGradient>
      </ScrollView>
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  scrollContent: {
    padding: spacing.small,
    paddingBottom: spacing.major * 2,
    alignItems: 'center',
   
  },
  articleCard: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: themeColors.surface,
    borderRadius: 20,
    padding: spacing.major,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    marginBottom: spacing.major,
    alignItems: 'center',
    
  },
  imageWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: spacing.major,
    position: 'relative',
  },
  imageShadow: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: '90%',
    height: 180,
    backgroundColor: '#000',
    opacity: 0.08,
    borderRadius: 18,
    zIndex: 0,
  },
  imageBorder: {
    width: '100%',
    borderRadius: 18,
    overflow: 'hidden',
    zIndex: 1,
  },
  articleImage: {
    width: '100%',
    height: 180,
    borderRadius: 18,
  },
  iconWrapper: {
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.10)',
    borderRadius: 50,
    padding: spacing.major,
    marginBottom: spacing.major,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: themeColors.secondary,
    textAlign: 'center',
    marginBottom: spacing.major,
  },
  blogText: {
    fontSize: 16,
    lineHeight: 26,
    color: themeColors.onPrimary,
    textAlign: 'left',
  },
});
