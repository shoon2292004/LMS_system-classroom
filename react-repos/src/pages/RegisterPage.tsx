import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Button, Card, Form, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { registerSchema, type RegisterFormValues } from "../schemas/authSchema";
import { useAuth } from "../context/AuthContext";
import type { ApiResponse } from "../types/Auth";

export function RegisterPage() {
    const { register: registerAccount } = useAuth();
    const navigate = useNavigate();
    const [submitError, setSubmitError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            username: "",
            password: "",
            confirmPassword: "",
            role: "STUDENT",
        },
        mode: "onTouched",
    });

    const onSubmit = async (values: RegisterFormValues) => {
        setSubmitError(null);
        try {
            await registerAccount({
                username: values.username,
                password: values.password,
                role: values.role,
            });
            navigate("/classrooms", { replace: true });
        } catch (err) {
            if (isAxiosError<ApiResponse<unknown>>(err)) {
                setSubmitError(
                    err.response?.data?.message || "Failed to register account."
                );
            } else {
                setSubmitError("Unable to create account. Please try again.");
            }
        }
    };

    return (
        <div
            className="min-vh-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: "var(--bg-main)" }}
        >
            <Card className="border-0 shadow-sm rounded-4 w-100" style={{ maxWidth: "440px" }}>
                <Card.Body className="p-4 p-sm-5">
                    <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
                        <span className="ace-badge">ACE</span>
                        <span className="brand-title">
                            MyLMS <span>Classroom</span>
                        </span>
                    </div>

                    <h4 className="fw-bold text-center mb-1">Create account</h4>
                    <p className="text-muted text-center small mb-4">
                        Register to join or manage classrooms
                    </p>

                    {submitError && (
                        <Alert
                            variant="danger"
                            dismissible
                            onClose={() => setSubmitError(null)}
                        >
                            {submitError}
                        </Alert>
                    )}

                    <Form noValidate onSubmit={handleSubmit(onSubmit)}>
                        <Form.Group controlId="registerUsername" className="mb-3">
                            <Form.Label className="fw-medium">Username</Form.Label>
                            <Form.Control
                                type="text"
                                autoComplete="username"
                                placeholder="Choose a username"
                                isInvalid={!!errors.username}
                                {...register("username")}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.username?.message}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group controlId="registerRole" className="mb-3">
                            <Form.Label className="fw-medium">Role</Form.Label>
                            <Form.Select
                                isInvalid={!!errors.role}
                                {...register("role")}
                            >
                                <option value="STUDENT">Student</option>
                                <option value="TEACHER">Teacher</option>
                                <option value="ADMIN">Admin</option>
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">
                                {errors.role?.message}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group controlId="registerPassword" className="mb-3">
                            <Form.Label className="fw-medium">Password</Form.Label>
                            <Form.Control
                                type="password"
                                autoComplete="new-password"
                                placeholder="Minimum 6 characters"
                                isInvalid={!!errors.password}
                                {...register("password")}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.password?.message}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group controlId="registerConfirmPassword" className="mb-4">
                            <Form.Label className="fw-medium">Confirm Password</Form.Label>
                            <Form.Control
                                type="password"
                                autoComplete="new-password"
                                placeholder="Re-enter your password"
                                isInvalid={!!errors.confirmPassword}
                                {...register("confirmPassword")}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.confirmPassword?.message}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Button
                            type="submit"
                            variant="primary"
                            className="w-100 py-2 fw-medium"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Spinner
                                        as="span"
                                        animation="border"
                                        size="sm"
                                        role="status"
                                        aria-hidden="true"
                                        className="me-2"
                                    />
                                    Creating account...
                                </>
                            ) : (
                                "Register"
                            )}
                        </Button>
                    </Form>

                    <div className="text-center small text-muted mt-4">
                        Already have an account?{" "}
                        <Link to="/login" className="text-decoration-none fw-medium">
                            Sign in
                        </Link>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
}

export default RegisterPage;
