import { useNavigation } from '@react-navigation/native';
import { useLayoutEffect } from 'react';

export const useHideTabBar = (shouldHide = true) => {
  const navigation = useNavigation();
  useLayoutEffect(() => {
    if (!shouldHide) return;
    navigation.getParent()?.setOptions({ tabBarStyle: { display: 'none' } });
    return () => {
      navigation.getParent()?.setOptions({ tabBarStyle: { display: 'flex' } });
    };
  }, [navigation, shouldHide]);
}; 