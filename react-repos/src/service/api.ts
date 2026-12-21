import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import type { ApiResponse, AuthResponseData } from "../types/Auth";

const BASE_URL = "http://localhost:8080/api";

// Keep JWT access token in memory only (refresh token lives in HttpOnly cookie).
let accessToken: string | null = null;
let onAuthFailure: (() => void) | null = null;
let refreshPromise: Promise<string | null> | null = null;

export function setAccessToken(token: string | null) {
    accessToken = token;
}

export function getAccessToken(): string | null {
    return accessToken;
}

export function setAuthFailureHandler(handler: (() => void) | null) {
    onAuthFailure = handler;
}

export const httpClient = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

httpClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    if (accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

interface RetryConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

httpClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as RetryConfig | undefined;
        const url = originalRequest?.url ?? "";
        const isAuthEndpoint =
            url.includes("/auth/login") ||
            url.includes("/auth/register") ||
            url.includes("/auth/refresh") ||
            url.includes("/auth/logout");

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !isAuthEndpoint
        ) {
            originalRequest._retry = true;

            try {
                if (!refreshPromise) {
                    refreshPromise = axios
                        .post<ApiResponse<AuthResponseData>>(
                            `${BASE_URL}/auth/refresh`,
                            {},
                            { withCredentials: true }
                        )
                        .then((res) => {
                            const newToken = res.data?.data?.token ?? null;
                            setAccessToken(newToken);
                            return newToken;
                        })
                        .finally(() => {
                            refreshPromise = null;
                        });
                }

                const newToken = await refreshPromise;
                if (newToken && originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    return httpClient(originalRequest);
                }
            } catch {
                setAccessToken(null);
                onAuthFailure?.();
                return Promise.reject(error);
            }
        }

        return Promise.reject(error);
    }
);
