import type { NotificationToastProps } from "../types/boostrap-props";
import { Toast } from "react-bootstrap";

const NotificationToast = ({
    show,
    title,
    message,
    onClose
}: NotificationToastProps) => {

    return (
        <Toast
            show={show}
            onClose={onClose}
            delay={2500}
            autohide
             
        >
            <Toast.Header>
                <strong className="me-auto">{title}</strong>
            </Toast.Header>

            <Toast.Body>{message}</Toast.Body>
        </Toast>
    );
};

export default NotificationToast;