import AsyncStorage from "@react-native-async-storage/async-storage";

export const getAsyncData = async (STORAGE_KEY: string) => {
    try {
      let rawData = await AsyncStorage.getItem(STORAGE_KEY);
      if (rawData === null) return null;
      try {
        return JSON.parse(rawData);
      } catch {
        return rawData; 
      }
    } catch (e) {
      throw new Error("failed data retrieve from device");
    }
  };
  
  export const saveAsyncData = async (STORAGE_KEY: string, value: any) => {
    try {
      const toStore = typeof value === 'string' ? value : JSON.stringify(value);
      await AsyncStorage.setItem(STORAGE_KEY, toStore);
    } catch (e) {
      throw new Error("failed data save to device");
    }
  };
  
  export const clearAsyncData = async (STORAGE_KEY: string) => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      throw new Error("failed to remove data from device");
    }
  };

  export const saveArrayAsyncData = async (STORAGE_KEY: string, value: any) => {
    try {
      // Retrieve existing data
      const existingData = await AsyncStorage.getItem(STORAGE_KEY);
      let itemsArray = existingData ? JSON.parse(existingData) : [];
  
      // Check if item with the same id already exists
      const itemExists = itemsArray.some((item: any) => item?.message_id === value?.message_id);
  
      if (!itemExists) {
        // Add the new item if it doesn't exist
        itemsArray.push(value);
  
        // Save the updated array back to AsyncStorage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(itemsArray));

      } else {
        console.log('Item already exists, not added:', value?.message_id);
      }
    } catch (error) {
      console.error('Error setting item in AsyncStorage:', error);
    }
  };

  export const getArrayAsyncData = async (STORAGE_KEY: string) => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting item from AsyncStorage:', error);
      return [];
    }
  };