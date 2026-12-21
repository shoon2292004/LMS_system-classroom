import { Link } from "react-router-dom";
import { ClassRoomCard } from "../components/courses/ClassRoomCard";
import { useClassRooms } from "../context/ClassRoomContext";

export function ClassRoomPage() {
    const { classRooms, loading, error } = useClassRooms();

    return (<>
        <div>
            <div className="d-flex align-items-center justify-content-between mb-4">
                <h4 className="fw-bold mb-0">Classrooms</h4>
                <Link to="/classrooms/create" className="btn btn-primary btn-sm rounded-pill px-3">
                    <i className="bi bi-plus-lg me-1"></i>
                    Create Class
                </Link>
            </div>

            {loading && <p className="text-muted">Loading classrooms...</p>}
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="row g-4">
                {classRooms.map((course) => (
                    <ClassRoomCard
                        key={course.id}
                        classRoom={course}
                        bannerColor={course.isRole === "teacher" ? "banner-blue" : "banner-green"}
                    />
                ))}
            </div>
        </div>
    </>);
}
