import { z } from "zod";

export const loginSchema = z.object({
    username: z
        .string()
        .trim()
        .min(3, "Username must be at least 3 characters.")
        .max(50, "Username must be at most 50 characters."),
    password: z
        .string()
        .min(6, "Password must be at least 6 characters."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z
    .object({
        username: z
            .string()
            .trim()
            .min(3, "Username must be at least 3 characters.")
            .max(50, "Username must be at most 50 characters."),
        password: z
            .string()
            .min(6, "Password must be at least 6 characters."),
        confirmPassword: z.string().min(1, "Please confirm your password."),
        role: z.enum(["STUDENT", "TEACHER", "ADMIN"], {
            message: "Please select a valid role.",
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match.",
        path: ["confirmPassword"],
    });

export type RegisterFormValues = z.infer<typeof registerSchema>;
