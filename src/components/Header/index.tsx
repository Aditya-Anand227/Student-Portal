import fontStyle from '@/src/constants/fontStyle';
import spacing from '@/src/constants/spaceing';
import { RootState } from '@/src/store';
import { MaterialIcons } from '@expo/vector-icons';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useSelector } from 'react-redux';
import TextField from '../TextInput';

type DrawerParamList = {
    'Main Tabs': undefined;
    'Profile': undefined;
    'Settings': undefined;
};

type NavigationProp = DrawerNavigationProp<DrawerParamList>;

interface HeaderProps {
    title?: string;
    search?: boolean;
    rightIcon?: React.ReactNode;
    customRightIconPress?: () => void; 
    menuIcon?: boolean;
    leftIcon?: React.ReactNode;
    customLeftIconPress?: () => void;
    menubar?: boolean;
    onChangeText?: (text: string) => void;
    rightIconPress?: () => void;
    searchValue?: string;
    hideBack?: boolean;
}

const LOGO_URI = require('@/assets/images/desuntechnologylogo.png'); 

const Header: React.FC<HeaderProps> = ({
    title,
    search = false,
    rightIcon,
    customRightIconPress,
    menuIcon = false,
    leftIcon,
    customLeftIconPress,
    menubar = false,
    onChangeText,
    rightIconPress,
    searchValue,
    hideBack
}) => {
    const navigation = useNavigation<NavigationProp>();

    const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
    const styles = style(themeColors);

    const [isSearch, setIsSearch] = useState<boolean>(false);

    const borderStyles: ViewStyle = {
        borderBottomWidth: 0.5,
        borderBottomColor: "gray",
    };

    const toggleSearch = () => {
        setIsSearch(!isSearch);
    }

    return (
        <>
            <View style={[styles.container, menubar && borderStyles]}>
                <View style={styles.leftRow}>
                    {!hideBack && (
                <TouchableOpacity onPress={customLeftIconPress || navigation.goBack}>
                    {leftIcon ? leftIcon : (
                        <MaterialIcons name="arrow-back" size={30} color={themeColors.onPrimary}/>
                    )}
                </TouchableOpacity>
                    )}
                    <Text style={styles.title} numberOfLines={1}>{title}</Text>
                </View>
                <Image source={LOGO_URI} style={styles.logo} resizeMode="contain" />
            </View>
            {isSearch && (
                <View style={{ paddingHorizontal: spacing.minor }}>
                    <TextField
                        placeholder="Search"
                        leftIcon={<MaterialIcons name="search" size={24} color={themeColors.onPrimary} />}
                        rightIcon={<MaterialIcons name="close" size={24} color={themeColors.onPrimary} />}
                        onRightIconPress={rightIconPress}
                        value={searchValue}
                        onChangeText={onChangeText}
                    />
                </View>
            )}
        </>
    )
}

const style = (themeColors: any) => StyleSheet.create({
    container: {
        backgroundColor: "transparent",
        paddingVertical: spacing.small,
        paddingHorizontal: spacing.minor,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    leftRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    title: {
        ...fontStyle.Major_Title_btn,
        marginLeft: 10,
        color: themeColors.onPrimary,
        textAlign: 'left',
        flexShrink: 1,
    },
    logo: {
        width: 38,
        height: 38,
        marginLeft: 10,
        
    },
})

export default Header;