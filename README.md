# Desun Expo Template

A modern, well-structured React Native/Expo application template with TypeScript, Redux Toolkit, and React Query integration.

## 🚀 Features added

- **TypeScript Support**: Full TypeScript integration for better development experience
- **State Management**: Redux Toolkit for global state management
- **Data Fetching**: React Query for efficient data fetching and caching
- **Navigation**: React Navigation with multiple navigation types (Stack, Bottom Tabs, Drawer)
- **Theme Support**: Dark/Light mode with system theme integration
- **Modern Architecture**: Well-organized folder structure following best practices
- **Development Tools**: ESLint, TypeScript, and other development utilities

## 📦 Project Structure

```
src/
├── components/     # Reusable UI components
├── config/        # Configuration files
├── constants/     # Constant values
├── contexts/      # React Context providers
├── hooks/         # Custom React hooks
├── navigation/    # Navigation configuration
├── providers/     # App providers (Query, etc.)
├── screens/       # Screen components
├── services/      # API and other services
├── store/         # Redux store configuration
├── theme/         # Theme configuration
├── types/         # TypeScript type definitions
└── utils/         # Utility functions
```

## 🛠️ Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd desun_expo_template
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on specific platform**
   ```bash
   # For iOS
   npm run ios
   # For Android
   npm run android
   # For web
   npm run web
   ```

## 📱 Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start the app on Android emulator
- `npm run ios` - Start the app on iOS simulator
- `npm run web` - Start the app in web browser
- `npm run lint` - Run ESLint for code linting

## 🎨 Theme System

The app supports both light and dark themes with automatic system theme detection. Theme configuration can be found in `src/theme/`.

## 📏 Spacing System

The project implements a consistent spacing system defined in `src/constants/spacing.ts`. This system ensures uniform spacing throughout the application.

### Spacing Scale
```typescript
{
    micro: 2,        // Ultra small spacing (2px)
    mini: 4,         // Very small spacing (4px)
    small: 8,        // Small spacing (8px)
    medium: 10,      // Medium spacing (10px)
    body: 12,        // Body text spacing (12px)
    minor: 16,       // Minor section spacing (16px)
    subMajor: 20,    // Sub-major section spacing (20px)
    major: 24,       // Major section spacing (24px)
    extraLarge: 30,  // Extra large spacing (30px)
    extraExtraLarge: 40 // Ultra large spacing (40px)
}
```

### Usage
```typescript
import spacing from '../constants/spacing';

// Example usage in styles
const styles = StyleSheet.create({
    container: {
        padding: spacing.medium,
        marginBottom: spacing.minor,
    },
    section: {
        marginTop: spacing.major,
        paddingHorizontal: spacing.small,
    }
});
```

### Benefits
- **Consistency**: Ensures uniform spacing across the entire application
- **Maintainability**: Single source of truth for spacing values
- **Scalability**: Easy to modify spacing values globally
- **Type Safety**: Full TypeScript support with interface definitions

## 📝 Typography System

The project implements a comprehensive typography system defined in `src/types/fontStyle.ts` and `src/constants/fontFamily.ts`. This system ensures consistent text styling throughout the application.

### Font Family
```typescript
export const Fonts = {
    SpaceMonoRegular: 'SpaceMono-Regular',
};
```

### Typography Scale
The typography system includes a variety of text styles for different use cases:

#### Component-specific Styles
- **Display Title**: Large display text
- **Large Title**: Main section headers
- **Major Title**: Major section headers
- **Minor Title**: Minor section headers
- **Body Title**: Body text headers
- **Subtext Title**: Subtext headers
- **Stat Title**: Statistics and numbers

#### Text Variants
- **Regular**: Normal text weight
- **Medium**: Medium text weight
- **Title**: Bold text weight

#### Font Sizes
```typescript
{
    Minor: number;      // Smallest text size
    Small: number;      // Small text
    Standard: number;   // Standard text size
    Strong: number;     // Strong emphasis
    Large: number;      // Large text
    Major: number;      // Major text
    Extra_Large: number;// Extra large text
    Extra_Major: number;// Extra major text
}
```

#### Font Weights
```typescript
{
    weight100: '100',  // Thin
    weight200: '200',  // Extra Light
    weight300: '300',  // Light
    weight400: '400',  // Regular
    weight500: '500',  // Medium
    weight600: '600',  // Semi Bold
    weight700: '700'   // Bold
}
```

