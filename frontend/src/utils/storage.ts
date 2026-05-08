import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@task_tracker_token';
const USER_KEY = '@task_tracker_user';

/**
 * Persist the JWT token to AsyncStorage.
 */
export const saveToken = async (token: string): Promise<void> => {
    await AsyncStorage.setItem(TOKEN_KEY, token);
};

/**
 * Retrieve the stored JWT token.
 */
export const getToken = async (): Promise<string | null> => {
    return AsyncStorage.getItem(TOKEN_KEY);
};

/**
 * Remove the stored JWT token (logout).
 */
export const removeToken = async (): Promise<void> => {
    await AsyncStorage.removeItem(TOKEN_KEY);
};

/**
 * Persist the user object as a JSON string.
 */
export const saveUser = async (user: object): Promise<void> => {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

/**
 * Retrieve and parse the stored user object.
 */
export const getUser = async <T>(): Promise<T | null> => {
    const raw = await AsyncStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
};

/**
 * Remove the stored user (logout).
 */
export const removeUser = async (): Promise<void> => {
    await AsyncStorage.removeItem(USER_KEY);
};

/**
 * Clear all auth data at once.
 */
export const clearAuthData = async (): Promise<void> => {
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
};
