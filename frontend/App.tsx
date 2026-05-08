import React from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: { retry: 1, staleTime: 1000 * 60 * 5 },
        mutations: { retry: 0 },
    },
});

/**
 * Provider order (outermost → innermost):
 * GestureHandlerRootView → QueryClientProvider → AuthProvider → AppNavigator
 *
 * AuthProvider must be inside QueryClientProvider so HomeScreen can call
 * queryClient.clear() on logout via useQueryClient().
 */
export default function App() {
    return (
        <GestureHandlerRootView style={styles.root}>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    <StatusBar style="auto" />
                    <AppNavigator />
                </AuthProvider>
            </QueryClientProvider>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1 },
});
