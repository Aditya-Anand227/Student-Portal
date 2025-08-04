import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const AUTH = 'auth';

interface AuthState {
  userToken: string | null;
  isSignOut: boolean;
  signType: string | null;
  userDetails: any | null;
  loginStep: string;
}

const initialState: AuthState = {
  userToken: null,
  isSignOut: false,
  signType: null,
  userDetails: null,
  loginStep: "",
};

export const authSlice = createSlice({
  name: AUTH,
  initialState,
  reducers: {
    signIn: (
      state,
      action: PayloadAction<{token: string; signType: string, userDetails: any}>,
    ) => {
      state.userToken = action.payload.token;
      state.signType = action.payload.signType;
      state.userDetails = action.payload.userDetails;
    },
    signOut: state => {
      state.userToken = null;
      state.isSignOut = true;
      state.signType = null;
      state.userDetails = null;
    },
    newToken: (state, action: PayloadAction<{token: string}>) => {
      state.userToken = action.payload.token;
    },
    restoreToken: (
      state,
      action: PayloadAction<{token: string | null; signType: string | null}>,
    ) => {
      state.userToken = action.payload.token;
      state.signType = action.payload.signType;
    },
    updateUserDetails: (
      state,
      action: PayloadAction<{userDetails: any}>,
    ) => {
      state.userDetails = action.payload.userDetails;
    },
    updateLoginStep: (
      state,
      action: PayloadAction<{loginStep: string}>,
    ) => {
      state.loginStep = action.payload.loginStep;
    },
  },
});

// Export actions
export const {signIn, signOut, restoreToken, newToken, updateUserDetails, updateLoginStep} = authSlice.actions;

// Export reducer
export default authSlice.reducer;