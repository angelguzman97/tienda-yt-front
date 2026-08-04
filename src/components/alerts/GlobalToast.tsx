import { Toast, ToastContainer } from "react-bootstrap";
import type { AlertState } from "./alert.interface"

interface Props {
    alert: AlertState;
    onClose: () => void;
}

export const GlobalToast = ({ alert, onClose }: Props) => {
    return (
        <ToastContainer
            position="top-end"
            className="p-3">
            <Toast
                show={alert.show}
                onClose={onClose}
                delay={3000}
                autohide
                bg={alert.variant}
            >
                {/* <Toast.Header>
                    <strong className="me-auto">{alert.variant.toUpperCase()}</strong>
                </Toast.Header> */}
                <Toast.Body className="text-white">
                    {alert.message}
                </Toast.Body>

            </Toast>
        </ToastContainer>
    )
}
