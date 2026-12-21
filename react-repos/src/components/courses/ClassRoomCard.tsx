import { Link } from "react-router-dom";
import type { ClassRoom } from "../../types/ClassRoom";
import { Card } from "react-bootstrap";

interface ClassRoomCardProps{
    classRoom:ClassRoom;
    bannerColor?:string;
}

export function ClassRoomCard({classRoom, bannerColor}:ClassRoomCardProps){
    return (<>
        
       
        <div className="col-12 col-md-6 col-lg-4 class-item">
            <Link to={`/classrooms/${classRoom.id}`} className="text-decoration-none text-dark"> 
            
            <Card className="class-card">  
            <Card.Body>
               <div className={`card-banner ${bannerColor || "banner-green"}`}>
                            <div className="d-flex justify-content-between align-items-start">
                                <div>
                                    <h5 className="fw-bold mb-0">{classRoom.className}</h5>
                                    <small className="opacity-75">{classRoom.section}</small>
                                </div>
                                <span className="role-pill">{classRoom.isRole === "teacher" ? "Owner" : "Enrolled"}</span>
                            </div>
                            <div className="small opacity-90 mt-3">1 Students Enrolled</div>
                </div>
            </Card.Body>
            <Card.Footer>
               <div className="card-footer-custom" >
                            <span className="code-text">{classRoom.subject}</span>
                            <div className="d-flex align-items-center gap-1">
                                <button className="card-action-icon" title="Assignments"><i className="bi bi-clipboard"></i></button>
                                <button className="card-action-icon" title="Grades"><i className="bi bi-trophy"></i></button>
                                <div className="dropdown">
                                    <button className="card-action-icon" data-bs-toggle="dropdown"><i className="bi bi-three-dots-vertical"></i></button>
                                    <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0">
                                        <li><button className="dropdown-item small" ><i className="bi bi-link-45deg me-2"></i>Copy invite code</button></li>
                                        <li><button className="dropdown-item small archive-toggle-btn text-danger" ><i className="bi bi-archive me-2"></i>Archive</button></li>
                                    </ul>
                                </div>
                            </div>
                </div>
            </Card.Footer>
        </Card>
        </Link>
        </div>
      
    </>)
}
