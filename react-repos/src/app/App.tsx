import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "../pages/About";
import NotFound from "../pages/NotFound";
import { MainLayout } from "../components/layouts/MainLayout";
import { ClassRoomPage } from "../pages/ClassRoomPage";
import AssignmentForm from "../pages/AssignmentForm";
import ClassRoomDetails from "../pages/ClassRoomDetails";
import CreateClassRoomPage from "../pages/CreateClassRoomPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import { AuthProvider } from "../context/AuthContext";
import { ProtectedRoute } from "../components/auth/ProtectedRoute";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    <Route element={<ProtectedRoute />}>
                        <Route element={<MainLayout />}>
                            <Route path="/" element={<ClassRoomPage />} />
                            <Route path="/classrooms" element={<ClassRoomPage />} />
                            <Route path="/classrooms/create" element={<CreateClassRoomPage />} />
                            <Route path="/classrooms/:id" element={<ClassRoomDetails />} />
                            <Route path="/calendar" element={<About />} />
                        </Route>
                        <Route path="/assignments" element={<AssignmentForm />} />
                    </Route>

                    <Route path="/about" element={<About />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
