import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    RefreshControl,
    Alert,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQueryClient } from '@tanstack/react-query';

import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import AddTaskModal from '../components/AddTaskModal';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../context/AuthContext';
import { Task } from '../types';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, BORDER_RADIUS, SHADOW } from '../utils/theme';

const HomeScreen: React.FC = () => {
    const { user, logout } = useAuth();
    const queryClient = useQueryClient();
    const {
        tasks, isLoading, isError, error,
        refetch, isRefetching,
        createTask, isCreating,
        toggleComplete,
        deleteTask, isDeleting,
    } = useTasks();

    const [modalVisible, setModalVisible] = useState(false);

    const completedCount = tasks.filter((t) => t.completed).length;
    const totalCount = tasks.length;

    // ── Sign out ───────────────────────────────────────────────────────────────
    const handleLogout = () => {
        if (Platform.OS === 'web') {
            const confirmLogout = window.confirm('Are you sure you want to sign out?');
            if (confirmLogout) {
                queryClient.clear();
                logout();
            }
            return;
        }

        Alert.alert(
            'Sign Out',
            'Are you sure you want to sign out?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Sign Out',
                    style: 'destructive',
                    onPress: () => {
                        // Clear query cache first, then update auth state
                        queryClient.clear();
                        logout();
                    },
                },
            ]
        );
    };

    const renderTask = ({ item }: { item: Task }) => (
        <TaskCard
            task={item}
            onToggle={toggleComplete}
            onDelete={deleteTask}
            isDeleting={isDeleting}
        />
    );

    if (isLoading) {
        return (
            <SafeAreaView style={styles.safe}>
                <View style={styles.centered}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                    <Text style={styles.loadingText}>Loading your tasks...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safe}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>
                        Hello, {user?.name?.split(' ')[0] ?? 'there'} 👋
                    </Text>
                    <Text style={styles.statsText}>
                        {completedCount}/{totalCount} tasks completed
                    </Text>
                </View>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Sign Out</Text>
                </TouchableOpacity>
            </View>

            {/* Progress bar */}
            {totalCount > 0 && (
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                { width: `${Math.round((completedCount / totalCount) * 100)}%` },
                            ]}
                        />
                    </View>
                </View>
            )}

            {/* Task list / error */}
            {isError ? (
                <ErrorState
                    message={error?.message ?? 'Failed to load tasks'}
                    onRetry={refetch}
                />
            ) : (
                <FlatList
                    data={tasks}
                    keyExtractor={(item) => item._id}
                    renderItem={renderTask}
                    contentContainerStyle={[
                        styles.listContent,
                        tasks.length === 0 && styles.listEmpty,
                    ]}
                    ListEmptyComponent={<EmptyState />}
                    refreshControl={
                        <RefreshControl
                            refreshing={isRefetching}
                            onRefresh={refetch}
                            colors={[COLORS.primary]}
                            tintColor={COLORS.primary}
                        />
                    }
                    showsVerticalScrollIndicator={false}
                />
            )}

            {/* FAB */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => setModalVisible(true)}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel="Add new task"
            >
                <Text style={styles.fabIcon}>+</Text>
            </TouchableOpacity>

            {/* Add Task Modal */}
            <AddTaskModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                onSubmit={(payload) => createTask(payload)}
                isLoading={isCreating}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: COLORS.background },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingText: { fontSize: FONT_SIZE.md, color: COLORS.textSecondary, marginTop: SPACING.sm },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.md,
        paddingBottom: SPACING.sm,
    },
    greeting: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold, color: COLORS.textPrimary },
    statsText: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, marginTop: 2 },
    logoutButton: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: BORDER_RADIUS.full,
        borderWidth: 1.5,
        borderColor: COLORS.border,
    },
    logoutText: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, fontWeight: FONT_WEIGHT.medium },

    progressContainer: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.md },
    progressBar: {
        height: 6,
        backgroundColor: COLORS.border,
        borderRadius: BORDER_RADIUS.full,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: BORDER_RADIUS.full,
    },

    listContent: { paddingBottom: 100, paddingTop: SPACING.xs },
    listEmpty: { flex: 1 },

    fab: {
        position: 'absolute',
        bottom: SPACING.xl,
        right: SPACING.lg,
        width: 60,
        height: 60,
        borderRadius: BORDER_RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOW.md,
    },
    fabIcon: {
        fontSize: 32,
        color: COLORS.textOnPrimary,
        lineHeight: 36,
        fontWeight: FONT_WEIGHT.regular,
    },
});

export default HomeScreen;
