import { httpClient, setAccessToken } from "./api";
import type {
    ApiResponse,
    AuthResponseData,
    LoginPayload,
    RegisterPayload,
} from "../types/Auth";

export const authService = {
    register: async (payload: RegisterPayload): Promise<AuthResponseData> => {
        const response = await httpClient.post<ApiResponse<AuthResponseData>>(
            "/auth/register",
            payload
        );
        const data = response.data.data;
        setAccessToken(data.token);
        return data;
    },

    login: async (payload: LoginPayload): Promise<AuthResponseData> => {
        const response = await httpClient.post<ApiResponse<AuthResponseData>>(
            "/auth/login",
            payload
        );
        const data = response.data.data;
        setAccessToken(data.token);
        return data;
    },

    refresh: async (): Promise<AuthResponseData> => {
        const response = await httpClient.post<ApiResponse<AuthResponseData>>(
            "/auth/refresh",
            {}
        );
        const data = response.data.data;
        setAccessToken(data.token);
        return data;
    },

    logout: async (): Promise<void> => {
        try {
            await httpClient.post("/auth/logout", {});
        } finally {
            setAccessToken(null);
        }
    },
};
