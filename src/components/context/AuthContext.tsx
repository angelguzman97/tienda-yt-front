import { createContext, useContext, useState, type PropsWithChildren } from "react";
import type { User } from "../../interfaces/user.interface";

interface AuthContextProps {
    // State
    user: User | null;

    //methods
    login: (user: User) => void;
    logout: () => void;
};

export const AuthContext = createContext({} as AuthContextProps);

const getUserFromLocalStorage = (): User | null => {
    const userStorage = localStorage.getItem("user");

    if (!userStorage) return null;

    try {
        return JSON.parse(userStorage) as User;
    } catch (error) {
        return null;
    }
}

export const AuthProvider = ({ children }: PropsWithChildren) => {

    const [user, setUser] = useState<User | null>(getUserFromLocalStorage);


    const login = (userData: User) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{
            // state
            user: user || null,

            //methods
            login: login,
            logout: logout,

        }}>
            {children}

        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);