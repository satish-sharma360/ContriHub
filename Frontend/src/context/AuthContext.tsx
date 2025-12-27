import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

 

interface AuthContextType{
    token: string | null;
    isAuthenticated : boolean;
    login : (token : string) => void;
    logout : () => void;
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({children} : {children : ReactNode}) =>{
    // initialize token synchronously from localStorage to avoid auth flash on reload
    const [token , setToken] = useState<string | null>(() => {
        try {
            return localStorage.getItem('token');
        } catch {
            return null;
        }
    });

    const login = (token : string) =>{
        localStorage.setItem('token' ,token);
        setToken(token)
    };
    const logout = () =>{
        localStorage.removeItem('token');
        setToken(null)
    }

    return(
        <AuthContext.Provider value={{token , isAuthenticated: !!token, login , logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) {
        throw new Error("UseAuth must be used inside AuthProvider")
    }
    return ctx
}