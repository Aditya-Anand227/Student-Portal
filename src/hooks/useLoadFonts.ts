// src/hooks/useLoadFonts.ts

import { useFonts } from 'expo-font';
import { Fonts } from '../constants/fontFamily';

export const useLoadFonts = () => {
  return useFonts({
    [Fonts.SpaceMonoRegular]: require('../../assets/fonts/SpaceMono-Regular.ttf'),
    // add more font variants if needed
  });
};
