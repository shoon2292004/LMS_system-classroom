import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import type { ClassRoom } from "../types/ClassRoom";
import { classroomService } from "../service/ClassroomService";

interface ClassRoomContextValue {
    classRooms: ClassRoom[];
    loading: boolean;
    error: string | null;
    refreshClassRooms: () => Promise<void>;
    addClassRoom: (classRoom: ClassRoom) => void;
}

const ClassRoomContext = createContext<ClassRoomContextValue | undefined>(
    undefined
);

export function ClassRoomProvider({ children }: { children: ReactNode }) {
    const [classRooms, setClassRooms] = useState<ClassRoom[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const refreshClassRooms = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await classroomService.getALL();
            setClassRooms(data);
        } catch (err) {
            console.error("Error fetching classrooms:", err);
            setError("Failed to fetch classrooms. Please try again later.");
        } finally {
            setLoading(false);
        }
    }, []);

    const addClassRoom = useCallback((classRoom: ClassRoom) => {
        setClassRooms((prev) =>
            prev.some((c) => c.id === classRoom.id) ? prev : [...prev, classRoom]
        );
    }, []);

    useEffect(() => {
        let active = true;
        classroomService
            .getALL()
            .then((data) => {
                if (active) {
                    setClassRooms(data);
                    setError(null);
                }
            })
            .catch((err) => {
                if (active) {
                    console.error("Error fetching classrooms:", err);
                    setError("Failed to fetch classrooms. Please try again later.");
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });
        return () => {
            active = false;
        };
    }, []);

    return (
        <ClassRoomContext.Provider
            value={{
                classRooms,
                loading,
                error,
                refreshClassRooms,
                addClassRoom,
            }}
        >
            {children}
        </ClassRoomContext.Provider>
    );
}

export function useClassRooms(): ClassRoomContextValue {
    const context = useContext(ClassRoomContext);
    if (!context) {
        throw new Error(
            "useClassRooms must be used within a ClassRoomProvider"
        );
    }
    return context;
}
