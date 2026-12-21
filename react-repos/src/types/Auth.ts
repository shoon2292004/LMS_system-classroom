export type AuthRole = "STUDENT" | "TEACHER" | "ADMIN";

export interface AuthUser {
    username: string;
    role: AuthRole;
}

export interface AuthResponseData {
    token: string;
    username: string;
    role: AuthRole;
}

export interface ApiResponse<T> {
    success: boolean;
    statusCode: number;
    date: string;
    message: string;
    data: T;
    error: Record<string, string> | null;
}

export interface LoginPayload {
    username: string;
    password: string;
}

export interface RegisterPayload {
    username: string;
    password: string;
    role: AuthRole;
}
