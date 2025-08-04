import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import themeReducer from "../theme/themeSlice";
import authReducer, { updateUserDetails } from './reducers/authSlice';

export const store = configureStore({
  reducer: {
    authReducer,
    themeReducer
  }
});


export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

// Utility to restore user details from AsyncStorage
export async function restoreUserDetailsToRedux(dispatch: any) {
  const userDetailsStr = await AsyncStorage.getItem('user_details');
  console.log('Restoring user_details:', userDetailsStr);
  if (userDetailsStr) {
    try {
      const userDetails = JSON.parse(userDetailsStr);
      console.log('Parsed userDetails:', userDetails);
      dispatch(updateUserDetails({ userDetails }));
      console.log('Dispatched userDetails:', userDetails);
    } catch (e) {
      console.log('Failed to parse userDetails', e);
      // ignore
    }
  }
}