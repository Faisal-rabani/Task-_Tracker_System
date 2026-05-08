import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from './Button';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from '../utils/theme';

interface ErrorStateProps {
    message?: string;
    onRetry?: () => void;
}

/**
 * Displayed when a data fetch fails.
 * Shows the error message and an optional retry button.
 */
const ErrorState: React.FC<ErrorStateProps> = ({
    message = 'Something went wrong. Please try again.',
    onRetry,
}) => {
    return (
        <View style={styles.container} accessibilityRole="alert">
            <Text style={styles.emoji}>⚠️</Text>
            <Text style={styles.title}>Oops!</Text>
            <Text style={styles.message}>{message}</Text>
            {onRetry && (
                <Button
                    title="Try Again"
                    onPress={onRetry}
                    style={styles.button}
                    variant="outline"
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACING.xl,
        paddingBottom: SPACING.xxl,
    },
    emoji: {
        fontSize: 56,
        marginBottom: SPACING.md,
    },
    title: {
        fontSize: FONT_SIZE.xl,
        fontWeight: FONT_WEIGHT.bold,
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
    },
    message: {
        fontSize: FONT_SIZE.md,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: SPACING.lg,
    },
    button: {
        minWidth: 140,
    },
});

export default ErrorState;
