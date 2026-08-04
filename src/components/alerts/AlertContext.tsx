import { createContext, useContext, useState, type PropsWithChildren } from "react";
import type { AlertState } from "./alert.interface";
import { GlobalToast } from "./GlobalToast";

interface AlertContextProps {
    showSuccess: (message: string) => void;
    showError: (message: string) => void;
    showWarning: (message: string) => void;
    showInfo: (message: string) => void;
}

const AlertContext = createContext({} as AlertContextProps);


export const AlertProvider = ({ children }: PropsWithChildren) => {
    const [alert, setAlert] = useState<AlertState>({
        show: false,
        message: "",
        variant: "info"
    });

    const showToast = (
        variant: AlertState["variant"],
        message: string
    ) => {
        setAlert({
            show: true,
            message,
            variant
        });
    }
    return (
        <AlertContext.Provider
            value={{
                showSuccess: (msg) => showToast("success", msg),
                showError: (msg) => showToast("danger", msg),
                showWarning: (msg) => showToast("warning", msg),
                showInfo: (msg) => showToast("info", msg),
            }}
        >{children}
            <GlobalToast
                alert={alert}
                onClose={() => setAlert(prev => ({
                    ...prev,
                    show: false
                }))}
            />
        </AlertContext.Provider>
    )
};

export const useAlert = () => useContext(AlertContext);
