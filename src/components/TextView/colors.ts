import { TextStyle } from 'react-native';

export type TextVariant = 'primary' | 'secondary' | 'tertiary' | 'error' | 'success' | 'warning' | 'info' | 'default';

// Base colors using theme
export const getThemeColors = (colors: any) => ({
    // Primary colors
    primary: {
        main: colors.onPrimary,
        light: colors.onPrimary,
        dark: colors.onPrimary,
        contrast: colors.onPrimary,
    },
    // Secondary colors
    secondary: {
        main: colors.secondary,
        light: colors.secondary,
        dark: colors.secondary,
        contrast: colors.onPrimary,
    },
    // Tertiary colors
    tertiary: {
        main: colors.surface,
        light: colors.surface,
        dark: colors.surface,
        contrast: colors.onPrimary,
    },
    // Semantic colors
    error: {
        main: '#FF3B30',
        light: '#FF6B6B',
        dark: '#CC0000',
        contrast: '#FFFFFF',
    },
    success: {
        main: '#34C759',
        light: '#66D98F',
        dark: '#008A00',
        contrast: '#FFFFFF',
    },
    warning: {
        main: '#FF9500',
        light: '#FFB340',
        dark: '#CC7700',
        contrast: '#000000',
    },
    info: {
        main: '#007AFF',
        light: '#4DA3FF',
        dark: '#0055CC',
        contrast: '#FFFFFF',
    },
    // Neutral colors
    neutral: {
        main: colors.primary,
        light: colors.primary,
        dark: colors.primary,
        contrast: colors.onPrimary,
    },
});

// Generate variant styles
export const getVariantStyles = (colors: any): Record<TextVariant, TextStyle> => ({
    primary: {
        color: colors.primary.main,
    },
    secondary: {
        color: colors.secondary.main,
    },
    tertiary: {
        color: colors.tertiary.main,
    },
    error: {
        color: colors.error.main,
    },
    success: {
        color: colors.success.main,
    },
    warning: {
        color: colors.warning.main,
    },
    info: {
        color: colors.info.main,
    },
    default: {
        color: colors.neutral.main,
    },
});

// Generate light variant styles
export const getLightVariantStyles = (colors: any): Record<TextVariant, TextStyle> => ({
    primary: {
        color: colors.primary.light,
    },
    secondary: {
        color: colors.secondary.light,
    },
    tertiary: {
        color: colors.tertiary.light,
    },
    error: {
        color: colors.error.light,
    },
    success: {
        color: colors.success.light,
    },
    warning: {
        color: colors.warning.light,
    },
    info: {
        color: colors.info.light,
    },
    default: {
        color: colors.neutral.light,
    },
});

// Generate dark variant styles
export const getDarkVariantStyles = (colors: any): Record<TextVariant, TextStyle> => ({
    primary: {
        color: colors.primary.dark,
    },
    secondary: {
        color: colors.secondary.dark,
    },
    tertiary: {
        color: colors.tertiary.dark,
    },
    error: {
        color: colors.error.dark,
    },
    success: {
        color: colors.success.dark,
    },
    warning: {
        color: colors.warning.dark,
    },
    info: {
        color: colors.info.dark,
    },
    default: {
        color: colors.neutral.dark,
    },
});

// Generate contrast variant styles
export const getContrastVariantStyles = (colors: any): Record<TextVariant, TextStyle> => ({
    primary: {
        color: colors.primary.contrast,
    },
    secondary: {
        color: colors.secondary.contrast,
    },
    tertiary: {
        color: colors.tertiary.contrast,
    },
    error: {
        color: colors.error.contrast,
    },
    success: {
        color: colors.success.contrast,
    },
    warning: {
        color: colors.warning.contrast,
    },
    info: {
        color: colors.info.contrast,
    },
    default: {
        color: colors.neutral.contrast,
    },
}); 