import { createAsyncStorage } from "@react-native-async-storage/async-storage";


// create a storage instance
const storage = createAsyncStorage("appDB");

export class StorageAdapter {

    static async getItem(key: string): Promise<string | null> {
        try {
            return await storage.getItem(key);

        } catch (error) {
            return null;
        }
    }

    static async setItem(key: string, value: string): Promise<void> {
        try {
            await storage.setItem(key, value);
        } catch (error) {
            throw new Error(`Error setting item ${key} - ${value}`)
        }
    }

    static async removeItem(key: string): Promise<void> {
        try {
            await storage.removeItem(key);
        } catch (error) {
            throw new Error(`Error setting item ${key}`)
        }
    }



}