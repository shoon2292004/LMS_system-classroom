import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Button, Col, Form, Row, Spinner } from "react-bootstrap";
import {
    createClassRoomSchema,
    type CreateClassRoomFormValues,
} from "../../schemas/classroomSchema";
import { classroomService } from "../../service/ClassroomService";
import type { ClassRoom } from "../../types/ClassRoom";

interface CreateClassRoomFormProps {
    onSuccess?: (created: ClassRoom) => void;
    onCancel?: () => void;
}

export function CreateClassRoomForm({
    onSuccess,
    onCancel,
}: CreateClassRoomFormProps) {
    const [submitError, setSubmitError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<CreateClassRoomFormValues>({
        resolver: zodResolver(createClassRoomSchema),
        defaultValues: {
            className: "",
            classCode: "",
            instructor: "",
            section: "",
            subject: "",
            isRole: "teacher",
        },
        mode: "onTouched",
    });

    const onSubmit = async (values: CreateClassRoomFormValues) => {
        setSubmitError(null);
        try {
            const created = await classroomService.create(values);
            reset();
            onSuccess?.(created);
        } catch (err) {
            console.error("Error creating classroom:", err);
            setSubmitError(
                "Failed to create classroom. Please check your connection and try again."
            );
        }
    };

    return (
        <Form noValidate onSubmit={handleSubmit(onSubmit)}>
            {submitError && (
                <Alert
                    variant="danger"
                    dismissible
                    onClose={() => setSubmitError(null)}
                >
                    {submitError}
                </Alert>
            )}

            <Row className="g-3">
                <Col md={8}>
                    <Form.Group controlId="className">
                        <Form.Label className="fw-medium">
                            Class Name <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. Web Development Bootcamp"
                            isInvalid={!!errors.className}
                            {...register("className")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.className?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={4}>
                    <Form.Group controlId="classCode">
                        <Form.Label className="fw-medium">
                            Class Code <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. WDB101"
                            isInvalid={!!errors.classCode}
                            {...register("classCode")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.classCode?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={6}>
                    <Form.Group controlId="subject">
                        <Form.Label className="fw-medium">
                            Subject <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. Computer Science"
                            isInvalid={!!errors.subject}
                            {...register("subject")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.subject?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={6}>
                    <Form.Group controlId="section">
                        <Form.Label className="fw-medium">
                            Section <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. Section A"
                            isInvalid={!!errors.section}
                            {...register("section")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.section?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={6}>
                    <Form.Group controlId="instructor">
                        <Form.Label className="fw-medium">
                            Instructor <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. John Doe"
                            isInvalid={!!errors.instructor}
                            {...register("instructor")}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.instructor?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={6}>
                    <Form.Group controlId="isRole">
                        <Form.Label className="fw-medium">
                            Role <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Select
                            isInvalid={!!errors.isRole}
                            {...register("isRole")}
                        >
                            <option value="teacher">Teacher (Owner)</option>
                            <option value="student">Student (Enrolled)</option>
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                            {errors.isRole?.message}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>
            </Row>

            <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
                {onCancel && (
                    <Button
                        type="button"
                        variant="outline-secondary"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                )}
                <Button
                    type="button"
                    variant="light"
                    onClick={() => reset()}
                    disabled={isSubmitting}
                >
                    Reset
                </Button>
                <Button type="submit" variant="primary" disabled={isSubmitting}>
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
                            Creating...
                        </>
                    ) : (
                        <>
                            <i className="bi bi-plus-lg me-2"></i>
                            Create Classroom
                        </>
                    )}
                </Button>
            </div>
        </Form>
    );
}
