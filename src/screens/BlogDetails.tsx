import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import spacing from '../constants/spaceing';
import { useHideTabBar } from '../hooks/useHideTabBar';
import { RootState } from '../store';

interface BlogDetailsParams {
  title: string;
  author: string;
  image: string;
  category: string;
}

export default function BlogDetails() {
  const route = useRoute<RouteProp<Record<string, BlogDetailsParams>, string>>();
  const { title, author, image, category } = route.params || {};
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);

  // Dummy article content
  const dummyContent = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque euismod, urna eu tincidunt consectetur, nisi nisl aliquam nunc, eget aliquam massa nisl quis neque. 

Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam massa nisl quis neque. Etiam euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam massa nisl quis neque. 

Mauris euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam massa nisl quis neque.`;
const navigation = useNavigation<any>();
  useHideTabBar();


  return (
    <SafeAreaView style={styles.container}>
      <Header title={title || 'Blog Details'} menubar={false} />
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
              <Image source={{ uri: image }} style={styles.articleImage} resizeMode="cover" />
            </View>
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.author}>by {author}</Text>
          <Text style={styles.category}>{category}</Text>
          <Text style={styles.content}>{dummyContent}</Text>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: themeColors.secondary,
    textAlign: 'center',
    marginBottom: spacing.minor,
  },
  author: {
    fontSize: 15,
    color: themeColors.onPrimary,
    marginBottom: 2,
    textAlign: 'center',
  },
  category: {
    fontSize: 13,
    color: '#4caf50',
    fontWeight: '600',
    marginBottom: spacing.major,
    textAlign: 'center',
  },
  content: {
    fontSize: 16,
    color: themeColors.onPrimary,
    lineHeight: 26,
    textAlign: 'left',
  },
}); 