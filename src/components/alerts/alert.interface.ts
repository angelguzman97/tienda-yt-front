export interface AlertState {
    show: boolean;
    message: string;
    variant: "success" | "danger" | "warning" | "info"
}