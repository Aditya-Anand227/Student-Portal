import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import { FlatList, RefreshControl, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import DetailsCard from '../components/detailsCard';
import Header from '../components/Header';
import { Fonts } from '../constants/fontFamily';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { RootState } from '../store';
import { CartCourse, getCart, removeFromCart } from '../utils/asyncCart';

export default function Carts() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const [cartItems, setCartItems] = React.useState<CartCourse[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const userId = useSelector((state: RootState) => state.authReducer.userDetails?.id);
  const navigation = useNavigation<StackNavigationProp<any>>();

  const loadCart = React.useCallback(async () => {
    if (userId) {
      const items = await getCart(userId);
      setCartItems(items);
    } else {
      setCartItems([]);
    }
  }, [userId]);

  React.useEffect(() => {
    loadCart();
  }, [loadCart]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await loadCart();
    setRefreshing(false);
  }, [loadCart]);

  const handleRemove = async (courseId: number) => {
    if (userId) {
      await removeFromCart(userId, courseId);
      await loadCart();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Cart" menubar={false} />
      <FlatList
        data={cartItems}
        keyExtractor={item => item.id?.toString()}
        contentContainerStyle={{ padding: spacing.minor }}
        renderItem={({ item }: { item: CartCourse }) => (
          <DetailsCard
            course={item}
            onRemove={() => handleRemove(item.id)}
            onPress={() => navigation.navigate('CourseDetails', { id: item.id })}
          />
        )}
        ListEmptyComponent={<Text style={{ color: themeColors.onPrimary, textAlign: 'center', marginTop: 40 }}>Your cart is empty.</Text>}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[themeColors.secondary]}
            tintColor={themeColors.secondary}
          />
        }
      />
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  cartItem: {
    backgroundColor: themeColors.surface,
    borderRadius: spacing.small,
    padding: spacing.minor,
    marginBottom: spacing.major,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    flexDirection: 'column',
    minHeight: 90,
  },
  courseName: {
    ...fontStyle.Major_Title,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: spacing.mini,
  },
  price: {
    ...fontStyle.Body_Title,
    color: themeColors.secondary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 16,
    marginBottom: spacing.mini,
  },
  instructor: {
    ...fontStyle.Body_Regular,
    color: themeColors.onPrimary,
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 15,
    opacity: 0.7,
  },
  cartImage: {
    width: 70,
    height: 70,
    borderRadius: spacing.mini,
    backgroundColor: '#eee',
  },
  removeBtn: {
    backgroundColor: '#d9534f',
    borderRadius: 20,
    padding: 6,
    marginLeft: spacing.minor,
    alignSelf: 'flex-start',
  },
  metaText: {
    color: themeColors.onPrimary,
    fontSize: 13,
    marginRight: 12,
    opacity: 0.7,
  },
}); 