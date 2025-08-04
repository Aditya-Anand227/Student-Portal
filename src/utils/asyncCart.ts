import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CartCourse {
  id: number;
  name: string;
  price?: string;
  price_rendered?: string;
  instructor?: any;
  [key: string]: any;
}

function getCartKey(userId: string | number) {
  return `cart_items_${userId}`;
}

export async function getCart(userId: string | number): Promise<CartCourse[]> {
  const json = await AsyncStorage.getItem(getCartKey(userId));
  return json ? JSON.parse(json) : [];
}

export async function addToCart(userId: string | number, course: CartCourse): Promise<void> {
  const cart = await getCart(userId);
  if (!cart.find((c: CartCourse) => c.id === course.id)) {
    cart.push(course);
    await AsyncStorage.setItem(getCartKey(userId), JSON.stringify(cart));
  }
}

export async function removeFromCart(userId: string | number, courseId: number): Promise<void> {
  const cart = await getCart(userId);
  const newCart = cart.filter((c: CartCourse) => c.id !== courseId);
  await AsyncStorage.setItem(getCartKey(userId), JSON.stringify(newCart));
}

export async function isInCart(userId: string | number, courseId: number): Promise<boolean> {
  const cart = await getCart(userId);
  return !!cart.find((c: CartCourse) => c.id === courseId);
} 