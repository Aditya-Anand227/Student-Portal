import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const lightColors = {
  // primary: 'rgba(205, 222, 210, 0.95)',
  primary: '#ffff',
  onPrimary: '#222222',                        // text color (dark gray)
  secondary: '#4CAF50',                       // accent/green
  background: 'rgba(118, 179, 98, 0.15)',                     // pale greenish-yellow
  surface: 'rgba(255, 215, 64, 0.15)',    // card background (soft gold)
  section: 'rgba(209, 189, 127, 0.1)',   // very pale gold for sections
  splash: 'rgba(205, 222, 210, 0.95)',
  popupBackground: '#fff',                  // solid white for popup
  popupText: '#222222',                     // dark text for popup
};

const darkColors = {
  primary: '#000000',
  onPrimary: '#FFFFFF',
  secondary: '#81C784',
  background: '#1E1E1E',
  surface: '#2D2D2D',
  section: '#424242',
  splash: '#222222',
  popupBackground: '#232323',               // solid dark for popup
  popupText: '#fff',                        // light text for popup
};

interface ThemeState {
  isDarkMode: boolean;
  colors: typeof lightColors;
}

const initialState: ThemeState = {
  isDarkMode: false,
  colors: lightColors,
};

// Create the slice
const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: state => {
      state.isDarkMode = !state.isDarkMode;
      state.colors = state.isDarkMode ? lightColors : darkColors;
    },
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
      state.colors = action.payload ? darkColors : lightColors;
    },
  },
});

export const { toggleTheme, setDarkMode } = themeSlice.actions;

export default themeSlice.reducer;