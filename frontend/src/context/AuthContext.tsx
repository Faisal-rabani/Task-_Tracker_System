import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useMemo,
} from 'react';
import { loginApi, signupApi } from '../api/auth';
import {
    saveToken,
    saveUser,
    clearAuthData,
    getToken,
    getUser,
} from '../utils/storage';
import { User, LoginPayload, SignupPayload } from '../types';

// ─── Types ────────────────────────────────────────────────────────────────────

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
    login: (payload: LoginPayload) => Promise<void>;
    signup: (payload: SignupPayload) => Promise<void>;
    logout: () => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────────────────────

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // ── Restore session on app launch ──────────────────────────────────────────
    useEffect(() => {
        (async () => {
            try {
                const [storedToken, storedUser] = await Promise.all([
                    getToken(),
                    getUser<User>(),
                ]);
                if (storedToken && storedUser) {
                    setToken(storedToken);
                    setUser(storedUser);
                }
            } catch (e) {
                console.warn('Session restore failed:', e);
            } finally {
                setIsLoading(false);
            }
        })();
    }, []);

    // ── Login ──────────────────────────────────────────────────────────────────
    const login = useCallback(async (payload: LoginPayload) => {
        const response = await loginApi(payload);
        await saveToken(response.token);
        await saveUser(response.user);
        setToken(response.token);
        setUser(response.user);
    }, []);

    // ── Signup ─────────────────────────────────────────────────────────────────
    const signup = useCallback(async (payload: SignupPayload) => {
        const response = await signupApi(payload);
        await saveToken(response.token);
        await saveUser(response.user);
        setToken(response.token);
        setUser(response.user);
    }, []);

    // ── Logout ─────────────────────────────────────────────────────────────────
    const logout = useCallback(async () => {
        await clearAuthData();
        setToken(null);
        setUser(null);
    }, []);

    // Memoised so consumers only re-render when values actually change
    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            token,
            isLoading,
            isAuthenticated: !!token && !!user,
            login,
            signup,
            logout,
        }),
        [user, token, isLoading, login, signup, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useAuth = (): AuthContextValue => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
    return ctx;
};
