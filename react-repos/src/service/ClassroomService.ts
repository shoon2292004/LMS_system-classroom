import type { ClassRoom } from '../types/ClassRoom';
import type { CreateClassRoomFormValues } from '../schemas/classroomSchema';
import { httpClient } from './api';

function normalizeClassroomId(id: string): string {
    const trimmed = id?.trim();
    if (!trimmed || trimmed === 'undefined' || trimmed === 'null') {
        throw new Error('Invalid classroom ID.');
    }
    return encodeURIComponent(trimmed);
}

export const classroomService = {
    getALL: async (): Promise<ClassRoom[]> => {
        const response = await httpClient.get<ClassRoom[]>('/classrooms/');
        console.log('Response:', response);
        console.log('Response data:', response.data);
        return response.data;
    },

    getById: async (id: string): Promise<ClassRoom> => {
        const safeId = normalizeClassroomId(id);
        const response = await httpClient.get<ClassRoom>(`/classrooms/${safeId}`);
        return response.data;
    },

    create: async (classroom: CreateClassRoomFormValues): Promise<ClassRoom> => {
        const response = await httpClient.post<ClassRoom>('/classrooms/', classroom);
        return response.data;
    },

    update: async (id: string, classroom: ClassRoom): Promise<ClassRoom> => {
        const safeId = normalizeClassroomId(id);
        const response = await httpClient.put<ClassRoom>(`/classrooms/${safeId}`, classroom);
        return response.data;
    },

    delete: async (id: string): Promise<void> => {
        const safeId = normalizeClassroomId(id);
        await httpClient.delete(`/classrooms/${safeId}`);
    }
};
