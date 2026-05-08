import { useState, useEffect, useCallback } from 'react';
import { loginApi, signupApi } from '../api/auth';
import { saveToken, saveUser, clearAuthData, getToken, getUser } from '../utils/storage';
import { User, LoginPayload, SignupPayload } from '../types';

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;
}

/**
 * Custom hook that manages authentication state.
 * Persists session via AsyncStorage and exposes login/signup/logout actions.
 */
export const useAuth = () => {
    const [state, setState] = useState<AuthState>({
        user: null,
        token: null,
        isLoading: true,
        isAuthenticated: false,
    });

    // ─── Restore session on mount ─────────────────────────────────────────────
    useEffect(() => {
        const restoreSession = async () => {
            try {
                const [token, user] = await Promise.all([
                    getToken(),
                    getUser<User>(),
                ]);

                if (token && user) {
                    setState({ user, token, isLoading: false, isAuthenticated: true });
                } else {
                    setState((prev) => ({ ...prev, isLoading: false }));
                }
            } catch {
                setState((prev) => ({ ...prev, isLoading: false }));
            }
        };

        restoreSession();
    }, []);

    // ─── Login ────────────────────────────────────────────────────────────────
    const login = useCallback(async (payload: LoginPayload) => {
        const response = await loginApi(payload);
        await saveToken(response.token);
        await saveUser(response.user);
        setState({
            user: response.user,
            token: response.token,
            isLoading: false,
            isAuthenticated: true,
        });
        return response;
    }, []);

    // ─── Signup ───────────────────────────────────────────────────────────────
    const signup = useCallback(async (payload: SignupPayload) => {
        const response = await signupApi(payload);
        await saveToken(response.token);
        await saveUser(response.user);
        setState({
            user: response.user,
            token: response.token,
            isLoading: false,
            isAuthenticated: true,
        });
        return response;
    }, []);

    // ─── Logout ───────────────────────────────────────────────────────────────
    const logout = useCallback(async () => {
        await clearAuthData();
        setState({ user: null, token: null, isLoading: false, isAuthenticated: false });
    }, []);

    return {
        ...state,
        login,
        signup,
        logout,
    };
};
