import { Outlet } from "react-router-dom";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function PublicLayout() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-6 pb-10 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
