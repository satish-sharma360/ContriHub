import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import type { ReactNode } from "react";

const ProtectedRoute : React.FC<{ children: ReactNode }> = ({ children }) =>{
    const {isAuthenticated} = useAuth()

    if (!isAuthenticated) {
        return <Navigate to ="/" replace/>
    }

    return children
}

export default ProtectedRoute
