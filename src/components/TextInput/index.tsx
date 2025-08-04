import spacing from '@/src/constants/spaceing';
import { RootState } from '@/src/store';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    StyleProp,
    StyleSheet,
    TextInput,
    TextInputProps,
    TextStyle,
    TouchableOpacity,
    View
} from 'react-native';
import { useSelector } from 'react-redux';
import TextView from '../TextView';

interface TextFieldProps extends TextInputProps {
    label?: string;
    placeholder?: string;
    isPassword?: boolean;
    supportText?: string;
    errorMessage?: string;
    generateCount?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    footerSupportSection?: React.ReactNode;
    disabled?: boolean;
    onRightIconPress?: () => void;
    labelStyle?: StyleProp<TextStyle>;
}

const TextField: React.FC<TextFieldProps> = props => {
    const {
        placeholder,
        generateCount,
        isPassword = false,
        errorMessage,
        footerSupportSection,
        rightIcon,
        leftIcon,
        disabled,
        onRightIconPress,
    } = { ...props };

    const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
    const styles = style(themeColors);

    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(isPassword);
    const isError = !!errorMessage;
    const textCount = props.value?.length;

    const handleFocus = () => {
        setIsFocused(true);
    }

    const handleBlur = () => {
        setIsFocused(false);
    }

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    const renderRightIcon = () => {
        if (isPassword) {
            return (
                <TouchableOpacity
                    onPress={togglePasswordVisibility}
                    style={styles.icon}
                    disabled={disabled}
                >
                    <Ionicons name={showPassword ? "eye-off" : "eye"} size={24} color="black" />
                </TouchableOpacity>
            );
        }
        return rightIcon ? <TouchableOpacity style={styles.icon} onPress={onRightIconPress}>{rightIcon}</TouchableOpacity> : null;
    }

    return (
        <View style={[styles.container]}>
            {props.label && <TextView style={[styles.label, props.labelStyle]}>{props.label}</TextView>}

            <View style={[styles.inputWrapper, isFocused && styles.focusedInput, isError && styles.errorInput]}>
                {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

                <TextInput
                    placeholder={placeholder}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    selectionColor={"gray"}
                    placeholderTextColor="#999"
                    style={[styles.input]}
                    secureTextEntry={showPassword}
                    {...props}
                    editable={!disabled}
                />

                {renderRightIcon()}
            </View>

            <>
                {
                    footerSupportSection ? footerSupportSection : (
                        <View>
                            <TextView>{props.supportText}</TextView>
                        </View>
                    )
                }
                {generateCount && props.maxLength && (
                    <View style={styles.countStyle}>
                        <CountView
                            count={textCount}
                            total={props.maxLength}
                            isError={isError}
                            disabled={disabled}
                        />
                    </View>
                )}
            </>
        </View>
    );
};

const CountView: React.FC<Pick<TextFieldProps, 'disabled'> & {
    count: number | undefined;
    total: number | undefined;
    isError: boolean;
}> = props => {
    if (!props.total) {
        throw new Error('Max length required for generating count');
    }

    const labelStyles: StyleProp<TextStyle> = {
        color: props.disabled ? '#999' : props.isError ? 'red' : '#000',
    }
    return (
        <TextView
            variant={props.isError ? 'error' : 'primary'}
            colorIntensity='main'
            weight='medium'
            style={labelStyles}
        >
            {`${props.count === undefined ? 0 : props.count} / ${props.total}`}
        </TextView>
    )
}

const style = (themeColors: any) => StyleSheet.create({
    container: {
        marginVertical: spacing.mini,
    },
    label: {
        fontSize: 12,
        marginBottom: 4,
        color: themeColors.onPrimary,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderColor: themeColors.secondary || '#888',
        paddingHorizontal: 0,
        backgroundColor: 'transparent',
        borderRadius: 0,
        marginBottom: 8,
    },
    input: {
        flex: 1,
        height: 40,
        fontSize: 16,
        color: '#000',
        backgroundColor: 'transparent',
        paddingHorizontal: 0,
        paddingVertical: 0,
    },
    icon: {
        paddingHorizontal: 4,
    },
    supportText: {
        marginTop: 4,
        fontSize: 12,
        color: '#666',
    },
    errorInput: {
        borderColor: 'red',
    },
    errorText: {
        color: '#f00',
    },
    countStyle: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        width: 50
    },
    focusedInput: {
        borderColor: 'green',
    },
});

export default TextField;
