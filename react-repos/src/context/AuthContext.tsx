import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { authService } from "../service/AuthService";
import { setAccessToken, setAuthFailureHandler } from "../service/api";
import type { AuthUser, LoginPayload, RegisterPayload } from "../types/Auth";

interface AuthContextValue {
    user: AuthUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (payload: LoginPayload) => Promise<void>;
    register: (payload: RegisterPayload) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Clear user state if Axios refresh fails on a 401
    useEffect(() => {
        setAuthFailureHandler(() => {
            setUser(null);
        });
        return () => setAuthFailureHandler(null);
    }, []);

    // Restore session on app startup using the HttpOnly refreshToken cookie
    useEffect(() => {
        let active = true;
        authService
            .refresh()
            .then((data) => {
                if (active) {
                    setUser({ username: data.username, role: data.role });
                }
            })
            .catch(() => {
                if (active) {
                    setAccessToken(null);
                    setUser(null);
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });
        return () => {
            active = false;
        };
    }, []);

    const login = useCallback(async (payload: LoginPayload) => {
        const data = await authService.login(payload);
        setUser({ username: data.username, role: data.role });
    }, []);

    const register = useCallback(async (payload: RegisterPayload) => {
        const data = await authService.register(payload);
        setUser({ username: data.username, role: data.role });
    }, []);

    const logout = useCallback(async () => {
        await authService.logout();
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: user !== null,
                isLoading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
