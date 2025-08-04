import React, { useEffect, useState } from "react";
import { Animated, Easing, TouchableOpacity } from "react-native";

interface SwitchProps {
    value: boolean;
    onChange: (value: boolean) => void;
    size?: number;
}

const toggleStyle = (size: number, animatedValue: Animated.Value) => ({
    height: 24 * size,
    width: 24 * size,
    backgroundColor: "#fff",
    borderRadius: 32,
    transform: [
        {
            translateX: animatedValue,
        },
    ],
})

const containerStyle = (size: number, isActive: boolean) => ({
    backgroundColor: isActive ? "green" : "gray",
    height: 32 * size,
    width: 64 * size,
    borderRadius: 32,
    padding: 4 * size
})

const Switch: React.FC<SwitchProps> = ({ value, onChange, size = 1 }) => {
    const [animatedValue] = useState(new Animated.Value(0));

    useEffect(() => {
        Animated.timing(animatedValue, {
            toValue: value ? 32 * size : 0,
            duration: 250,
            easing: Easing.bounce,
            useNativeDriver: true,
        }).start();
    }, [value, size]);

    const toggleSwitch = () => {
        onChange(!value);
    }

    return (
        <TouchableOpacity style={containerStyle(size, value)} onPress={toggleSwitch} activeOpacity={0.8}>
            <Animated.View style={toggleStyle(size, animatedValue)} />
        </TouchableOpacity>
    );
};

export default Switch;