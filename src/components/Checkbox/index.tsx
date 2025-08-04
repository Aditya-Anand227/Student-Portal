import spacing from "@/src/constants/spaceing";
import { RootState } from "@/src/store";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";

interface CheckboxProps {
    value: boolean;
    onChange: (value: boolean) => void;
    size?: number;
    label?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
    value = false,
    onChange,
    size = 24,
    label = ""
}) => {
    const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
    const styles = style(themeColors);

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => onChange(!value)}
            activeOpacity={0.7}
        >
            <View style={[
                styles.checkbox,
                { width: size, height: size },
                value && styles.checked
            ]}>
                {value && (
                    <View style={styles.checkmark} />
                )}
            </View>
            {label && (
                <Text style={styles.label}>{label}</Text>
            )}
        </TouchableOpacity>
    );
};

const style = (themeColors: any) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.small,
    },
    checkbox: {
        borderWidth: 2,
        borderColor: '#666',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checked: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    checkmark: {
        width: '60%',
        height: '60%',
        backgroundColor: 'white',
        borderRadius: 2,
    },
    label: {
        fontSize: 16,
        color: '#333',
    },
});

export default Checkbox;