import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { PrimaryButton } from '../components/Button';
import TextField from '../components/TextInput';
import TextView from '../components/TextView';
import { Fonts } from '../constants/fontFamily';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { apiRequest } from '../services/api-client';
import { RootState } from '../store';
import { signIn } from '../store/reducers/authSlice';
import { saveAsyncData } from '../utils/asyncStroage';

const hatImage = require('../../assets/images/desuntechnologylogo.png');

type MainStackParamList = {
  Login: undefined;
  Signup: undefined;
  Courses: undefined;
  CourseDetails: { id: number };
  Main: undefined;
  Splash: undefined;
};

const Login = () => {
  const dispatch = useDispatch();
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const navigation = useNavigation<StackNavigationProp<MainStackParamList>>();
  const [state, setState] = useState({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ username?: string; password?: string }>({});

  const handleOnChangeText = (text: string, input: string) => {
    setState(prev => ({ ...prev, [input]: text }));
  };

  const handleLogin = async () => {
    setError('');
    setFieldErrors({});
    let hasError = false;
    const newFieldErrors: { username?: string; password?: string } = {};
    if (!state.username.trim()) {
      newFieldErrors.username = 'Username is required';
      hasError = true;
    }
    if (!state.password.trim()) {
      newFieldErrors.password = 'Password is required';
      hasError = true;
    }
    if (hasError) {
      setFieldErrors(newFieldErrors);
      setError('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    try {
      // Call LearnPress token endpoint
      const response = await apiRequest<{ token: string; user_id: string; user_login: string; user_email: string; user_display_name: string }>({
        url: '/wp-json/learnpress/v1/token',
        method: 'POST',
        data: {
          username: state.username,
          password: state.password,
        },
      });
      console.log('Login API response:', response);
      // Save token and user info
      await saveAsyncData('auth_token', response.token);
      await saveAsyncData('user_details', JSON.stringify({
        id: response.user_id,
        username: response.user_login,
        email: response.user_email,
        displayName: response.user_display_name,
      }));
      console.log('Saved user_details:', {
        id: response.user_id,
        username: response.user_login,
        email: response.user_email,
        displayName: response.user_display_name,
      });
      dispatch(signIn({
        token: response.token,
        signType: 'student',
        userDetails: {
          id: response.user_id,
          username: response.user_login,
          email: response.user_email,
          displayName: response.user_display_name,
        },
      }));
      navigation.replace('Main');
    } catch (err: any) {
      // Show specific API error message if available and map to user-friendly messages
      let errorMessage = 'Login failed';
      const apiMessage = err?.response?.data?.message || err?.message || '';
      if (apiMessage.includes('Unknown email address')) {
        errorMessage = 'Wrong email';
      } else if (apiMessage.toLowerCase().includes('incorrect')) {
        errorMessage = 'Password is invalid';
      } else if (apiMessage) {
        errorMessage = apiMessage;
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0} 
    >
    
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.imageWrapper}>
            <Image source={hatImage} style={styles.hatImage} resizeMode="contain" />
          </View>
          <LinearGradient
            colors={[themeColors.surface, themeColors.background]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.formWrapper}
          >
            <TextField
              label="Username"
              labelStyle={{ fontWeight: 'bold', fontSize: 15, color: themeColors.secondary }}
              value={state.username}
              onChangeText={text => handleOnChangeText(text, 'username')}
              placeholder="Enter your username"
              errorMessage={fieldErrors.username}
            />
            <TextField
              label="Password"
              labelStyle={{ fontWeight: 'bold', fontSize: 15, color: themeColors.secondary }}
              value={state.password}
              onChangeText={text => handleOnChangeText(text, 'password')}
              placeholder="Enter your password"
              isPassword
              errorMessage={fieldErrors.password}
            />
            {error ? (
              <TextView variant="error" style={styles.errorText}>{error}</TextView>
            ) : null}
            <PrimaryButton
              title={loading ? 'Logging in...' : 'Login'}
              onPress={handleLogin}
              disabled={loading}
              style={styles.loginButton}
            />
            <TouchableOpacity style={styles.signupLink} onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.signupText}>
                new user? <Text style={styles.signupTextBold}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: themeColors.primary,
   
  },
  imageWrapper: {
    alignItems: 'center',
    marginBottom: spacing.major,
    width: '100%',
    
  },
  hatImage: {
    width: 220,
    height: 220,
    borderRadius: 60,
    alignSelf: 'center',
  
  },
  formWrapper: {
    width: '90%',
    borderRadius: spacing.major,
    padding: spacing.major,
    alignSelf: 'center',  
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  loginButton: {
    marginTop: spacing.minor,
    backgroundColor:themeColors.secondary,
    borderColor:themeColors.secondary
  },
  errorText: {
    color: 'red',
    marginTop: spacing.small,
    marginBottom: spacing.small,
    textAlign: 'center',
    fontFamily: Fonts.SpaceMonoRegular,
    ...fontStyle.Body_Regular,
  },
  signupLink: {
    marginTop: spacing.minor,
    alignItems: 'center',
  },
  signupText: {
    color: themeColors.onPrimary,
    fontSize: 15,
    opacity: 0.8,
  },
  signupTextBold: {
    color: themeColors.secondary,
    fontWeight: 'bold',
    fontSize: 15,
  },
});

export default Login;
