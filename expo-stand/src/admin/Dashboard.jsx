import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import service from "../services/service";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";
import { toast } from "react-toastify";

const Dashboard = () => {
    const navigate = useNavigate();
    const { loading, showLoader, hideLoader } = useContext(LoaderContext);

    const [stats, setStats] = useState({
        totalBlogs: 0,
        publishedBlogs: 0,
        totalCategories: 0,
        totalTags: 0,
    });

    // Fetch dashboard stats
    const fetchStats = async () => {
        showLoader();
        try {
            const [blogs, categories, tags] = await Promise.all([
                service.getAll("/Blog"), // Get all blogs
                service.getAll("/Category"),
                service.getAll("/Tag"),
            ]);

            const publishedBlogsCount = blogs.filter(b => b.status === true).length;

            setStats({
                totalBlogs: blogs.length,
                publishedBlogs: publishedBlogsCount,
                totalCategories: categories.length,
                totalTags: tags.length,
            });
        } catch (err) {
            console.error(err);
            toast.error("Failed to load dashboard stats");
        } finally {
            hideLoader();
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div className="p-8 min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            {loading && <SmallSpinner size={8} />}

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <Link className="hover:scale-105" to="/admin/blog/list">
                    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow transition-colors">
                        <h3 className="text-lg font-semibold">Total Blogs</h3>
                        <p className="text-3xl font-bold">{stats.totalBlogs}</p>
                    </div>
                </Link>
                <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow transition-colors">
                    <h3 className="text-lg font-semibold">Published Blogs</h3>
                    <p className="text-3xl font-bold">{stats.publishedBlogs}</p>
                </div>
                <Link className="hover:scale-105" to={"/admin/category"}>
                    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow transition-colors">
                        <h3 className="text-lg font-semibold">Total Categories</h3>
                        <p className="text-3xl font-bold">{stats.totalCategories}</p>
                    </div>
                </Link>
                <Link className="hover:scale-105 " to={"/admin/tag"}>

                    <div className="p-6 bg-white  dark:bg-gray-800 rounded-lg shadow transition-colors">
                        <h3 className="text-lg font-semibold">Total Tags</h3>
                        <p className="text-3xl font-bold">{stats.totalTags}</p>
                    </div>
                </Link>
            </div>

            {/* Buttons Section */}
            <div className="flex flex-wrap gap-4">
                <button
                    onClick={() => navigate("/admin/blog/create")}
                    className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition"
                >
                    Create New Blog
                </button>

                <button
                    onClick={() => navigate("/admin/category")}
                    className="px-6 py-3 bg-green-600 dark:bg-green-500 text-white rounded hover:bg-green-700 dark:hover:bg-green-600 transition"
                >
                    Manage Categories
                </button>

                <button
                    onClick={() => navigate("/admin/tag")}
                    className="px-6 py-3 bg-yellow-600 dark:bg-yellow-500 text-white rounded hover:bg-yellow-700 dark:hover:bg-yellow-600 transition"
                >
                    Manage Tags
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
