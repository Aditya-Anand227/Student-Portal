import Constants from 'expo-constants';
import * as Updates from 'expo-updates';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Platform } from 'react-native';

interface UpdateState {
  isChecking: boolean;
  isDownloading: boolean;
  isAvailable: boolean;
  isError: boolean;
  error?: Error;
  currentVersion: string;
  updateChannel: string;
  lastCheckTime?: Date;
}

export const useUpdates = () => {
  const [state, setState] = useState<UpdateState>({
    isChecking: false,
    isDownloading: false,
    isAvailable: false,
    isError: false,
    currentVersion: Constants.expoConfig?.version || 'unknown',
    updateChannel: Updates.channel || 'default',
  });

  const updateState = useCallback((newState: Partial<UpdateState>) => {
    setState(prev => ({ ...prev, ...newState }));
  }, []);

  const checkForUpdates = useCallback(async (silent: boolean = false) => {
    try {
      // Skip in development
      if (__DEV__) {
        console.log('Skipping update check in development mode');
        return;
      }

      updateState({ isChecking: true, isError: false });

      const update = await Updates.checkForUpdateAsync();
      
      updateState({
        isChecking: false,
        isAvailable: update.isAvailable,
        lastCheckTime: new Date(),
      });

      if (update.isAvailable && !silent) {
        Alert.alert(
          'Update Available',
          'A new version is available. Would you like to update now?',
          [
            {
              text: 'Later',
              style: 'cancel',
            },
            {
              text: 'Update',
              onPress: () => downloadAndApplyUpdate(),
            },
          ]
        );
      }
    } catch (error) {
      console.error('Error checking for updates:', error);
      updateState({
        isChecking: false,
        isError: true,
        error: error as Error,
      });

      if (!silent) {
        Alert.alert(
          'Update Check Failed',
          'Unable to check for updates. Please try again later.'
        );
      }
    }
  }, [updateState]);

  const downloadAndApplyUpdate = useCallback(async () => {
    try {
      updateState({ isDownloading: true, isError: false });

      const result = await Updates.fetchUpdateAsync();
      
      if (result.isNew) {
        updateState({ isDownloading: false });
        
        Alert.alert(
          'Update Ready',
          'The update has been downloaded. Would you like to restart the app now?',
          [
            {
              text: 'Later',
              style: 'cancel',
            },
            {
              text: 'Restart',
              onPress: async () => {
                try {
                  await Updates.reloadAsync();
                } catch (error) {
                  console.error('Error reloading app:', error);
                  Alert.alert(
                    'Error',
                    'Failed to restart the app. Please try again later.'
                  );
                }
              },
            },
          ]
        );
      } else {
        updateState({ isDownloading: false });
      }
    } catch (error) {
      console.error('Error downloading update:', error);
      updateState({
        isDownloading: false,
        isError: true,
        error: error as Error,
      });
      
      Alert.alert(
        'Update Failed',
        'Failed to download the update. Please try again later.'
      );
    }
  }, [updateState]);

  // Check for updates on mount
  useEffect(() => {
    checkForUpdates(true);
  }, [checkForUpdates]);

  // Auto-check for updates every 30 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      checkForUpdates(true);
    }, 30 * 60 * 1000); // 30 minutes

    return () => clearInterval(interval);
  }, [checkForUpdates]);

  return {
    ...state,
    checkForUpdates,
    downloadAndApplyUpdate,
    isDevelopmentBuild: __DEV__,
    platform: Platform.OS,
  };
}; 