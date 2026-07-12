import { useContext } from "react";
import { AuthContext } from "../auth.context"; // Adjust path if needed
import { login, register, logout } from "../services/auth.api"; // Adjust path if needed

export const useAuth = () => {
    const context = useContext(AuthContext);

    // This safety check prevents the crash you saw earlier!
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        try {
            const data = await login({ email, password });
            setUser(data.user);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        try {
            const data = await register({ username, email, password });
            setUser(data.user);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);
        try {
            await logout();
            setUser(null);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // The useEffect was removed from here.

    return { user, loading, handleRegister, handleLogin, handleLogout };
};