import { RootState } from '@/src/store';
import { Image as ExpoImage } from 'expo-image';
import React from 'react';
import { ImageStyle, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { useSelector } from 'react-redux';

interface CachedImageProps {
  uri: string;
  cachePolicy?: 'memory' | 'disk' | 'none';
  imageStyle?: StyleProp<ImageStyle>;
  contentFit?: 'cover' | 'contain' | 'fill' | 'scale-down' | 'none';
  placeholder?: number | string;
  containerStyle?: StyleProp<ViewStyle>;
}

const Image: React.FC<CachedImageProps> = ({
  uri,
  cachePolicy = 'disk',
  imageStyle,
  contentFit = 'cover',
  placeholder,
}) => {
    const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
    const styles = style(themeColors);
  return (
    <ExpoImage
      style={[styles.image, imageStyle]}
      source={{ uri }}
      cachePolicy={cachePolicy}
      contentFit={contentFit}
      placeholder={placeholder}
      transition={300}
    />
  );
};


const style = (themeColors: any) => StyleSheet.create({
    image: {
        width: '100%',
        height: '100%',
    },
});

export default Image;