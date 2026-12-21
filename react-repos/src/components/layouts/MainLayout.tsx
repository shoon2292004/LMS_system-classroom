import { Outlet, useNavigate } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { ClassRoomProvider } from "../../context/ClassRoomContext";
import { useAuth } from "../../context/AuthContext";

export function MainLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate("/login", { replace: true });
    };

    return (
        <ClassRoomProvider>
            <div>
                <Navbar
                    userName={user?.username ?? "User"}
                    userRole={user?.role}
                    onLogout={handleLogout}
                />
                <Sidebar />
                <div className="main-wrapper">
                    <main className="content-area">
                        <Outlet />
                    </main>
                </div>
            </div>
        </ClassRoomProvider>
    );
}
