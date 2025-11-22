import React, { useEffect, useState, useContext } from "react";
import service from "../services/service";
import { LoaderContext } from "../context/LoaderProvider";
import { toast } from "react-toastify";

export default function PublishedBlog() {
    const { loading, showLoader, hideLoader } = useContext(LoaderContext);

    const [blogs, setBlogs] = useState([]);
    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);

    // ===================== API CALLS ======================
    const fetchBlogs = async () => {
        try {
            const result = await service.getAll("/Blog");
            setBlogs(result);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load blogs");
        }
    };

    const fetchCategories = async () => {
        try {
            const result = await service.getAll("/Category");
            setCategories(result);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load categories");
        }
    };

    const fetchTags = async () => {
        try {
            const result = await service.getAll("/Tag");
            setTags(result);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load tags");
        }
    };

    useEffect(() => {
        showLoader();
        Promise.all([fetchBlogs(), fetchCategories(), fetchTags()])
            .finally(() => hideLoader());
    }, []);

    // ===================== HELPERS ======================
    const getCategoryName = (id) => {
        const cat = categories.find((c) => c.id === id);
        return cat ? cat.name : "Uncategorized";
    };

    const getTagNames = (tagIds) => {
        if (!tagIds || tagIds.length === 0) return [];
        return tags
            .filter((t) => tagIds.includes(t.id))
            .map((t) => t.name);
    };

    // ===================== FILTER PUBLISHED ======================
    const publishedBlogs = blogs.filter((b) => b.status === true);

    // ===================== UI ======================
    if (loading) {
        return (
            <div className="text-center py-20 text-gray-700 dark:text-gray-300">
                Loading blogs...
            </div>
        );
    }

    if (publishedBlogs.length === 0) {
        return (
            <div className="text-center py-20 text-gray-600 dark:text-gray-300">
                No published blogs available yet.
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
                All Published Blogs
            </h1>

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
