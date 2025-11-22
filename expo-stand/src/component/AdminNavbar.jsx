import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { toast } from "react-toastify";

export default function AdminNavbar() {
    const navigate = useNavigate();
    const { theme, changeTheme } = useContext(ThemeContext);

    const [openMenu, setOpenMenu] = useState(null);
    const dropdownRef = useRef(null);

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        toast.success("Logged out successfully!");

        setTimeout(() => navigate("/admin/login"), 500);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpenMenu(null);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    // Reusable Dropdown Component
    const Dropdown = ({ label, items }) => {
        const ref = useRef(null);

        // Close when clicking outside THIS dropdown only
        useEffect(() => {
            const handler = (e) => {
                if (ref.current && !ref.current.contains(e.target)) {
                    if (openMenu === label) setOpenMenu(null);
                }
            };
            document.addEventListener("mousedown", handler);
            return () => document.removeEventListener("mousedown", handler);
        }, [openMenu]);

        return (
            <div className="relative" ref={ref}>
                <button
                    onClick={() => setOpenMenu(openMenu === label ? null : label)}
                    className="text-gray-800 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition"
                >
                    {label} ▾
                </button>

                {openMenu === label && (
                    <div className="absolute left-0 mt-2 w-44 bg-white dark:bg-gray-800 shadow-lg rounded-lg py-2 z-50">
                        {items.map((item, i) => (
                            <Link
                                key={i}
                                to={item.path}
                                onClick={() => setOpenMenu(null)}   // Works now
                                className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        );
    };



    return (
        <nav className="w-full bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

                {/* Logo */}
                <Link to="/admin/dashboard" className="text-2xl font-extrabold text-gray-800 dark:text-white">
                    Avinash<span className="text-blue-600">CMS</span>
                </Link>

                <div className="flex items-center space-x-6">

                    {/* Dashboard */}
                    <Link
                        to="/admin/dashboard"
                        className="text-gray-800 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
                    >
                        Dashboard
                    </Link>

                    {/* USER DROPDOWN */}
                    <Dropdown
                        label="User"
                        items={[
                            { name: "Create User", path: "/admin/user/create" },
                            { name: "User List", path: "/admin/user/list" }
                        ]}
                    />

                    {/* BLOG DROPDOWN */}
                    <Dropdown
                        label="Blog"
                        items={[
                            { name: "Create Blog", path: "/admin/blog/create" },
                            { name: "Blog List", path: "/admin/blog/list" }
                        ]}
                    />

                    {/* CATEGORY DROPDOWN */}
                    <Link
                        to="/admin/category"
                        className="text-gray-800 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
                    >
                        Category
                    </Link>
                    {/* TAG DROPDOWN */}
                    <Link
                        to="/admin/tag"
                        className="text-gray-800 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
                    >
                        Tag
                    </Link>


                    {/* Theme Toggle */}
                    <button
                        onClick={changeTheme}
                        className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 text-xl"
                    >
                        {theme === "light" ? "🌙" : "☀️"}
                    </button>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition"
                    >
                        Logout
                    </button>

                </div>
            </div>
        </nav>
    );
}
