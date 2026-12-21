import { Card } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { CreateClassRoomForm } from "../components/courses/CreateClassRoomForm";
import { useClassRooms } from "../context/ClassRoomContext";

export function CreateClassRoomPage() {
    const navigate = useNavigate();
    const { addClassRoom } = useClassRooms();

    return (
        <div className="container-fluid px-0" style={{ maxWidth: "760px" }}>
            <div className="d-flex align-items-center justify-content-between mb-4">
                <div>
                    <h4 className="fw-bold mb-1">Create Classroom</h4>
                    <p className="text-muted small mb-0">
                        Fill in the details below to set up a new classroom.
                    </p>
                </div>
                <Link
                    to="/classrooms"
                    className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                >
                    <i className="bi bi-arrow-left me-1"></i>
                    Back to Classrooms
                </Link>
            </div>

            <Card className="border-0 shadow-sm rounded-4">
                <Card.Body className="p-4">
                    <CreateClassRoomForm
                        onSuccess={(created) => {
                            addClassRoom(created);
                            navigate("/classrooms");
                        }}
                        onCancel={() => navigate("/classrooms")}
                    />
                </Card.Body>
            </Card>
        </div>
    );
}

export default CreateClassRoomPage;
