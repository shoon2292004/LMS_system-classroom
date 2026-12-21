import { z } from "zod";

export const createClassRoomSchema = z.object({
    className: z
        .string()
        .trim()
        .min(2, "Class name must be at least 2 characters.")
        .max(100, "Class name must be at most 100 characters."),
    classCode: z
        .string()
        .trim()
        .min(3, "Class code must be at least 3 characters.")
        .max(20, "Class code must be at most 20 characters.")
        .regex(
            /^[A-Za-z0-9_-]+$/,
            "Class code may only contain letters, numbers, hyphens, and underscores."
        ),
    instructor: z
        .string()
        .trim()
        .min(2, "Instructor name must be at least 2 characters.")
        .max(100, "Instructor name must be at most 100 characters."),
    section: z
        .string()
        .trim()
        .min(1, "Section is required.")
        .max(50, "Section must be at most 50 characters."),
    subject: z
        .string()
        .trim()
        .min(2, "Subject must be at least 2 characters.")
        .max(100, "Subject must be at most 100 characters."),
    isRole: z.enum(["teacher", "student"], {
        message: "Please select a valid role.",
    }),
});

export type CreateClassRoomFormValues = z.infer<typeof createClassRoomSchema>;
