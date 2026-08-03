import { type PropsWithChildren } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import { CustomLoader } from "../custom/CustomLoader";

export const AuthenticatedRoute = ({ children }: PropsWithChildren) => {
    const { authStatus } = useAuth();
    if (authStatus === 'checking') return <CustomLoader />;

    if (authStatus === 'not-authenticated') return <Navigate to={'/auth/login'} />

    return children;
};

export const NotAuthenticatedRoute = ({ children }: PropsWithChildren) => {
    const { authStatus } = useAuth();
    console.log("NotAuthenticatedRoute:", authStatus);
    if (authStatus === 'checking') return <CustomLoader />;

    if (authStatus === 'authenticated') {
        return <Navigate to={'/'} replace />
    }

    console.log("Renderizando AuthLayout");

    return children;
};

export const AdminRoute = ({ children }: PropsWithChildren) => {
    const { authStatus, isAdmin } = useAuth();
    if (authStatus === 'checking') return <CustomLoader />;

    if (authStatus === 'not-authenticated') {
        return <Navigate to={'/auth/login'} />
    }

    if (!isAdmin()) return <Navigate to={'/'} />

    return children;
}