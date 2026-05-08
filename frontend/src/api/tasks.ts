import axiosInstance from './axiosInstance';
import {
    Task,
    TasksResponse,
    CreateTaskPayload,
    UpdateTaskPayload,
} from '../types';

/**
 * GET /tasks
 * Fetch all tasks for the authenticated user.
 */
export const fetchTasksApi = async (): Promise<Task[]> => {
    const { data } = await axiosInstance.get<TasksResponse>('/tasks');
    return data.tasks;
};

/**
 * POST /tasks
 * Create a new task.
 */
export const createTaskApi = async (payload: CreateTaskPayload): Promise<Task> => {
    const { data } = await axiosInstance.post<{ success: boolean; task: Task }>(
        '/tasks',
        payload
    );
    return data.task;
};

/**
 * PATCH /tasks/:id
 * Update an existing task (title, description, or completed).
 */
export const updateTaskApi = async (
    id: string,
    payload: UpdateTaskPayload
): Promise<Task> => {
    const { data } = await axiosInstance.patch<{ success: boolean; task: Task }>(
        `/tasks/${id}`,
        payload
    );
    return data.task;
};

/**
 * DELETE /tasks/:id
 * Delete a task by ID.
 */
export const deleteTaskApi = async (id: string): Promise<void> => {
    await axiosInstance.delete(`/tasks/${id}`);
};
