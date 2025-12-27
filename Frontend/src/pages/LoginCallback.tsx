import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { exchangeGithubCode } from "../api/auth.api";

const LoginCallback = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const code = params.get("code");

        if (!code) {
            navigate("/");
            return;
        }

        const exchangeToken = async () => {
            try {
                const token = await exchangeGithubCode(code);
                login(token);
                navigate("/repositories");
            } catch (error) {
                console.error(error);
                navigate("/");
            }
        };

        exchangeToken();
    }, []);
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950">
            <p className="text-gray-400 text-lg">
                Signing you in with GitHub...
            </p>
        </div>
    )
}

export default LoginCallback
