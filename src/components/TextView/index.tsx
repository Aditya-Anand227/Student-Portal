import React from "react";
import { StyleSheet, Text, TextProps, TextStyle } from "react-native";
import { useSelector } from 'react-redux';
import { RootState } from '../../store/index';
import { TextVariant, getContrastVariantStyles, getDarkVariantStyles, getLightVariantStyles, getThemeColors, getVariantStyles } from './colors';

// Define sizes with their styles
export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

// Define weights
export type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold';

// Define alignments
export type TextAlign = 'auto' | 'left' | 'right' | 'center' | 'justify';

// Define color intensity
export type ColorIntensity = 'main' | 'light' | 'dark' | 'contrast';

interface TextViewProps extends TextProps {
    variant?: TextVariant;
    colorIntensity?: ColorIntensity;
    size?: TextSize;
    weight?: TextWeight;
    align?: TextAlign;
    numberOfLines?: number;
    ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
    children: React.ReactNode;
}

// Size styles with proper typography
const sizeStyles: Record<TextSize, TextStyle> = {
    xs: {
        fontSize: 12,
        lineHeight: 16,
    },
    sm: {
        fontSize: 14,
        lineHeight: 20,
    },
    md: {
        fontSize: 16,
        lineHeight: 24,
    },
    lg: {
        fontSize: 18,
        lineHeight: 28,
    },
    xl: {
        fontSize: 20,
        lineHeight: 30,
    },
    '2xl': {
        fontSize: 24,
        lineHeight: 32,
    },
};

// Weight styles
const weightStyles: Record<TextWeight, TextStyle> = {
    normal: {
        fontWeight: '400',
    },
    medium: {
        fontWeight: '500',
    },
    semibold: {
        fontWeight: '600',
    },
    bold: {
        fontWeight: '700',
    },
};

const TextView: React.FC<TextViewProps> = ({
    variant = 'default',
    colorIntensity = 'main',
    size = 'md',
    weight = 'normal',
    align = 'left',
    numberOfLines,
    ellipsizeMode,
    children,
    style,
    ...rest
}) => {
    const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
    const colors = getThemeColors(themeColors);

    // Get the appropriate color style based on intensity
    const getColorStyle = () => {
        switch (colorIntensity) {
            case 'light':
                return getLightVariantStyles(colors)[variant];
            case 'dark':
                return getDarkVariantStyles(colors)[variant];
            case 'contrast':
                return getContrastVariantStyles(colors)[variant];
            default:
                return getVariantStyles(colors)[variant];
        }
    };

    const textStyles = StyleSheet.create({
        base: {
            ...getColorStyle(),
            ...sizeStyles[size],
            ...weightStyles[weight],
            textAlign: align,
        },
    });

    return (
        <Text
            style={[textStyles.base, style]}
            numberOfLines={numberOfLines}
            ellipsizeMode={ellipsizeMode}
            {...rest}
        >
            {children}
        </Text>
    );
};

export default TextView;

