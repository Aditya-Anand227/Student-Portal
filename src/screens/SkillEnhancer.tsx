import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import spacing from '../constants/spaceing';
import { useHideTabBar } from '../hooks/useHideTabBar';
import { RootState } from '../store';

const categories = [
  {
    title: 'Grooming',
    icon: <MaterialCommunityIcons name="face-woman" size={32} color="#fff" />,
    color: ['#ffb347', '#ffcc33'] as [string, string],
    description: 'Personal and professional grooming tips.'
  },
  {
    title: 'Resume Writing',
    icon: <FontAwesome5 name="file-signature" size={30} color="#fff" />,
    color: ['#43cea2', '#185a9d'] as [string, string],
    description: 'Craft the perfect resume to stand out.'
  },
  {
    title: 'Interview Preparation',
    icon: <Ionicons name="chatbubbles" size={32} color="#fff" />,
    color: ['#ff5858', '#f09819'] as [string, string],
    description: 'Ace your interviews with confidence.'
  },
  {
    title: 'Communication Skills',
    icon: <MaterialCommunityIcons name="account-voice" size={32} color="#fff" />,
    color: ['#36d1c4', '#1e3c72'] as [string, string],
    description: 'Improve your verbal and written communication.'
  },
  {
    title: 'Leadership',
    icon: <FontAwesome5 name="user-tie" size={30} color="#fff" />,
    color: ['#f7971e', '#ffd200'] as [string, string],
    description: 'Develop leadership qualities.'
  },
];

export default function SkillEnhancer() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const navigation = useNavigation<any>();

  useHideTabBar();


  return (
    <SafeAreaView style={styles.container}>
      <Header title="Skill Enhancer" menubar />
      <ScrollView contentContainerStyle={{ padding: spacing.major, paddingBottom: spacing.extraLarge }}>
        <Text style={styles.introText}>Categorised student learning sections...</Text>
        <View style={styles.cardsWrapper}>
          {categories.map((catg, idx) => (
            <LinearGradient
              key={catg.title}
              colors={catg.color}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.card}
            >
              <View style={{ width: '100%' }}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => navigation.navigate('SkillDetails', {
                    title: catg.title,
                    description: catg.description,
                    icon: catg.icon,
                    color: catg.color,
                  })}
                  style={{ alignItems: 'center' }}
                >
                  <View style={styles.iconWrapper}>{catg.icon}</View>
                  <Text style={styles.cardTitle}>{catg.title}</Text>
                  <Text style={styles.cardDesc}>{catg.description}</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  introText: {
    color: themeColors.secondary,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: spacing.major,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  cardsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: spacing.major,
    padding: spacing.major,
    marginBottom: spacing.major,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    minHeight: 170,
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.12)',

    transform: [{ rotate: '-1deg' }],
  },
  iconWrapper: {
    backgroundColor: 'rgba(0,0,0,0.10)',
    borderRadius: 50,
    padding: spacing.minor,
    marginBottom: spacing.minor,
  },
  cardTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: spacing.mini,
    textShadowColor: 'rgba(0,0,0,0.15)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    textAlign: "center"
  },
  cardDesc: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
    textAlign: 'center',
  },
}); 