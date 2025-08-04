import React, { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import ErrorBoundary from "react-native-error-boundary";
import 'react-native-url-polyfill/auto';
import { Provider } from 'react-redux';
import { useLoadFonts } from './src/hooks/useLoadFonts';
import { useUpdates } from './src/hooks/useUpdates';
import AppNavigator from './src/navigation/AppNavigator';
import { QueryProvider } from "./src/providers/QueryProvider";
import { restoreUserDetailsToRedux, store } from './src/store';
import { restoreToken } from './src/store/reducers/authSlice';
import { setDarkMode } from './src/theme/themeSlice';
import { getAsyncData } from './src/utils/asyncStroage';

function App() {
    const systemTheme = useColorScheme();
    const [fontsLoaded] = useLoadFonts();
    const { currentVersion, isChecking, checkForUpdates, isAvailable } = useUpdates();
    const [timestamp] = useState(() => new Date().toLocaleTimeString());

    useEffect(() => {
        const bootstrapAsync = async () => {
            // Check for persisted dark mode state
            const persistedDarkMode = await getAsyncData('dark_mode');
            if (persistedDarkMode !== null && typeof persistedDarkMode === 'boolean') {
                store.dispatch(setDarkMode(persistedDarkMode));
            } else if (systemTheme) {
                const isDarkMode = systemTheme === 'dark';
                store.dispatch(setDarkMode(isDarkMode));
            }
            // Restore token and user details on app launch
            const token = await getAsyncData('auth_token');
            if (token) {
                store.dispatch(restoreToken({ token, signType: 'student' }));
            }
            await restoreUserDetailsToRedux(store.dispatch);
        };
        bootstrapAsync();
    }, [systemTheme]);

    if (!fontsLoaded || isChecking) return null;

    const ErrorFallback = ({ error, ...props }: { error: Error, }) => {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Oops! Something went wrong:</Text>
                <Text style={styles.message}>{error.message}</Text>
            </View>
        );
    }

    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Provider store={store}>
                <QueryProvider>
                    <SafeAreaView style={{ flex: 1 }}>
                        <StatusBar />
                        
                        {/* <View style={styles.timestampContainer}>
                            <TextView variant="tertiary" size="sm" weight="bold">
                                Last update: {timestamp}
                            </TextView>
                        </View>
                        <View style={styles.versionContainer}>
                            <TextView variant="info" size="md" weight="bold">
                                Version: {currentVersion}
                            </TextView>
                            <TouchableOpacity onPress={() => checkForUpdates()}>
                                <TextView variant="info" size="md" weight="bold" style={styles.updateText}>
                                    Check for Updates
                                </TextView>
                            </TouchableOpacity>
                        </View> */}
                        <AppNavigator />
                    </SafeAreaView>
                </QueryProvider>
            </Provider>
        </ErrorBoundary>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 22, fontWeight: 'bold', marginBottom: 10, color: 'red'
    },
    message: {
        fontSize: 16, marginBottom: 20, color: '#666', textAlign: 'center'
    },
    versionContainer: {
        padding: 10,
        backgroundColor: '#f0f0f0',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    versionText: {
        fontSize: 14,
        color: '#666'
    },
    updateText: {
        fontSize: 14,
        color: '#007AFF',
        textDecorationLine: 'underline'
    },
    timestampContainer: {
        padding: 5,
        backgroundColor: '#e0e0e0',
        alignItems: 'center',
        marginTop: StatusBar.currentHeight
    },
    timestampText: {
        fontSize: 12,
        color: '#666'
    }
});

export default App; 