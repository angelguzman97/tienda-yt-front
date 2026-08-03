import { useEffect, type PropsWithChildren } from 'react'
import { useAuth } from './AuthContext'
import { CustomLoader } from '../custom/CustomLoader';

export const CheckAuthProvider = ({ children }: PropsWithChildren) => {
    const { authStatus, checkAuthStatus } = useAuth();
    console.log("authStatus:", authStatus);

    useEffect(() => {
        void checkAuthStatus();
    }, [checkAuthStatus]);
    if (authStatus === 'checking') {
        return <CustomLoader />
    }
    return (
        <>{children}</>
    )
}
