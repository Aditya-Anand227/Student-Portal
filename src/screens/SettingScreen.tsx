import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { BackHandler, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import CustomAlert from '../components/customAlert';
import Header from '../components/Header';
import Loader from '../components/Loader';
import Switch from '../components/Switch';
import TextView from '../components/TextView';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { useUpdates } from '../hooks/useUpdates';
import { RootState } from '../store';
import { signOut } from '../store/reducers/authSlice';
import { setDarkMode } from '../theme/themeSlice';
import { clearAsyncData, saveAsyncData } from '../utils/asyncStroage';


export default function SettingScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation<StackNavigationProp<any>>();

  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const isDarkMode = useSelector((state: RootState) => state.themeReducer.isDarkMode);
  const userDetails = useSelector((state: RootState) => state.authReducer.userDetails);
  const styles = style(themeColors);

  const { isChecking, checkForUpdates } = useUpdates();

  const [alertVisible, setAlertVisible] = React.useState(false);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (navigation.canGoBack()) {
          navigation.goBack();
        } else {
          // Stay on settings
          return true;
        }
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => {
        subscription.remove();
      };
    }, [navigation])
  );

  const handleDarkMode = async (value: boolean) => {
    dispatch(setDarkMode(value));
    await saveAsyncData('dark_mode', value);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title='Profile'
        menubar
      />
      <CustomAlert
        visible={alertVisible}
        onClose={() => setAlertVisible(false)}
        title="Logout"
        message="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        onConfirm={async () => {
          await clearAsyncData('auth_token');
          dispatch(signOut());
          navigation.replace('Login');
        }}
        onCancel={() => setAlertVisible(false)}
        type="danger"
        themeColors={themeColors}
      />
      <View style={{ flex: 1 }}>
        {/* Profile Card with Gradient */}
        <LinearGradient
          colors={[themeColors.background, themeColors.surface, themeColors.background]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardProfile}
        >
          <View style={{ flex: 1, alignItems: 'center' }}>
            {!userDetails ? (
              <Loader visible={true} size="small" />
            ) : (
              <>
                <View style={styles.avatarWrapper}>
                  <TextView style={styles.avatarText}>
                    {userDetails.displayName?.[0] || userDetails.username?.[0] || 'U'}
                  </TextView>
                </View>
                <TextView style={styles.profileName}>
                  {userDetails.displayName || userDetails.username}
                </TextView>
                <TextView style={styles.profileEmail}>
                  {userDetails.email}
                </TextView>
              </>
            )}
          </View>
        </LinearGradient>

        <ScrollView contentContainerStyle={[styles.contentWrapper, { flexGrow: 1 }]} showsVerticalScrollIndicator={true}>
          {/* General Settings Card with Gradient */}
          <LinearGradient
            colors={[themeColors.surface, themeColors.background, themeColors.surface]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardModern}
          >
          <View style={{ flex: 1 }}>
            <TextView style={styles.cardTitleText}>General Settings</TextView>
            <View style={styles.btnWrapperModern}>
              <TextView style={styles.btnText}>Dark mode</TextView>
              <Switch
                value={isDarkMode}
                onChange={(value) => handleDarkMode(value)}
                size={0.8}
              />
            </View>
          </View>
          </LinearGradient>

          {/* Skill enhancers */}
          <LinearGradient
            colors={[themeColors.surface, themeColors.background, themeColors.surface]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardModern}
          >
          <View style={{ flex: 1 }}>
            <TextView style={styles.cardTitleText}>Skill enhancers</TextView>
            {/* BLogs */}
            {/* <TouchableOpacity style={styles.btnWrapperModern} onPress={() => navigation.push('Blogs', { fromSettings: true })}>
              <TextView style={styles.btnText}>Blogs</TextView>
              <Ionicons name="newspaper" size={24} color={themeColors.secondary} />
            </TouchableOpacity> */}

            {/* skill enhancers */}

            <TouchableOpacity style={styles.btnWrapperModern} onPress={() => navigation.navigate('SkillEnhancer')}>
              <TextView style={styles.btnText}>Skill Enhancers</TextView>
              <Ionicons name="rocket" size={24} color={themeColors.secondary} />
            </TouchableOpacity>
          </View>
          </LinearGradient>



          {/* Profile Actions Card with Gradient */}
          <LinearGradient
            colors={[themeColors.surface, themeColors.background, themeColors.surface]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardModern}
          >
          <View style={{ flex: 1 }}>
            {/* my courses  */}
            <TextView style={styles.cardTitleText}>Profile</TextView>
            <TouchableOpacity style={styles.btnWrapperModern} onPress={() => navigation.navigate('MyCourses')}>
              <TextView style={styles.btnText}>My Courses</TextView>
              <Ionicons name="book" size={24} color={themeColors.secondary} />
            </TouchableOpacity>
            
            {/* Transactions */}
            <TouchableOpacity style={styles.btnWrapperModern} onPress={() => navigation.navigate('Transactions')}>
              <TextView style={styles.btnText}>Transactions</TextView>
              <Ionicons name="briefcase" size={24} color={themeColors.secondary} />
            </TouchableOpacity>

              {/* <TouchableOpacity style={styles.btnWrapperModern} onPress={() => navigation.navigate('PaymentScreen')}>
                <TextView style={styles.btnText}>Payments</TextView>
                <Ionicons name="card" size={24} color={themeColors.secondary} />
              </TouchableOpacity> */}

            <TouchableOpacity style={styles.btnWrapperModern} onPress={() => setAlertVisible(true)}>
              <TextView style={styles.btnText}>Logout</TextView>
              <Ionicons name="power" size={24} color={themeColors.secondary} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnWrapperModern}  onPress={() => checkForUpdates()} >
              <TextView style={styles.btnText} >Check for updates</TextView>
              <Ionicons name="sync" size={24} color={themeColors.secondary} />
            </TouchableOpacity>

           
          </View>
          </LinearGradient>
        </ScrollView>
        {/* <View style={styles.updateBtnWrapper}>
        <TextView variant='info' style={styles.updateBtn} onPress={() => checkForUpdates()}>Check for update</TextView>
        </View> */}
      </View>
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  contentWrapper: {
    padding: spacing.major,
    paddingTop: spacing.extraLarge,
    paddingBottom: spacing.extraLarge,
    backgroundColor: themeColors.primary,
    borderTopLeftRadius: spacing.major,
    borderTopRightRadius: spacing.major,
  },
  cardProfile: {
    flexDirection: 'row',
    backgroundColor: themeColors.background,
    borderRadius: spacing.major,
    marginVertical: spacing.medium,
    alignSelf: 'center',
    alignItems: 'center',
    padding: spacing.major,
    width: '95%',
    maxWidth: 420,
    borderWidth: 0,
    shadowColor: 'transparent',
  },
  cardModern: {
    flexDirection: 'column',
    backgroundColor: themeColors.surface,
    borderRadius: spacing.major,
    marginBottom: spacing.major,
    alignItems: 'flex-start',
    padding: spacing.major,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    borderWidth: 0,
    shadowColor: 'transparent',
  },
  cardTitleText: {
    color: themeColors.secondary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: spacing.minor,
    letterSpacing: 0.2,
  },
  btnWrapperModern: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.minor,
    borderRadius: spacing.mini,
    paddingHorizontal: 0,
    marginBottom: spacing.minor,
    backgroundColor: 'transparent',
    borderWidth: 0,
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: themeColors.section,
  },
  btnText: {
    color: themeColors.onPrimary,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  avatarWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: themeColors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.minor,
  },
  avatarText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  profileName: {
    color: themeColors.onPrimary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
    textAlign: 'center',
  },
  profileEmail: {
    color: themeColors.onPrimary,
    opacity: 0.7,
    fontSize: 14,
    marginBottom: 2,
    textAlign: 'center',
  },
  updateBtnWrapper: {
    padding: spacing.major,
    borderTopWidth: 1,
    borderColor: themeColors.section,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  updateBtn: {
    ...fontStyle.Body_Regular,
    textDecorationLine: 'underline',
    color: themeColors.secondary,
    fontWeight: '500',
    fontSize: 15,
    letterSpacing: 0.1,
    backgroundColor: 'transparent',
    padding: 0,
    borderRadius: 0,
    borderWidth: 0,
    elevation: 0,
  },
}); 