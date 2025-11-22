import React, { useEffect, useState, useContext } from "react";
import service from "../services/service";
import { toast } from "react-toastify";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";

export default function HomePage() {
    const { loading, showLoader, hideLoader } = useContext(LoaderContext);
    const [blogs, setBlogs] = useState([]);

    // Fetch top 6 published blogs
    const fetchBlogs = async () => {
        try {
            const allBlogs = await service.getAll("/Blog");

            // 1️⃣ Filter published
            let published = allBlogs.filter(b => b.status === true);

            // 2️⃣ Sort by latest
            published = published.sort(
                (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );

            // 3️⃣ Take only top 6
            setBlogs(published.slice(0, 6));

        } catch (err) {
            console.error(err);
            toast.error("Failed to load blogs");
        }
    };

    useEffect(() => {
        showLoader();
        fetchBlogs().finally(() => hideLoader());
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
                Latest Blogs
            </h1>

            {/* Loader */}
            {loading && (
                <div className="flex justify-center py-10">
                    <SmallSpinner />
                </div>
            )}

            {/* No blogs found */}
            {!loading && blogs.length === 0 && (
                <p className="text-gray-500 dark:text-gray-400 text-center text-lg">
                    No published blogs available.
                </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                    <a
                        key={blog.id}
                        href={`/blog/${blog.slug}`}
                        className="bg-white dark:bg-gray-800 hover:scale-105 rounded-lg shadow hover:shadow-xl transition p-4 border border-gray-200 dark:border-gray-700 flex flex-col"
                    >
                        <img
                            src={blog.thumbnail}
                            alt={blog.title}
                            className="rounded-md h-48 w-full object-cover"
                        />

                        <h2 className="text-xl font-semibold mt-4 text-gray-900 dark:text-gray-100">
                            {blog.title}
                        </h2>

                        <p className="text-gray-600 dark:text-gray-300 mt-2">
                            {blog.excerpt.split(" ").slice(0, 12).join(" ")}
                            {blog.excerpt.split(" ").length > 12 && (
                                <span
                                    className="text-blue-600 cursor-pointer hover:underline"
                                    onClick={() => navigate(`/blog/${blog.slug}`)}
                                >
                                    ... see more
                                </span>
                            )}
                        </p>

                        {/* DATE - push to bottom */}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-auto pt-4">
                            {new Date(blog.createdAt).toDateString()}
                        </p>
                    </a>
                ))}
            </div>

        </div>
    );
}
