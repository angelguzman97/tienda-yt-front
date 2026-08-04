import { useEffect, type PropsWithChildren } from 'react'
import { useAuth } from './AuthContext'
import { CustomLoader } from '../custom/CustomLoader';
import { isTokenExpired } from '../../auth/helpers/token.hekper';

export const CheckAuthProvider = ({ children }: PropsWithChildren) => {
    const { authStatus, checkAuthStatus, logout } = useAuth();
    useEffect(() => {
        checkAuthStatus();
        const interval = setInterval(() => {
            const token = localStorage.getItem('token');

            if (!token) return;

            if (isTokenExpired(token)) {
                logout();
            }
        }, 60000);

        return () => clearInterval(interval);

    }, []);
    if (authStatus === 'checking') {
        return <CustomLoader />
    }
    return (
        <>{children}</>
    )
}
