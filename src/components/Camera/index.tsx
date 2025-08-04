import fontStyle from "@/src/constants/fontStyle";
import MediaTypes from "@/src/constants/mediaTypes";
import Spacing from "@/src/constants/spaceing";
import { RootState } from "@/src/store";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSelector } from "react-redux";

interface CameraProps {
}

const Camera: React.FC<CameraProps> = props => {
    const isFocused = useIsFocused();
    const navigation = useNavigation();

    const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
    const styles = style(themeColors);

    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [flash, setFlash] = useState<boolean>(false);
    const [isLoading, setisLoading] = useState<boolean>(false);

    const askForCameraScanner = () => {
        (async () => {
            if (!permission?.granted) {
                requestPermission();
            } else {
                setScanned(true);
            }
        })();
    };

    useEffect(() => {
        if (isFocused) {
            askForCameraScanner();
        } else {
            setScanned(false);
        }
    }, [isFocused, permission]);

    const handleClose = () => {
        setScanned(false);
        navigation.goBack();
    };

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: MediaTypes.MEDIA_TYPE_OPTIONS.IMAGES as any,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });
        if (result && result.assets && result.assets[0]?.uri) {
            console.log(result.assets);
        }
    };

    return (
        <View style={{ flex: 1 }}>
            {scanned ? (
                <CameraView
                    style={styles.cameraContainer}
                    enableTorch={flash}
                >
                    <View style={styles.overlayContainer}>
                        <View style={styles.squareOutline} />

                        <View style={styles.buttonContainer}>
                            <TouchableOpacity onPress={pickImage}>
                                <MaterialIcons
                                    name="insert-photo"
                                    size={30}
                                    color={themeColors.primary}
                                />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setFlash(!flash)}>
                                <FontAwesome
                                    name="flash"
                                    size={30}
                                    color={
                                        flash
                                            ? "green"
                                            : themeColors.primary
                                    }
                                />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                            <Text style={styles.closeText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </CameraView>
            ) : null}
        </View>
    );
};

const style = (themeColors: any) => {
    const { width, height } = Dimensions.get('window');
    const squareSize = Math.min(width, height) * 0.65;
    return StyleSheet.create({
        cameraContainer: {
            ...StyleSheet.absoluteFillObject,
        },
        overlayContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        squareOutline: {
            width: squareSize,
            height: squareSize,
            borderWidth: 2,
            borderColor: themeColors.primary || '#00FF00', // default green if no theme color
            borderRadius: 10,
            backgroundColor: 'transparent',
        },
        closeButton: {
            backgroundColor: 'gray',
            padding: Spacing.medium,
            alignItems: "center",
            justifyContent: "center",
            alignSelf: 'center',
            borderRadius: Spacing.mini,
            marginTop: Spacing.major,
        },
        closeText: {
            color: 'white',
            ...fontStyle.Minor_Title
        },
        buttonContainer: {
            width: "40%",
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
            borderWidth: 0.5,
            marginTop: Spacing.major,
            padding: Spacing.small,
            borderRadius: Spacing.mini,
            borderColor: themeColors.primary,
        },
    });
};

export default Camera;
