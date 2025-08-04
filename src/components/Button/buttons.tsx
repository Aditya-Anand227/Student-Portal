import spacing from '@/src/constants/spaceing';
import React, { useState } from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { ButtonBase, ButtonBaseProps } from './base';


export const PrimaryButton: React.FC<ButtonBaseProps> = props => {
    const { style, ...rest } = props;
    const [pressed, setPressed] = useState<boolean>(false);

    const baseStyle: StyleProp<ViewStyle> = {
        backgroundColor: props.disabled ? "#E0E0E0" : pressed ? "#0056b3" : "#007bff",
    };

    const titleStyles: StyleProp<TextStyle> = {
        color: props.disabled ? "#9E9E9E" : "#FFFFFF",
    };

    const iconColor = props.disabled ? "#9E9E9E" : "#FFFFFF";

    return (
        <ButtonBase
            titleStyles={titleStyles}
            // iconProps={{ name: props.iconProps?.name, color: iconColor}}
            style={[baseStyle, style]}
            loaderColor={iconColor}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            {...rest}
        />
    );
};

export const OutlineButton: React.FC<ButtonBaseProps> = props => {
    const { style, ...rest } = props;
    const [pressed, setPressed] = useState<boolean>(false);

    const baseStyle: StyleProp<ViewStyle> = {
        borderColor: props.disabled ? "#E0E0E0" : "#007bff",
        borderWidth: spacing.micro,
        backgroundColor: pressed ? "#F5F5F5" : "transparent",
    };

    const titleStyles: StyleProp<TextStyle> = {
        color: props.disabled ? "#9E9E9E" : "#007bff",
    };

    const iconColor = props.disabled ? "#9E9E9E" : "#007bff";

    return (
        <ButtonBase
            titleStyles={titleStyles}
            style={[baseStyle, style]}
            loaderColor={iconColor}
            // iconProps={{ name: props.iconProps?.name, color: iconColor}}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            {...rest}
        />
    );
};

export const TextButton: React.FC<ButtonBaseProps> = props => {
    const { style, ...rest } = props;
    const [pressed, setPressed] = useState<boolean>(false);

    const baseStyle: StyleProp<ViewStyle> = {
        backgroundColor: props.disabled ? "transparent" : pressed ? "#F5F5F5" : "transparent",
    };

    const titleStyles: StyleProp<TextStyle> = {
        color: props.disabled ? "#9E9E9E" : "#007bff",
    };

    const iconColor = props.disabled ? "#9E9E9E" : "#007bff";

    return (
        <ButtonBase
            titleStyles={titleStyles}
            style={[baseStyle, style]}
            loaderColor={iconColor}
            // iconProps={{ name: props.iconProps?.name, color: iconColor}}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            {...rest}
        />
    );
};

export const ErrorButton: React.FC<ButtonBaseProps> = props => {
    const { style, ...rest } = props;
    const [pressed, setPressed] = useState<boolean>(false);

    const baseStyle: StyleProp<ViewStyle> = {
        backgroundColor: props.disabled ? "#E0E0E0" : pressed ? "#c82333" : "#dc3545",
    };

    const titleStyles: StyleProp<TextStyle> = {
        color: props.disabled ? "#9E9E9E" : "#FFFFFF",
    };

    const iconColor = props.disabled ? "#9E9E9E" : "#FFFFFF";

    return (
        <ButtonBase
            titleStyles={titleStyles}
            style={[baseStyle, style]}
            loaderColor={iconColor}
            // iconProps={{ name: props.iconProps?.name, color: iconColor}}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            {...rest}
        />
    );
};
  
export const ElevatedButton: React.FC<ButtonBaseProps> = props => {
    const { style, ...rest } = props;
    const [pressed, setPressed] = useState<boolean>(false);

    const baseStyle: StyleProp<ViewStyle> = {
        backgroundColor: pressed ? "#0056b3" : "#007bff",
    };

    const titleStyles: StyleProp<TextStyle> = {
        color: props.disabled ? "#9E9E9E" : "#FFFFFF",
    };

    const iconColor = props.disabled ? "#9E9E9E" : "#FFFFFF";

    const elevatedStyles: StyleProp<ViewStyle> = {
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 2,
    };

    const loadingColor = props.disabled ? "#9E9E9E" : "#FFFFFF";

    return (
        <ButtonBase
            titleStyles={titleStyles}
            style={[baseStyle, props.disabled ? undefined : elevatedStyles, style]}
            loaderColor={loadingColor}
            // iconProps={{ name: props.iconProps?.name, color: iconColor}}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            {...rest}
        />
    );
};