### Usage
```typescript
import { Fonts } from '../constants/fontFamily';
import { fontStyle } from '../types/fontStyle';

const styles = StyleSheet.create({
    title: {
        ...fontStyle.Major_Title,
        fontFamily: Fonts.SpaceMonoRegular,
    },
    body: {
        ...fontStyle.Body_Regular,
        fontFamily: Fonts.SpaceMonoRegular,
    }
});
```

### Benefits
- **Consistency**: Ensures uniform typography across the application
- **Maintainability**: Single source of truth for text styles
- **Scalability**: Easy to modify typography values globally
- **Type Safety**: Full TypeScript support with interface definitions
- **Hierarchy**: Clear visual hierarchy through predefined styles

## 🔄 Redux Store System

The project implements a robust state management system using Redux Toolkit, providing a centralized store for managing application state.

### Store Configuration
```typescript
// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import themeReducer from "../theme/themeSlice";
import authReducer from './reducers/authSlice';

export const store = configureStore({
  reducer: {
    authReducer,
    themeReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Authentication Slice
The authentication slice manages user authentication state:

```typescript
interface AuthState {
  userToken: string | null;
  isSignOut: boolean;
  signType: string | null;
  userDetails: any | null;
  loginStep: string;
}
```

#### Available Actions
- `signIn`: Handle user sign in
- `signOut`: Handle user sign out
- `newToken`: Update authentication token
- `restoreToken`: Restore previous session
- `updateUserDetails`: Update user information
- `updateLoginStep`: Update login process step

### Usage Example
```typescript
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { signIn, signOut } from '../store/reducers/authSlice';

// In your component
const dispatch = useDispatch();
const userToken = useSelector((state: RootState) => state.authReducer.userToken);

// Sign in
dispatch(signIn({
  token: 'user-token',
  signType: 'email',
  userDetails: { /* user data */ }
}));

// Sign out
dispatch(signOut());
```

### Benefits
- **Centralized State**: Single source of truth for application state
- **Type Safety**: Full TypeScript support
- **Predictable Updates**: State changes follow a unidirectional data flow
- **DevTools Integration**: Built-in Redux DevTools support
- **Middleware Support**: Easy integration of custom middleware
- **Code Splitting**: Modular reducer structure

### Best Practices
1. **State Organization**
   - Keep related state together
   - Use separate slices for different features
   - Maintain a flat state structure

2. **Action Naming**
   - Use clear, descriptive action names
   - Follow consistent naming conventions
   - Group related actions together

3. **Type Safety**
   - Define proper TypeScript interfaces
   - Use type inference where possible
   - Maintain strict type checking

4. **Performance**
   - Use selectors for derived data
   - Implement proper memoization
   - Avoid unnecessary re-renders

## 🎨 Theme System

The project implements a comprehensive theme system using Redux Toolkit for managing light and dark modes.

### Theme Configuration
```typescript
// Light Theme Colors
const lightColors = {
  primary: '#FFFFFF',
  onPrimary: '#000000',
};

// Dark Theme Colors
const darkColors = {
  primary: '#000000',
  onPrimary: '#FFFFFF',
};
```

### Theme State
```typescript
interface ThemeState {
  isDarkMode: boolean;
  colors: typeof lightColors;
}
```

### Available Actions
- `toggleTheme`: Toggle between light and dark mode
- `setDarkMode`: Set specific theme mode

### Usage Example
```typescript
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { toggleTheme, setDarkMode } from '../theme/themeSlice';

// In your component
const dispatch = useDispatch();
const isDarkMode = useSelector((state: RootState) => state.themeReducer.isDarkMode);
const colors = useSelector((state: RootState) => state.themeReducer.colors);

// Toggle theme
dispatch(toggleTheme());

