import React from 'react';
import {
    TouchableOpacity,
    Text,
    ActivityIndicator,
    StyleSheet,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS } from '../utils/theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
    variant?: 'primary' | 'outline' | 'danger';
    style?: ViewStyle;
    textStyle?: TextStyle;
}

/**
 * Reusable button component with primary, outline, and danger variants.
 * Shows an ActivityIndicator when loading is true.
 */
const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    loading = false,
    disabled = false,
    variant = 'primary',
    style,
    textStyle,
}) => {
    const isDisabled = disabled || loading;

    return (
        <TouchableOpacity
            style={[
                styles.base,
                variant === 'primary' && styles.primary,
                variant === 'outline' && styles.outline,
                variant === 'danger' && styles.danger,
                isDisabled && styles.disabled,
                style,
            ]}
            onPress={onPress}
            disabled={isDisabled}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={title}
            accessibilityState={{ disabled: isDisabled, busy: loading }}
        >
            {loading ? (
                <ActivityIndicator
                    color={variant === 'outline' ? COLORS.primary : COLORS.textOnPrimary}
                    size="small"
                />
            ) : (
                <Text
                    style={[
                        styles.text,
                        variant === 'outline' && styles.textOutline,
                        variant === 'danger' && styles.textDanger,
                        textStyle,
                    ]}
                >
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    base: {
        height: 52,
        borderRadius: BORDER_RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
    },
    primary: {
        backgroundColor: COLORS.primary,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: COLORS.primary,
    },
    danger: {
        backgroundColor: COLORS.danger,
    },
    disabled: {
        opacity: 0.55,
    },
    text: {
        color: COLORS.textOnPrimary,
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.semibold,
        letterSpacing: 0.3,
    },
    textOutline: {
        color: COLORS.primary,
    },
    textDanger: {
        color: COLORS.textOnPrimary,
    },
});

export default Button;
