import { Navigate, Route, Routes } from "react-router-dom"
import Landing from "../pages/Landing"
import LoginCallback from "../pages/LoginCallback"
import { useAuth } from "../context/AuthContext"
import Repositories from "../pages/Repositories"
import RepositoryDetail from "../pages/RepositoryDetail"
import Profile from "../pages/Profile"
import Dashboard from "../pages/Dashboard"

const AppRoutes = () => {
    const { token } = useAuth();
    return (
        <Routes>
            <Route path='/' element={<Landing />} />
            <Route path='/auth/github' element={<LoginCallback />} />

            {/* Protected */}
            <Route
                path="/repositories"
                element={token ? <Repositories /> : <Navigate to="/" />}
            />

            <Route
                path="/repositories/:id"
                element={token ? <RepositoryDetail /> : <Navigate to="/" />}
            />

            <Route
                path="/profile"
                element={token ? <Profile /> : <Navigate to="/" />}
            />
            <Route
                path="/dashboard"
                element={token ? <Dashboard /> : <Navigate to="/" />}
            />
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    )
}

export default AppRoutes
