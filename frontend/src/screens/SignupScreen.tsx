import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../types';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Signup'>;

const SignupScreen: React.FC = () => {
    const navigation = useNavigation<Nav>();
    const { signup } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState<{
        name?: string; email?: string; password?: string; confirmPassword?: string;
    }>({});
    const [loading, setLoading] = useState(false);

    const validate = (): boolean => {
        const e: typeof errors = {};
        if (!name.trim()) e.name = 'Name is required';
        else if (name.trim().length < 2) e.name = 'Name must be at least 2 characters';
        if (!email.trim()) e.email = 'Email is required';
        else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email';
        if (!password) e.password = 'Password is required';
        else if (password.length < 6) e.password = 'Password must be at least 6 characters';
        if (!confirmPassword) e.confirmPassword = 'Please confirm your password';
        else if (password !== confirmPassword) e.confirmPassword = 'Passwords do not match';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSignup = async () => {
        if (!validate()) return;
        setLoading(true);
        try {
            await signup({ name: name.trim(), email: email.trim().toLowerCase(), password });
            // AuthContext sets isAuthenticated → AppNavigator swaps to Home automatically
        } catch (err: any) {
            Alert.alert('Signup Failed', err?.message ?? 'Could not create account. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const clearErr = (f: keyof typeof errors) => setErrors((p) => ({ ...p, [f]: undefined }));

    return (
        <SafeAreaView style={styles.safe}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.logo}>✅</Text>
                        <Text style={styles.appName}>Task Tracker</Text>
                        <Text style={styles.subtitle}>Create an account to get started.</Text>
                    </View>

                    {/* Form */}
                    <View style={styles.card}>
                        <Text style={styles.formTitle}>Create Account</Text>

                        <Input
                            label="Full Name"
                            placeholder="John Doe"
                            value={name}
                            onChangeText={(t) => { setName(t); clearErr('name'); }}
                            error={errors.name}
                            autoComplete="name"
                            returnKeyType="next"
                        />
                        <Input
                            label="Email"
                            placeholder="you@example.com"
                            value={email}
                            onChangeText={(t) => { setEmail(t); clearErr('email'); }}
                            error={errors.email}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            returnKeyType="next"
                        />
                        <Input
                            label="Password"
                            placeholder="Min. 6 characters"
                            value={password}
                            onChangeText={(t) => { setPassword(t); clearErr('password'); }}
                            error={errors.password}
                            isPassword
                            returnKeyType="next"
                        />
                        <Input
                            label="Confirm Password"
                            placeholder="Repeat your password"
                            value={confirmPassword}
                            onChangeText={(t) => { setConfirmPassword(t); clearErr('confirmPassword'); }}
                            error={errors.confirmPassword}
                            isPassword
                            returnKeyType="done"
                            onSubmitEditing={handleSignup}
                        />

                        <Button
                            title="Create Account"
                            onPress={handleSignup}
                            loading={loading}
                            style={styles.button}
                        />
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.footerLink}>Sign In</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: COLORS.background },
    flex: { flex: 1 },
    scroll: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: SPACING.lg, paddingVertical: SPACING.xl },
    header: { alignItems: 'center', marginBottom: SPACING.xl },
    logo: { fontSize: 56, marginBottom: SPACING.sm },
    appName: { fontSize: FONT_SIZE.xxxl, fontWeight: FONT_WEIGHT.bold, color: COLORS.primary, marginBottom: SPACING.xs },
    subtitle: { fontSize: FONT_SIZE.md, color: COLORS.textSecondary, textAlign: 'center' },
    card: { backgroundColor: COLORS.surface, borderRadius: BORDER_RADIUS.lg, padding: SPACING.lg, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 12 },
    formTitle: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold, color: COLORS.textPrimary, marginBottom: SPACING.lg },
    button: { marginTop: SPACING.sm },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.lg },
    footerText: { fontSize: FONT_SIZE.md, color: COLORS.textSecondary },
    footerLink: { fontSize: FONT_SIZE.md, color: COLORS.primary, fontWeight: FONT_WEIGHT.semibold },
});

export default SignupScreen;
