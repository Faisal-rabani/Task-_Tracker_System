import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

import { RootStackParamList } from '../types';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import { COLORS } from '../utils/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root navigator.
 * NavigationContainer always renders — the loading spinner is shown
 * as a screen INSIDE the navigator so useNavigation() never crashes.
 */
const AppNavigator: React.FC = () => {
    const { isAuthenticated, isLoading } = useAuth();

    // Show splash/loader while restoring session from AsyncStorage
    if (isLoading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
                {isAuthenticated ? (
                    // Authenticated stack
                    <Stack.Screen name="Home" component={HomeScreen} />
                ) : (
                    // Unauthenticated stack
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Signup" component={SignupScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
});

export default AppNavigator;
