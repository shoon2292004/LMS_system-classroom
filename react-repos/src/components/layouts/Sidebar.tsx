import { useState } from "react";
import { NavLink } from "react-router-dom";
import NotificationToast from "../NotificationToast";
import { useClassRooms } from "../../context/ClassRoomContext";

function getInitials(name: string): string {
    const trimmed = name.trim();
    if (!trimmed) return "CL";
    return trimmed.slice(0, 2).toUpperCase();
}

export function Sidebar() {
    const { classRooms } = useClassRooms();
    const [toast, setToast] = useState({
        show: false,
        title: "",
        message: ""
    });

    const notify = (title: string, message: string) => {
        setToast({ show: true, title, message });
    };

    const teachingClasses = classRooms.filter((c) => c.isRole === "teacher");
    const enrolledClasses = classRooms.filter((c) => c.isRole === "student");

    return (<>
        <aside className="sidebar" id="sidebar">
            <NavLink
                id="navHomeBtn"
                to="/classrooms"
                end
                className={({ isActive }) => `nav-pill-custom${isActive ? " active" : ""}`}
            >
                <i className="bi bi-house-door-fill"></i>
                <span>Home (Classes)</span>
            </NavLink>
            <NavLink
                to="/calendar"
                className={({ isActive }) => `nav-pill-custom${isActive ? " active" : ""}`}
            >
                <i className="bi bi-calendar-event"></i>
                <span>Calendar</span>
            </NavLink>

            <div className="sidebar-divider"></div>
            {/*  TEACHING Section */}
            <div>
                <button className="section-header-btn" data-bs-toggle="collapse" data-bs-target="#teachingCollapse" aria-expanded="true">
                    <span>TEACHING <span className="count-badge" id="teachingCount">{teachingClasses.length}</span></span>
                    <i className="bi bi-chevron-up chevron-icon"></i>
                </button>
                <div className="collapse show mt-1" id="teachingCollapse">
                    <a className="nav-pill-custom" onClick={() => notify("To review", "Show To review is not implemented yet!")}>
                        <i className="bi bi-file-earmark-text"></i>
                        <span>To review</span>
                    </a>
                    <div id="sidebarTeachingList">
                        {teachingClasses.map((course) => (
                            <NavLink
                                key={course.id}
                                to={`/classrooms/${course.id}`}
                                className={({ isActive }) => `nav-pill-custom${isActive ? " active" : ""}`}
                            >
                                <span className="class-dot" style={{ backgroundColor: '#1d4ed8' }}>
                                    {getInitials(course.className)}
                                </span>
                                <span className="text-truncate">{course.className}</span>
                            </NavLink>
                        ))}
                    </div>
                </div>
            </div>

            <div className="sidebar-divider"></div>
            {/*  ENROLLED Section */}
            <div>
                <button className="section-header-btn" data-bs-toggle="collapse" data-bs-target="#enrolledCollapse" aria-expanded="true">
                    <span>ENROLLED <span className="count-badge" id="enrolledCount">{enrolledClasses.length}</span></span>
                    <i className="bi bi-chevron-up chevron-icon"></i>
                </button>
                <div className="collapse show mt-1" id="enrolledCollapse">
                    <a className="nav-pill-custom" onClick={() => notify("To-do", "Show To-do is not implemented yet!")}>
                        <i className="bi bi-check2-square"></i>
                        <span>To-do</span>
                    </a>
                    <div id="sidebarEnrolledList">
                        {enrolledClasses.map((course) => (
                            <NavLink
                                key={course.id}
                                to={`/classrooms/${course.id}`}
                                className={({ isActive }) => `nav-pill-custom${isActive ? " active" : ""}`}
                            >
                                <span className="class-dot" style={{ backgroundColor: '#065f46' }}>
                                    {getInitials(course.className)}
                                </span>
                                <span className="text-truncate">{course.className}</span>
                            </NavLink>
                        ))}
                    </div>
                </div>
            </div>

            <div className="sidebar-divider"></div>

            {/* Archived Classes Link with Counter  */}
            <a id="navArchivedBtn" className="nav-pill-custom justify-content-between" onClick={() => notify("Archived Classes", "Show Archived Classes is not implemented yet!")}>
                <div className="d-flex align-items-center gap-3">
                    <i className="bi bi-archive"></i>
                    <span>Archived classes</span>
                </div>
                <span className="count-badge" id="archivedCount">0</span>
            </a>

            <div className="mt-auto pt-3 border-top">
                <a className="nav-pill-custom mb-0" onClick={() => notify("Settings", "Show Settings is not implemented yet!")}>
                    <i className="bi bi-gear"></i>
                    <span>Settings & Preferences</span>
                </a>
            </div>
            <NotificationToast
                show={toast.show}
                title={toast.title}
                message={toast.message}
                onClose={() =>
                    setToast(prev => ({ ...prev, show: false }))
                }
            />
        </aside>
    </>)
}
