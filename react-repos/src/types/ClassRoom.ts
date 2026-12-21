export interface ClassRoom {
    id: string;
    className: string;
    classCode: string;
    instructor: string;
    section: string;
    subject: string;
    createdAt: Date;
    updatedAt: Date;
    isRole:"teacher" | "student";
}