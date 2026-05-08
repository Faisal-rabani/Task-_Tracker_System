import axiosInstance from './axiosInstance';
import { AuthResponse, LoginPayload, SignupPayload } from '../types';

/**
 * POST /auth/login
 * Authenticate an existing user and return a JWT.
 */
export const loginApi = async (payload: LoginPayload): Promise<AuthResponse> => {
    const { data } = await axiosInstance.post<AuthResponse>('/auth/login', payload);
    return data;
};

/**
 * POST /auth/signup
 * Register a new user and return a JWT.
 */
export const signupApi = async (payload: SignupPayload): Promise<AuthResponse> => {
    const { data } = await axiosInstance.post<AuthResponse>('/auth/signup', payload);
    return data;
};
