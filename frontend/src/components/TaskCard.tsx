import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import { Task } from '../types';
import {
    COLORS,
    SPACING,
    FONT_SIZE,
    FONT_WEIGHT,
    BORDER_RADIUS,
    SHADOW,
} from '../utils/theme';

interface TaskCardProps {
    task: Task;
    onToggle: (id: string, completed: boolean) => void;
    onDelete: (id: string) => void;
    isDeleting?: boolean;
}

/**
 * Card component that displays a single task.
 * Supports toggling completion and deletion with a confirmation alert.
 */
const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onDelete, isDeleting }) => {
    const handleDelete = () => {
        Alert.alert(
            'Delete Task',
            `Are you sure you want to delete "${task.title}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => onDelete(task._id),
                },
            ]
        );
    };

    const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });

    return (
        <View
            style={[styles.card, task.completed && styles.cardCompleted]}
            accessibilityRole="none"
        >
            {/* ── Checkbox + Content ── */}
            <TouchableOpacity
                style={styles.row}
                onPress={() => onToggle(task._id, task.completed)}
                activeOpacity={0.7}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: task.completed }}
                accessibilityLabel={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
            >
                {/* Checkbox */}
                <View style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
                    {task.completed && <Text style={styles.checkmark}>✓</Text>}
                </View>

                {/* Text content */}
                <View style={styles.content}>
                    <Text
                        style={[styles.title, task.completed && styles.titleCompleted]}
                        numberOfLines={2}
                    >
                        {task.title}
                    </Text>
                    {task.description ? (
                        <Text
                            style={[styles.description, task.completed && styles.descriptionCompleted]}
                            numberOfLines={2}
                        >
                            {task.description}
                        </Text>
                    ) : null}
                    <Text style={styles.date}>{formattedDate}</Text>
                </View>
            </TouchableOpacity>

            {/* ── Delete button ── */}
            <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDelete}
                disabled={isDeleting}
                accessibilityRole="button"
                accessibilityLabel={`Delete task: ${task.title}`}
            >
                <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.md,
        marginHorizontal: SPACING.md,
        marginVertical: SPACING.xs,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        paddingLeft: SPACING.md,
        paddingRight: SPACING.sm,
        ...SHADOW.sm,
    },
    cardCompleted: {
        backgroundColor: COLORS.completedBg,
    },
    row: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: BORDER_RADIUS.sm,
        borderWidth: 2,
        borderColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 2,
        marginRight: SPACING.md,
        flexShrink: 0,
    },
    checkboxChecked: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    checkmark: {
        color: COLORS.textOnPrimary,
        fontSize: 13,
        fontWeight: FONT_WEIGHT.bold,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.semibold,
        color: COLORS.textPrimary,
        lineHeight: 22,
    },
    titleCompleted: {
        textDecorationLine: 'line-through',
        color: COLORS.completed,
    },
    description: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        marginTop: 3,
        lineHeight: 19,
    },
    descriptionCompleted: {
        color: COLORS.textMuted,
    },
    date: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textMuted,
        marginTop: SPACING.xs,
    },
    deleteButton: {
        padding: SPACING.sm,
        marginLeft: SPACING.xs,
    },
    deleteIcon: {
        fontSize: 18,
    },
});

export default TaskCard;
