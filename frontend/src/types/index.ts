// ─── Auth Types ───────────────────────────────────────────────────────────────

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    token: string;
    user: User;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface SignupPayload {
    name: string;
    email: string;
    password: string;
}

// ─── Task Types ───────────────────────────────────────────────────────────────

export interface Task {
    _id: string;
    title: string;
    description: string;
    completed: boolean;
    userId: string;
    createdAt: string;
    updatedAt: string;
}

export interface TasksResponse {
    success: boolean;
    count: number;
    tasks: Task[];
}

export interface CreateTaskPayload {
    title: string;
    description?: string;
}

export interface UpdateTaskPayload {
    title?: string;
    description?: string;
    completed?: boolean;
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

export type RootStackParamList = {
    Login: undefined;
    Signup: undefined;
    Home: undefined;
};

// ─── API Error ────────────────────────────────────────────────────────────────

export interface ApiError {
    success: false;
    message: string;
}
