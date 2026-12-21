import { Link } from "react-router-dom";
import type { AuthRole } from "../../types/Auth";

interface NavbarProps {
    userName: string;
    userRole?: AuthRole;
    onLogout: () => void;
}

function getInitials(name: string): string {
    const trimmed = name.trim();
    if (!trimmed) return "US";
    return trimmed.slice(0, 2).toUpperCase();
}

export function Navbar({ userName, userRole, onLogout }: NavbarProps) {
    const initials = getInitials(userName);

    return (<>
        <header className="top-header d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-3">
                <button className="menu-btn" id="sidebarToggleBtn" title="Toggle Menu">
                    <i className="bi bi-list fs-4"></i>
                </button>
                <div className="d-flex align-items-center gap-2">
                    <span className="ace-badge">ACE</span>
                    <span className="brand-title">MyLMS <span>Classroom</span></span>
                </div>
            </div>
            <div className="d-flex align-items-center gap-2">
                <div className="dropdown">
                    <button className="header-icon-btn" data-bs-toggle="dropdown" aria-expanded="false" title="Create or join a class">
                        <i className="bi bi-plus-lg"></i>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2">
                        <li><button className="dropdown-item py-2" data-bs-toggle="modal" data-bs-target="#joinClassModal"><i className="bi bi-box-arrow-in-right me-2 text-primary"></i>Join class</button></li>
                        <li><Link className="dropdown-item py-2" to="/classrooms/create"><i className="bi bi-plus-square me-2 text-success"></i>Create class</Link></li>
                    </ul>
                </div>

                <div className="dropdown">
                    <button className="header-icon-btn bell-btn position-relative" data-bs-toggle="dropdown" aria-expanded="false" title="Notifications">
                        <i className="bi bi-bell"></i>
                        <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
                    </button>
                    <div className="dropdown-menu dropdown-menu-end shadow-sm border-0 p-3 mt-2" style={{ width: '280px' }}>
                        <h6 className="fw-bold mb-2">Notifications</h6>
                        <div className="small text-muted border-top pt-2">
                            <p className="mb-1 text-dark"><strong>shoonlaenadimoon</strong> posted a new material in <strong>Myanmar</strong>.</p>
                            <span className="text-muted" style={{ fontSize: '0.75rem' }}>2 hours ago</span>
                        </div>
                    </div>
                </div>

                <div className="dropdown">
                    <button className="profile-avatar ms-1" data-bs-toggle="dropdown" aria-expanded="false">{initials}</button>
                    <div className="dropdown-menu dropdown-menu-end shadow-sm border-0 p-3 mt-2 text-center" style={{ width: '240px' }}>
                        <div className="profile-avatar mx-auto mb-2" style={{ width: '48px', height: '48px', fontSize: '1.1rem' }}>{initials}</div>
                        <div className="fw-bold">{userName}</div>
                        {userRole && (
                            <div className="mb-3">
                                <span className="badge bg-primary-subtle text-primary rounded-pill">
                                    {userRole}
                                </span>
                            </div>
                        )}
                        <button className="btn btn-outline-secondary btn-sm w-100 rounded-pill" onClick={onLogout}>Sign out</button>
                    </div>
                </div>
            </div>
        </header>
    </>);
}
