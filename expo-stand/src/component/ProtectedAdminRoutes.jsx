import { Navigate, Outlet } from "react-router-dom";
import authService from "../services/authService";

export default function ProtectedAdminRoute() {
    if (!authService.isLoggedIn()) {
        return <Navigate to="/admin/login" replace />;
    }

    const user = authService.getUser();

    if (user.role !== "admin") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}
