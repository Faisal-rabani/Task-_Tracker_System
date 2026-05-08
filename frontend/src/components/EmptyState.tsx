import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from '../utils/theme';

interface EmptyStateProps {
    title?: string;
    message?: string;
}

/**
 * Displayed when the task list is empty.
 */
const EmptyState: React.FC<EmptyStateProps> = ({
    title = 'No tasks yet',
    message = 'Tap the + button below to create your first task.',
}) => {
    return (
        <View style={styles.container} accessibilityRole="text">
            <Text style={styles.emoji}>📋</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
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
        textAlign: 'center',
    },
    message: {
        fontSize: FONT_SIZE.md,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
    },
});

export default EmptyState;
