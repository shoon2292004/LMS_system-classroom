import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Button, Card, Form, Spinner } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { loginSchema, type LoginFormValues } from "../schemas/authSchema";
import { useAuth } from "../context/AuthContext";
import type { ApiResponse } from "../types/Auth";

interface LocationState {
    from?: { pathname?: string };
}

export function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [submitError, setSubmitError] = useState<string | null>(null);

    const redirectTo = (location.state as LocationState | null)?.from?.pathname || "/classrooms";

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { username: "", password: "" },
        mode: "onTouched",
    });

    const onSubmit = async (values: LoginFormValues) => {
        setSubmitError(null);
        try {
            await login(values);
            navigate(redirectTo, { replace: true });
        } catch (err) {
            if (isAxiosError<ApiResponse<unknown>>(err)) {
                setSubmitError(
                    err.response?.data?.message || "Invalid username or password."
                );
            } else {
                setSubmitError("Unable to sign in. Please try again.");
            }
        }
    };

    return (
        <div
            className="min-vh-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: "var(--bg-main)" }}
        >
            <Card className="border-0 shadow-sm rounded-4 w-100" style={{ maxWidth: "420px" }}>
                <Card.Body className="p-4 p-sm-5">
                    <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
                        <span className="ace-badge">ACE</span>
                        <span className="brand-title">
                            MyLMS <span>Classroom</span>
                        </span>
                    </div>

                    <h4 className="fw-bold text-center mb-1">Welcome back</h4>
                    <p className="text-muted text-center small mb-4">
                        Sign in to access your classrooms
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
                        <Form.Group controlId="loginUsername" className="mb-3">
                            <Form.Label className="fw-medium">Username</Form.Label>
                            <Form.Control
                                type="text"
                                autoComplete="username"
                                placeholder="Enter your username"
                                isInvalid={!!errors.username}
                                {...register("username")}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.username?.message}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group controlId="loginPassword" className="mb-4">
                            <Form.Label className="fw-medium">Password</Form.Label>
                            <Form.Control
                                type="password"
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                isInvalid={!!errors.password}
                                {...register("password")}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.password?.message}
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
                                    Signing in...
                                </>
                            ) : (
                                "Sign in"
                            )}
                        </Button>
                    </Form>

                    <div className="text-center small text-muted mt-4">
                        Don&apos;t have an account?{" "}
                        <Link to="/register" className="text-decoration-none fw-medium">
                            Create one
                        </Link>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
}

export default LoginPage;
