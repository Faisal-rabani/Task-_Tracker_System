import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    TouchableOpacity,
    StyleSheet,
    TextInputProps,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../utils/theme';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    isPassword?: boolean;
}

/**
 * Reusable text input with optional label, error message, and password toggle.
 */
const Input: React.FC<InputProps> = ({
    label,
    error,
    isPassword = false,
    style,
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={[styles.inputWrapper, error ? styles.inputError : null]}>
                <TextInput
                    style={[styles.input, style]}
                    placeholderTextColor={COLORS.textMuted}
                    secureTextEntry={isPassword && !showPassword}
                    autoCapitalize={isPassword ? 'none' : props.autoCapitalize}
                    {...props}
                />
                {isPassword && (
                    <TouchableOpacity
                        onPress={() => setShowPassword((v) => !v)}
                        style={styles.eyeButton}
                        accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                    >
                        <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁️'}</Text>
                    </TouchableOpacity>
                )}
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.md,
    },
    label: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
        fontWeight: '500',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        borderRadius: BORDER_RADIUS.md,
        paddingHorizontal: SPACING.md,
    },
    inputError: {
        borderColor: COLORS.danger,
    },
    input: {
        flex: 1,
        height: 52,
        fontSize: FONT_SIZE.md,
        color: COLORS.textPrimary,
    },
    eyeButton: {
        padding: SPACING.xs,
    },
    eyeText: {
        fontSize: 18,
    },
    errorText: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.danger,
        marginTop: SPACING.xs,
    },
});

export default Input;
