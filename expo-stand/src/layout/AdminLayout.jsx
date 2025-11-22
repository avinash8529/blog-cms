import { Outlet } from "react-router-dom";
import AdminNavbar from "../component/AdminNavbar";

export default function AdminLayout() {
    return (
        <>
            <AdminNavbar />
            <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
                <Outlet />
            </div>
        </>
    );
}
