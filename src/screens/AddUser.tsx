import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from "react-redux";
import { PrimaryButton } from "../components/Button";
import Header from "../components/Header";
import TextField from "../components/TextInput";
import spacing from "../constants/spaceing";
import { useCreateUser } from "../hooks/queries/useUsers";
import { RootState } from "../store";

interface AddUserProps {

}

const AddUser: React.FC<AddUserProps> = props => {
    const navigation = useNavigation();

    const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
    const styles = style(themeColors);

    const { mutate: createUser, isError, error, data } = useCreateUser();

    const [state, setState] = useState({
        fname: "",
        lname: "",
        email: "",
        password: ""
    })

    const handleOnChangeText = (text: string, input: string) => {
        setState(prevState => ({...prevState, [input]: text}));
    }

    const handleSubmit = () => {
        let userData = {
            fname: state.fname,
            lname: state.lname,
            email: state.email,
            password: state.password
        }
        createUser(userData, {
            onSuccess: () => {
                navigation.goBack();
            },
            onError: (error) => {
                console.error("Error creating user:", error);
            }
        });
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header 
                leftIcon={<Ionicons name="arrow-back" size={24} color={themeColors.onPrimary} />} 
                title="Add User"
                customLeftIconPress={() => navigation.goBack()}
                menubar
            />
            <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
                <View style={{paddingHorizontal: spacing.minor, marginTop: spacing.body}}>
                    <TextField 
                        label="First name" 
                        value={state.fname} 
                        onChangeText={(text) => handleOnChangeText(text, 'fname')}
                    />
                    <TextField 
                        label="Last name" 
                        value={state.lname}
                        onChangeText={(text) => handleOnChangeText(text, 'lname')} 
                    />
                    <TextField 
                        label="Email" 
                        value={state.email}
                        onChangeText={(text) => handleOnChangeText(text, 'email')} 
                    />
                    <TextField 
                        label="Password" 
                        isPassword 
                        value={state.password}
                        onChangeText={(text) => handleOnChangeText(text, 'password')}
                    />
                </View>
                <View style={{paddingHorizontal: spacing.minor}}>
                    <PrimaryButton title="Submit" onPress={handleSubmit} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

const style = (themeColors: any) => StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: themeColors.primary,
    }
})

export default AddUser;