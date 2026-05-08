import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchTasksApi, createTaskApi, updateTaskApi, deleteTaskApi } from '../api/tasks';
import { CreateTaskPayload, UpdateTaskPayload } from '../types';

const TASKS_KEY = ['tasks'] as const;

/**
 * Hook that wraps all task-related TanStack Query operations.
 * Provides fetch, create, toggle-complete, and delete with automatic cache invalidation.
 */
export const useTasks = () => {
    const queryClient = useQueryClient();

    // ─── Fetch all tasks ───────────────────────────────────────────────────────
    const tasksQuery = useQuery({
        queryKey: TASKS_KEY,
        queryFn: fetchTasksApi,
        staleTime: 1000 * 30, // 30 seconds
    });

    // ─── Create task ───────────────────────────────────────────────────────────
    const createMutation = useMutation({
        mutationFn: (payload: CreateTaskPayload) => createTaskApi(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TASKS_KEY });
        },
    });

    // ─── Update task ───────────────────────────────────────────────────────────
    const updateMutation = useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: UpdateTaskPayload }) =>
            updateTaskApi(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TASKS_KEY });
        },
    });

    // ─── Delete task ───────────────────────────────────────────────────────────
    const deleteMutation = useMutation({
        mutationFn: (id: string) => deleteTaskApi(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TASKS_KEY });
        },
    });

    // ─── Toggle completed ──────────────────────────────────────────────────────
    const toggleComplete = (id: string, currentStatus: boolean) => {
        updateMutation.mutate({ id, payload: { completed: !currentStatus } });
    };

    return {
        // Query state
        tasks: tasksQuery.data ?? [],
        isLoading: tasksQuery.isLoading,
        isError: tasksQuery.isError,
        error: tasksQuery.error,
        refetch: tasksQuery.refetch,
        isRefetching: tasksQuery.isRefetching,

        // Mutations
        createTask: createMutation.mutate,
        isCreating: createMutation.isPending,
        createError: createMutation.error,

        updateTask: updateMutation.mutate,
        isUpdating: updateMutation.isPending,

        deleteTask: deleteMutation.mutate,
        isDeleting: deleteMutation.isPending,

        toggleComplete,
    };
};
