import * as ImagePicker from "expo-image-picker";
import { Alert, Linking } from "react-native";
import AlertAsync from "react-native-alert-async";
import {
    imageType,
    videoType
} from "../config/config";
import MediaTypes from "../constants/mediaTypes";
import { getAsyncData } from "./asyncStroage";
import { getFileData } from "./utils";

export const takeCameraFiles = async (
    errorToast: (message: string, title?: string) => void,
    prevData = [],
    isImage = false,
    setIsLoading : (val: boolean) => void,
    modalVisible : (val: boolean) => void
) => {
    let selectedFiles = prevData;
    let notSelectedFiles: any[] = [];
    try {
        const desun_max_upload_sizes = await getAsyncData("@desun_max_upload_sizes"); //Change the key name here
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== "granted") {
            Alert.alert(
                "Confirmation",
                "Access denied would you",
                [
                    { text: "No", style: "cancel", onPress: () => { } },
                    { text: "Yes", onPress: () => Linking.openSettings() },
                ],
                { cancelable: false }
            );
            return selectedFiles;
        }
        if (isImage) {
            return await pickCameraFile(
                MediaTypes.MEDIA_TYPE_OPTIONS.IMAGES as any,
                desun_max_upload_sizes.MAX_IMAGE_UPLOAD_SIZE,
                desun_max_upload_sizes.MAX_NUMBER_IMAGE_FILE,
                "Images",
                imageType,
                selectedFiles,
                notSelectedFiles,
                errorToast,
                setIsLoading,
                modalVisible
            );
        } else {
            const choice = await AlertAsync(
                "Select Media",
                "Would you like to take",
                [
                    {
                        text: "Cancel",
                        style: "cancel",
                        onPress: () => Promise.resolve("no"),
                    },
                    {
                        text: "Image",
                        onPress: async () => "image",
                    },
                    {
                        text: "Video",
                        onPress: async () => "video",
                    },
                ]
            );
            if (choice === "image") {
                return await pickCameraFile(
                    MediaTypes.MEDIA_TYPE_OPTIONS.IMAGES as any,
                    desun_max_upload_sizes.MAX_IMAGE_UPLOAD_SIZE,
                    desun_max_upload_sizes.MAX_NUMBER_IMAGE_FILE,
                    "Images",
                    imageType,
                    selectedFiles,
                    notSelectedFiles,
                    errorToast,
                    setIsLoading,
                    modalVisible
                );
            } else if (choice === "video") {
                return await pickCameraFile(
                    MediaTypes.MEDIA_TYPE_OPTIONS.VIDEOS as any,
                    desun_max_upload_sizes.MAX_VIDEO_UPLOAD_SIZE,
                    desun_max_upload_sizes.MAX_NUMBER_VIDEO_FILE,
                    "Videos",
                    videoType,
                    selectedFiles,
                    notSelectedFiles,
                    errorToast,
                    setIsLoading,
                    modalVisible
                );
            }
        }
    } catch (err) {
        errorToast("", "Error picking image");
        modalVisible(false);
        console.log("Error picking image", ":", err);
    } finally {
        setIsLoading(false);
    }
    return selectedFiles;
};

const pickCameraFile = async (
    pickerOption: any[],
    MAX_SIZE: number,
    MAX_NUMBER: number,
    FILE_TYPE: string,
    type: any[],
    selectedFiles: any[],
    notSelectedFiles: any[],
    errorToast: (message: string, title?: string) => void,
    setIsLoading: (val: boolean) => void,
    modalVisible: (val: boolean) => void
) => {
    setIsLoading(true);
    const result = await ImagePicker.launchCameraAsync({
        mediaTypes: pickerOption,
        allowsEditing: true,
    });

    if (!result.canceled) {
        result?.assets.forEach((asset: any) => {
            if (asset?.fileSize ?? asset?.filesize <= MAX_SIZE) {
                if (
                    selectedFiles?.filter((i) => type.includes(i.type))?.length ==
                    MAX_NUMBER
                ) {
                    errorToast(
                        "",
                        `Exceeded the file limit ${MAX_NUMBER} ${FILE_TYPE}`
                    );
                    modalVisible(false);
                } else {
                    selectedFiles.push(getFileData(asset));
                }
            } else {
                notSelectedFiles.push(asset.fileName);
            }
        });
    } else {
        setIsLoading(false);
    }
    if (notSelectedFiles.length > 0) {
        errorToast(
            "",
            `Please choose file less than ${Math.round(
                MAX_SIZE / 1024 / 1024
            )} MB or equal to ${Math.round(MAX_SIZE / 1024 / 1024)} MB`
        );
        modalVisible(false);
    }
    return selectedFiles;
};