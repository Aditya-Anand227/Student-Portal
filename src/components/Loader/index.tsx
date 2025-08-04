import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import Modal from 'react-native-modal';


interface LoaderProps {
    visible: boolean;
    size?: "small" | "large";
}

const loaderColor = [
    "red",
    "tomato",
    "orange",
    "yellow",
    "teal",
    "green",
    "cyan",
    "royalblue",
    "blue",
    "purple",
    "pink",
    "violet",
    "indigo",
]

const Loader: React.FC<LoaderProps> = ({ visible = false, size = "large" }) => {
    const [value, setValue] = useState<number>(0);
    const [isModalVisible, setIsModalVisible] = useState<boolean>(visible);

    const updateValue = useCallback(() => {
        setValue((prev) => (prev == loaderColor.length - 1 ? 0 : prev + 1));
    }, []);

    useEffect(() => {
        const interval = setInterval(updateValue, 1000);

        return () => clearInterval(interval);
    }, [updateValue]);

    useEffect(() => {
        const timeOutID = setTimeout(() => {
            setIsModalVisible(visible);
        }, 2000);

        return () => clearTimeout(timeOutID);
    }, [visible]);

    return <Modal
        animationIn="pulse"
        animationOut="pulse"
        coverScreen={true}
        backdropColor='#454545'
        isVisible={isModalVisible}
    >
        <ActivityIndicator size={size} color={loaderColor[value]} />
    </Modal>
}

export default Loader;