import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import spacing from '../constants/spaceing';
import { useHideTabBar } from '../hooks/useHideTabBar';
import { RootState } from '../store';

type Blog = {
  title: string;
  author: string;
  category: string;
  icon: string;
  image: string;
};

const BLOG_CATEGORIES = [
  {
    title: 'Use of AI',
    icon: 'hardware-chip-outline',
    blogs: [
      { title: 'How AI is Changing the World', author: 'Jane Doe', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
      { title: 'AI in Everyday Life', author: 'John Smith', image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    title: 'How Node JS Works',
    icon: 'logo-nodejs',
    blogs: [
      { title: 'Node.js Event Loop Explained', author: 'Alice Brown', image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=400&q=80' },
      { title: 'Building APIs with Node.js', author: 'Bob Lee', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    title: 'Web Development',
    icon: 'globe-outline',
    blogs: [
      { title: 'Modern CSS Tricks', author: 'Chris Green', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
      { title: 'React vs Vue: A Comparison', author: 'Dana White', image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    title: 'Mobile Apps',
    icon: 'phone-portrait-outline',
    blogs: [
      { title: 'React Native vs Flutter', author: 'Eve Black', image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=400&q=80' },
      { title: 'Best Practices for Mobile UI', author: 'Frank White', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    title: 'Cloud Computing',
    icon: 'cloud-outline',
    blogs: [
      { title: 'Intro to AWS', author: 'Grace Hopper', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
      { title: 'Serverless Explained', author: 'Henry Ford', image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: 'shield-checkmark-outline',
    blogs: [
      { title: 'Staying Safe Online', author: 'Ivy Blue', image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=400&q=80' },
      { title: 'Top 10 Security Tips', author: 'Jack Red', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    title: 'Data Science',
    icon: 'analytics-outline',
    blogs: [
      { title: 'Data Science for Beginners', author: 'Karen Green', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
      { title: 'Python for Data Analysis', author: 'Leo Brown', image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    title: 'UI/UX Design',
    icon: 'color-palette-outline',
    blogs: [
      { title: 'Principles of Good Design', author: 'Mona Lisa', image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=400&q=80' },
      { title: 'UX Research Basics', author: 'Nina Purple', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    title: 'DevOps',
    icon: 'construct-outline',
    blogs: [
      { title: 'CI/CD Pipelines', author: 'Oscar Pink', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
      { title: 'Docker for Beginners', author: 'Paul Orange', image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
    ],
  },
];

// Gather all blogs for 'All' category
const ALL_BLOGS: Blog[] = BLOG_CATEGORIES.reduce((acc: Blog[], cat) => acc.concat(cat.blogs.map(blog => ({ ...blog, category: cat.title, icon: cat.icon }))), []);
 
const CATEGORY_LIST = [
  { title: 'All', icon: 'apps-outline' },
  ...BLOG_CATEGORIES.map(cat => ({ title: cat.title, icon: cat.icon })),
];

export default function Blogs() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<Record<string, object | undefined>, string>>();
  const fromSettings = (route.params && 'fromSettings' in route.params) ? (route.params as any).fromSettings : false;

  useHideTabBar(fromSettings);

  // Filter blogs based on selected category
  let blogsToShow: Blog[] = [];
  if (selectedCategory === 'All') {
    blogsToShow = ALL_BLOGS;
  } else {
    const cat = BLOG_CATEGORIES.find(c => c.title === selectedCategory);
    blogsToShow = cat ? cat.blogs.map(blog => ({ ...blog, category: cat.title, icon: cat.icon, image: blog.image })) : [];
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Blogs" menubar />
      <LinearGradient
        colors={[themeColors.surface, themeColors.background, themeColors.surface]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.categoryCard}
      >
        <Text style={styles.chipHeading}>Categories</Text>
        <FlatList
          data={CATEGORY_LIST}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.title}
          contentContainerStyle={styles.chipList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, selectedCategory === item.title && styles.chipSelected]}
              onPress={() => setSelectedCategory(item.title)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={item.icon as any}
                size={16}
                color={selectedCategory === item.title ? themeColors.primary : '#4caf50'}
                style={{ marginRight: 6 }}
              />
              <Text style={[styles.chipText, selectedCategory === item.title && styles.chipTextSelected]}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </LinearGradient>

      <Text style={styles.listingHeadline}>Blog Listings</Text>
      <FlatList
        data={blogsToShow}
        keyExtractor={item => item.title + item.author}
        numColumns={2}
        contentContainerStyle={styles.blogCardsGrid}
        columnWrapperStyle={styles.blogCardsRow}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('BlogDetails', {
              title: item.title,
              author: item.author,
              image: item.image,
              category: item.category,
            })}
            style={{ flex: 1, marginRight: (index % 2 === 0) ? spacing.medium : 0 }}
          >
            <LinearGradient
              colors={[themeColors.background, themeColors.background, themeColors.surface]}
              start={{ x: 2, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.blogCard}
            >
              <View style={styles.blogIconWrapper}>
                <Ionicons name={item.icon as any} size={24} color="#4caf50" />
              </View>
              <Text style={styles.blogCardTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.blogCardAuthor}>by {item.author}</Text>
              <Image source={{ uri: item.image }} style={styles.blogCardImage} resizeMode="cover" />
              <Text style={styles.blogCardCategory}>{item.category}</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.noBlogs}>No blogs found for this category.</Text>}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  chipHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: themeColors.secondary,
    marginBottom: spacing.small,
    marginLeft: spacing.medium,
  },
  chipList: {
    paddingHorizontal: spacing.medium,
    paddingBottom: spacing.small,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: themeColors.surface,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 38,
    marginRight: 10,
  },
  chipSelected: {
    backgroundColor: themeColors.secondary,
  },
  chipText: {
    color: themeColors.onPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
  chipTextSelected: {
    color: themeColors.primary,
  },
  categoryCard: {
    paddingVertical: spacing.small,
    backgroundColor: 'transparent',
  },
  listingHeadline: {
    fontSize: 24,
    fontWeight: '700',
    color: themeColors.secondary,
    marginHorizontal: spacing.medium,
    marginBottom: spacing.small,
  },
  container: {
    paddingHorizontal: spacing.medium,
    paddingBottom: 32,
  },
  blogCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 16,
    marginBottom: spacing.mini,
    shadowColor: themeColors.onPrimary,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    paddingHorizontal:spacing.mini
  },
  blogCardLeft: {
    flex: 1,
    paddingRight: 12,
  },
  blogCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  blogTitle: {
    fontSize: 16,
    color: themeColors.onPrimary,
    fontWeight: '700',
    flexShrink: 1,
  },
  blogAuthor: {
    fontSize: 13,
    color: themeColors.onPrimary,
    marginTop: 2,
    opacity: 0.7,
  },
  blogCategory: {
    fontSize: 12,
    color: themeColors.secondary,
    fontWeight: '600',
    marginTop: 2,
  },
  blogCardRight: {
    width: 80,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: themeColors.surface,
  },
  blogImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  noBlogs: {
    textAlign: 'center',
    color: themeColors.onPrimary,
    fontSize: 16,
    marginTop: 40,
    opacity: 0.5,
  },
  blogCardsGrid: {
    // Remove horizontal padding to allow cards to use full width
    paddingBottom: spacing.minor,
  },
  blogCardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.medium,
    paddingHorizontal:spacing.medium
  },
  blogCard: {
    flex: 1,
    borderRadius: spacing.major,
    padding: spacing.medium,
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: themeColors.surface,
    marginBottom: spacing.medium,
  },
  blogIconWrapper: {
    backgroundColor: themeColors.background,
    borderRadius: 50,
    padding: spacing.minor,
    marginBottom: spacing.minor,
  },
  blogCardTitle: {
    color: themeColors.onPrimary,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: spacing.mini,
    textAlign: 'center',
    textShadowColor: themeColors.background,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  blogCardAuthor: {
    color: themeColors.onPrimary,
    fontSize: 13,
    marginBottom: 2,
    textAlign: 'center',
    opacity: 0.7,
  },
  blogCardImage: {
    width: '100%',
    height: 110,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: themeColors.background,
  },
  blogCardCategory: {
    color: themeColors.secondary,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2,
  },
});
