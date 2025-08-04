import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import { Fonts } from '../constants/fontFamily';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { useUsers } from '../hooks/queries/useUsers';
import { RootState } from '../store';

type RootStackParamList = {
  HomeScreen: undefined;
  AddUser: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);

  const [searchValue, setSearchValue] = useState<string>("");
  
  const { data: users, isLoading, isError, error, refetch } = useUsers();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
          <ActivityIndicator size="large" color={themeColors.onPrimary} />
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}> 
          <Text style={[styles.text, { color: themeColors.onPrimary }]}>Error loading users</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Users" 
        menuIcon 
        menubar
        rightIcon={<MaterialCommunityIcons name='plus' color={themeColors.onPrimary} size={24} />}
        customRightIconPress={() => navigation.navigate("AddUser")}
      />
      <FlatList
        data={users?.data}
        contentContainerStyle={{ marginTop: spacing.body, marginHorizontal: spacing.minor }}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item._id.toString()}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text style={[styles.userName, { color: themeColors.onPrimary }]}>Name: {item.fname} {item.lname}</Text>
            <Text style={[styles.userEmail, { color: themeColors.onPrimary }]}>Email: {item.email}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={[styles.text, { color: themeColors.onPrimary }]}>No users found</Text>
        }
      />
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  text: {
    fontSize: fontStyle.Minor,
    textAlign: 'center',
    fontFamily: Fonts.SpaceMonoRegular,
  },
  userCard: {
    backgroundColor: 'rgba(224, 183, 183, 0.5)',
    borderRadius: spacing.small,
    padding: spacing.minor,
    marginBottom: spacing.body,
  },
  userName: {
    ...fontStyle.Minor_Title,
    marginBottom: spacing.mini,
    fontFamily: Fonts.SpaceMonoRegular,
  },
  userEmail: {
    fontSize: fontStyle.Strong,
    opacity: 0.8,
    fontFamily: Fonts.SpaceMonoRegular,
  },
}); 