// Set specific theme
dispatch(setDarkMode(true)); // For dark mode
dispatch(setDarkMode(false)); // For light mode
```

### Benefits
- **System Integration**: Automatic system theme detection
- **Type Safety**: Full TypeScript support
- **Consistent Styling**: Centralized color management
- **Easy Switching**: Simple theme toggling
- **State Persistence**: Theme preference is saved in Redux store

### Best Practices
1. **Color Usage**
   - Use theme colors for all UI elements
   - Maintain consistent color hierarchy
   - Consider accessibility in color choices

2. **Theme Switching**
   - Handle theme changes smoothly
   - Avoid jarring transitions
   - Test both themes thoroughly

3. **Component Design**
   - Design components to work in both themes
   - Use semantic color names
   - Consider contrast ratios

4. **Performance**
   - Minimize theme-dependent calculations
   - Use memoization for theme-dependent styles
   - Optimize theme switching performance

## 🔄 Data Fetching with TanStack Query

The project implements a robust data fetching solution using TanStack Query (React Query) for efficient server state management.

### Query Client Configuration
```typescript
const queryClientConfig = {
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,    // Disable refetch on window focus
      retry: 1,                       // Retry failed requests once
      staleTime: 5 * 60 * 1000,       // Data considered fresh for 5 minutes
      cacheTime: 10 * 60 * 1000,      // Cache kept for 10 minutes
      refetchOnMount: true,           // Refetch on component mount
      refetchOnReconnect: true,       // Refetch on network reconnect
    },
    mutations: {
      retry: 1,                       // Retry failed mutations once
    },
  },
};
```

### API Client Setup
```typescript
const apiClient = axios.create({
  baseURL: process.env.API_URL || 'https://api.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### Usage Example
```typescript
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '../services/api-client';

// Query Hook
const useUserData = (userId: string) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => apiRequest({
      url: `/users/${userId}`,
      method: 'GET'
    })
  });
};

// Mutation Hook
const useUpdateUser = () => {
  return useMutation({
    mutationFn: (userData) => apiRequest({
      url: '/users',
      method: 'PUT',
      data: userData
    })
  });
};

// In your component
const MyComponent = () => {
  const { data, isLoading, error } = useUserData('123');
  const { mutate } = useUpdateUser();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <View>
      <Text>{data.name}</Text>
      <Button 
        onPress={() => mutate({ name: 'New Name' })}
        title="Update Name"
      />
    </View>
  );
};
```

### Benefits
- **Automatic Caching**: Efficient data caching and revalidation
- **Background Updates**: Seamless background data synchronization
- **Error Handling**: Built-in error and loading states
- **Optimistic Updates**: Support for optimistic UI updates
- **Automatic Retries**: Configurable retry logic for failed requests
- **Type Safety**: Full TypeScript support

### Best Practices
1. **Query Keys**
   - Use consistent query key structure
   - Include all dependencies in query keys
   - Use array format for complex keys

2. **Data Fetching**
   - Implement proper error handling
   - Use appropriate loading states
   - Handle data transformations

3. **Caching Strategy**
   - Configure appropriate stale times
   - Implement proper cache invalidation
   - Use cache timeouts effectively

4. **Performance**
   - Implement proper data pagination
   - Use infinite queries for large datasets
   - Optimize query dependencies

### Error Handling
```typescript
const useUserData = (userId: string) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => apiRequest({
      url: `/users/${userId}`,
      method: 'GET'
    }),
    onError: (error) => {
      // Handle specific error cases
      if (error.response?.status === 401) {
        // Handle unauthorized
      }
    }
  });
};
```

### Cache Management
```typescript
// Invalidate specific queries
queryClient.invalidateQueries({ queryKey: ['user'] });

// Prefetch data
queryClient.prefetchQuery({
  queryKey: ['user', userId],
  queryFn: () => apiRequest({
    url: `/users/${userId}`,
    method: 'GET'
  })
});
```

## 📱 Over-The-Air (OTA) Updates

The project implements a robust Over-The-Air update system using Expo's Updates API, allowing seamless app updates without requiring users to download a new version from the app store.

### Update Channels
The project uses different update channels for various deployment scenarios:
```typescript
{
  "development": {
    "developmentClient": true,
    "distribution": "internal",
    "channel": "development"
  },
  "preview": {
    "distribution": "internal",
    "channel": "preview"
  },
  "production": {
    "autoIncrement": true,
    "channel": "production"
  }
}
```

### Update Hook Implementation
```typescript
const useUpdates = () => {
  const [state, setState] = useState<UpdateState>({
    isChecking: false,
    isDownloading: false,
    isAvailable: false,
    isError: false,
    currentVersion: Constants.expoConfig?.version || 'unknown',
    updateChannel: Updates.channel || 'default',
  });
  
  // ... update logic
};
```

### Features
- **Automatic Updates**:
  - Checks for updates on app launch
  - Periodic checks every 30 minutes
  - Silent background checks
  
- **Manual Updates**:
  - User-triggered update checks
  - Update download and installation
  - Restart prompts for applying updates

### Update Flow
```
1. Check for Updates
   ↓
2. If Update Available
   ↓
3. Show Update Prompt
   ↓
4. Download Update
   ↓
5. Show Restart Prompt
   ↓
6. Apply Update & Restart
```

### State Management
Tracks various update states:
- `isChecking`: Update check in progress
- `isDownloading`: Update download in progress
- `isAvailable`: Update available
- `isError`: Error state
- `currentVersion`: Current app version
- `updateChannel`: Current update channel
- `lastCheckTime`: Last update check timestamp

### Error Handling
```typescript
try {
  const update = await Updates.checkForUpdateAsync();
  // Handle update
} catch (error) {
  console.error('Error checking for updates:', error);
  // Handle error state
}
```

### Best Practices
1. **Update Channels**
   - Use appropriate channels for different environments
   - Maintain separate update streams
   - Test updates in preview channel

2. **User Experience**
   - Provide clear update notifications
   - Allow users to defer updates
   - Show update progress
   - Handle errors gracefully

3. **Update Management**
   - Regular update checks
   - Proper version tracking
   - Update channel management
   - Update size considerations

4. **Security**
   - Validate update packages
   - Secure update delivery
   - Handle failed updates
   - Maintain update integrity

### Usage Example
```typescript
const MyComponent = () => {
  const {
    isChecking,
    isAvailable,
    currentVersion,
    checkForUpdates,
    downloadAndApplyUpdate
  } = useUpdates();

  return (
    <View>
      <Text>Current Version: {currentVersion}</Text>
      <Button 
        onPress={checkForUpdates}
        title="Check for Updates"
        disabled={isChecking}
      />
      {isAvailable && (
        <Button 
          onPress={downloadAndApplyUpdate}
          title="Update Now"
        />
      )}
    </View>
  );
};
```

### Benefits
- **Seamless Updates**: Update app without store submission
- **Faster Deployment**: Quick bug fixes and feature updates
- **Version Control**: Track app versions effectively
- **User Control**: Allow users to manage updates
- **Error Recovery**: Handle update failures gracefully

### Limitations
- Updates must be compatible with the installed app version
- Update size limitations apply
- Some updates may require store submission
- Network dependency for update checks

## 🔄 Continuous Integration/Continuous Deployment (CI/CD)

The project implements a robust CI/CD pipeline using GitHub Actions and Expo Application Services (EAS) for automated testing, building, and deployment.

### Pipeline Structure
```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    name: Test and Lint
    # ... test job configuration
  
  build-android:
    name: Build Android
    # ... android build configuration
  
  build-ios:
    name: Build iOS
    # ... ios build configuration
```

### Build Profiles
```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "channel": "development"
    },
    "preview": {
      "distribution": "internal",
      "channel": "preview"
    },
    "production": {
      "autoIncrement": true,
      "channel": "production"
    },
    "ci-android": {
      "extends": "production",
      "android": {
        "buildType": "apk"
      },
      "channel": "ci"
    },
    "ci-ios": {
      "extends": "production",
      "ios": {
        "simulator": true
      },
      "channel": "ci"
    }
  }
}
```

### Pipeline Stages

1. **Test Stage**
   - Type checking with TypeScript
   - Linting with ESLint
   - Code quality checks
   - Runs on every push and pull request

2. **Build Stage**
   - Android build generation
   - iOS build generation
   - Runs only on main branch
   - Uses EAS build service

3. **Deployment Stage**
   - Internal distribution for development
   - Preview builds for testing
   - Production builds with version management
   - CI-specific builds for testing

### Environment Configuration
```yaml
env:
  EXPO_TOKEN: ${{ secrets.EXPO_TOKEN }}
  EAS_PROJECT_ID: ${{ secrets.EAS_PROJECT_ID }}
```

### Build Types

1. **Development Builds**
   - Development client enabled
   - Internal distribution
   - Development channel
   - For local development

2. **Preview Builds**
   - Internal distribution
   - Preview channel
   - For testing and QA

3. **Production Builds**
   - Auto-incrementing versions
   - Production channel
   - For app store submission

4. **CI Builds**
   - Android: APK build type
   - iOS: Simulator builds
   - CI-specific channel
   - For automated testing

### Quality Gates

1. **Code Quality**
   - TypeScript type checking
   - ESLint code linting
   - Code style enforcement
   - Best practices validation

2. **Build Quality**
   - Build success verification
   - Artifact generation
   - Version management
   - Channel distribution

3. **Deployment Quality**
   - Environment validation
   - Configuration verification
   - Security checks
   - Performance monitoring

### Best Practices

1. **Pipeline Management**
   - Use appropriate build profiles
   - Maintain separate channels
   - Implement proper versioning
   - Handle build artifacts

2. **Security**
   - Secure environment variables
   - Token-based authentication
   - Protected branch workflows
   - Secure build process

3. **Performance**
   - Optimize build times
   - Use caching effectively
   - Parallel job execution
   - Resource optimization

4. **Monitoring**
   - Track build status
   - Monitor deployment success
   - Log build artifacts
   - Track version history

### Usage Example

```bash
# Development build
eas build --profile development --platform android

# Preview build
eas build --profile preview --platform ios

# Production build
eas build --profile production --platform all

# CI build
eas build --profile ci-android --platform android
```

### Benefits
- **Automated Testing**: Consistent code quality checks
- **Streamlined Deployment**: Automated build and deployment
- **Version Control**: Automated version management
- **Environment Management**: Separate environments for different stages
- **Quality Assurance**: Automated quality gates
- **Security**: Secure build and deployment process

### Limitations
- Requires GitHub Actions minutes
- EAS build service limitations
- Platform-specific build requirements
- Network dependency for builds

## ⏰ Date/Time Formatting Utility

The project includes a robust date and time formatting utility that provides flexible date formatting options with support for multiple formats and locales.

### Format DateTime Function
```typescript
function formatDateTime(
    dateInput: string | Date,
    outputFormat: string
): string
```

### Supported Format Tokens
| Token | Description | Example |
|-------|-------------|---------|
| `YYYY` | Full year | 2024 |
| `YY` | Short year | 24 |
| `MMMM` | Full month name | January |
| `MMM` | Short month name | Jan |
| `MM` | Month number (padded) | 01 |
| `DDDD` | Full day name | Monday |
| `DDD` | Short day name | Mon |
| `DD` | Day of month (padded) | 01 |
| `HH` | 24-hour format | 13 |
| `h` | 12-hour format | 1 |
| `mm` | Minutes (padded) | 05 |
| `ss` | Seconds (padded) | 09 |
| `A` | AM/PM indicator | PM |

### Usage Examples
```typescript
import { formatDateTime } from '../utils/timer';

// Format current date
const now = new Date();
formatDateTime(now, 'YYYY-MM-DD');           // 2024-03-14
formatDateTime(now, 'DD/MM/YYYY');           // 14/03/2024
formatDateTime(now, 'MMMM DD, YYYY');        // March 14, 2024
formatDateTime(now, 'h:mm A');               // 2:30 PM
formatDateTime(now, 'HH:mm:ss');             // 14:30:00
formatDateTime(now, 'DDDD, MMMM DD, YYYY');  // Thursday, March 14, 2024

// Format date string
formatDateTime('14/03/2024', 'YYYY-MM-DD');  // 2024-03-14
```

### Features
- **Multiple Input Formats**: Accepts both Date objects and string inputs
- **Flexible Output**: Customizable output format using tokens
- **Locale Support**: Built-in month and day names
- **Error Handling**: Validates date inputs
- **Padding Support**: Automatic padding for numbers
- **12/24 Hour Format**: Support for both time formats

### Best Practices
1. **Input Validation**
   - Always validate date inputs
   - Handle invalid date formats gracefully
   - Use try-catch for error handling

2. **Format Consistency**
   - Use consistent date formats across the app
   - Document format patterns
   - Consider localization requirements

3. **Performance**
   - Cache formatted dates when possible
   - Avoid unnecessary re-formatting
   - Use appropriate format tokens

### Error Handling
```typescript
try {
    const formattedDate = formatDateTime('invalid-date', 'YYYY-MM-DD');
} catch (error) {
    // Handle invalid date error
    console.error('Invalid date format:', error);
}
```

### Common Use Cases
```typescript
// Display date in user-friendly format
const userFriendlyDate = formatDateTime(date, 'MMMM DD, YYYY');

// Format for API requests
const apiDate = formatDateTime(date, 'YYYY-MM-DD');

// Format for file names
const fileNameDate = formatDateTime(date, 'YYYYMMDD_HHmmss');

// Format for display with time
const dateTime = formatDateTime(date, 'MMM DD, YYYY h:mm A');
```

### Benefits
- **Consistency**: Ensures consistent date formatting across the application
- **Flexibility**: Supports multiple input and output formats
- **Maintainability**: Centralized date formatting logic
- **Type Safety**: Full TypeScript support
- **Error Handling**: Robust input validation

## 💾 Local Storage Management

The project implements a robust local storage management system using AsyncStorage for persistent data storage on the device.

### Core Functions
```typescript
// Get data from storage
const getAsyncData = async (STORAGE_KEY: string): Promise<any>

// Save data to storage
const saveAsyncData = async (STORAGE_KEY: string, value: any): Promise<void>

// Clear specific data from storage
const clearAsyncData = async (STORAGE_KEY: string): Promise<void>

// Save array data with duplicate checking
const saveArrayAsyncData = async (STORAGE_KEY: string, value: any): Promise<void>

// Get array data from storage
const getArrayAsyncData = async (STORAGE_KEY: string): Promise<any[]>
```

### Usage Examples
```typescript
import { 
  getAsyncData, 
  saveAsyncData, 
  clearAsyncData,
  saveArrayAsyncData,
  getArrayAsyncData 
} from '../utils/asyncStorage';

// Store user preferences
await saveAsyncData('user_preferences', {
  theme: 'dark',
  notifications: true
});

// Retrieve user preferences
const preferences = await getAsyncData('user_preferences');

// Store array of messages
await saveArrayAsyncData('messages', {
  message_id: '123',
  content: 'Hello World',
  timestamp: new Date()
});

// Get all messages
const messages = await getArrayAsyncData('messages');

// Clear specific data
await clearAsyncData('user_preferences');
```

### Features
- **Type Safety**: Full TypeScript support
- **Error Handling**: Comprehensive error management
- **Data Serialization**: Automatic JSON parsing/stringifying
- **Array Management**: Special handling for array data
- **Duplicate Prevention**: Built-in duplicate checking for arrays

### Best Practices
1. **Storage Keys**
   - Use consistent key naming convention
   - Prefix keys with feature/domain name
   - Document key usage

2. **Error Handling**
   - Always use try-catch blocks
   - Handle storage errors gracefully
   - Provide meaningful error messages

3. **Data Management**
   - Clear unused data
   - Handle storage limits
   - Implement data migration when needed

4. **Performance**
   - Minimize storage operations
   - Batch related operations
   - Cache frequently accessed data

### Common Use Cases

#### User Preferences
```typescript
// Save user preferences
const saveUserPreferences = async (preferences) => {
  await saveAsyncData('user_preferences', preferences);
};

// Get user preferences
const getUserPreferences = async () => {
  return await getAsyncData('user_preferences');
};
```

#### Message Storage
```typescript
// Save new message
const saveMessage = async (message) => {
  await saveArrayAsyncData('messages', message);
};

// Get all messages
const getMessages = async () => {
  return await getArrayAsyncData('messages');
};
```

#### Authentication Data
```typescript
// Save auth token
const saveAuthToken = async (token) => {
  await saveAsyncData('auth_token', token);
};

// Clear auth data
const clearAuthData = async () => {
  await clearAsyncData('auth_token');
};
```

### Error Handling
```typescript
try {
  await saveAsyncData('key', value);
} catch (error) {
  if (error.message === 'failed data save to device') {
    // Handle storage error
  }
}
```

### Benefits
- **Persistence**: Data survives app restarts
- **Offline Support**: Enables offline functionality
- **Performance**: Fast local data access
- **Security**: Data stored on device
- **Simplicity**: Easy to use API

### Storage Limits
- Consider device storage limitations
- Implement data cleanup strategies
- Monitor storage usage
- Handle storage full scenarios

## 🧭 Navigation

The app uses React Navigation with the following navigation types:
- Stack Navigation
- Bottom Tab Navigation
- Drawer Navigation

## 📚 Dependencies

### Core Dependencies
- `expo`: ^53.0.9
- `react`: 19.0.0
- `react-native`: 0.79.2
- `@reduxjs/toolkit`: ^2.8.2
- `@tanstack/react-query`: ^5.17.19
- `@react-navigation/native`: ^7.1.6

### Development Dependencies
- `typescript`: ~5.8.3
- `eslint`: ^9.25.0
- `@types/react`: ~19.0.10

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- Your Name - Ramij Dafadar

## 🙏 Acknowledgments

- Expo team for the amazing framework
- React Navigation team
- Redux Toolkit team
- React Query team
