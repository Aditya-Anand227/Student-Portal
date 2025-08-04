import fontStyle from '@/src/constants/fontStyle';
import spacing from '@/src/constants/spaceing';
import { ReactNode } from 'react';
import { ActivityIndicator, Pressable, PressableProps, StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';

export type ButtonBaseProps = Pick<PressableProps, 'onPress' | 'onPressIn' | 'onPressOut' | 'disabled'> & {
    fill?: boolean;
    title: string;
    titleStyles?: StyleProp<TextStyle>;
    // iconProps?: {name?: keyof IconEnum; color?: string;}
    renderIcon?: ReactNode | undefined;
    color?: string;
    loaderColor?: string;
    isLoading?: boolean;
    style?: StyleProp<ViewStyle>;
};


export const ButtonBase: React.FC<ButtonBaseProps> = props => {
    const {
        fill,
        style: styleProp,
        titleStyles,
        color,
        ...pressableProps
    } = { ...props };

    const containerStyle: StyleProp<ViewStyle> = {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.body,
        borderRadius: spacing.small,
        backgroundColor: fill ? "#000" : "transparent",
        borderWidth: fill ? 0 : 1,
        borderColor: "#000",
    }

    const textStyle: StyleProp<TextStyle> = {
        color: fill ? "#fff" : "#000",
        ...fontStyle.Minor_Title,
    }

    return (
        <Pressable
            {...pressableProps}
            style={[containerStyle, styleProp]}
        >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                {/* {(props.renderIcon || props.iconProps?.name) && !props.isLoading && (
                    <>
                        {props.renderIcon ? props.renderIcon : (
                            {
                                props?.iconProps?.name && (
                                <Icon
                                    name={props.iconProps.name}
                                    color={props.iconProps.color || (fill ? "#fff" : "#000")}
                                />
                            )
                            }
                        )}
                    </>
                )} */}

                {props.isLoading && <ActivityIndicator size="small" color={props.loaderColor || (fill ? "#fff" : "#000")} />}
                
                {props.title.length > 0 && (
                    <Text style={[textStyle, titleStyles, color ? {color: color} : null]}>{props.title}</Text>
                )}
            </View>
        </Pressable>
    )
}
