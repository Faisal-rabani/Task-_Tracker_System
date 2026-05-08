import axios from 'axios';
import { getToken } from '../utils/storage';

import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * Base URL for the backend API.
 * Dynamically resolves the LAN IP when running in development via Expo Go.
 */
let BASE_URL = 'http://localhost:5000';

if (__DEV__) {
    const hostUri = Constants?.expoConfig?.hostUri;
    if (hostUri) {
        const ip = hostUri.split(':')[0];
        BASE_URL = `http://${ip}:5000`;
    } else if (Platform.OS === 'android') {
        BASE_URL = 'http://10.0.2.2:5000';
    }
}

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
// Attach the JWT token to every outgoing request automatically.
axiosInstance.interceptors.request.use(
    async (config) => {
        const token = await getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
// Normalise error messages from the backend.
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error.response?.data?.message ||
            error.message ||
            'An unexpected error occurred';
        return Promise.reject(new Error(message));
    }
);

export default axiosInstance;
