import React, { useEffect, useState, useContext } from "react";
import service from "../services/service";
import { toast } from "react-toastify";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";
import { useNavigate } from "react-router-dom";

const BlogListAdmin = () => {
    const { loading, showLoader, hideLoader } = useContext(LoaderContext);

    const [blogs, setBlogs] = useState([]);
    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);

    const navigate = useNavigate();

    // ===================== API CALLS ======================
    const fetchBlogs = async () => {
        try {
            const result = await service.getAll("/Blog");
            setBlogs(result);
        } catch (err) {
            console.error(err);
            toast.error("Failed to fetch blogs");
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
        const cat = categories.find(c => c.id === id);
        return cat ? cat.name : "-";
    };

    const getTagNames = (tagIds) => {
        if (!tagIds || tagIds.length === 0) return "-";
        return tags
            .filter(t => tagIds.includes(t.id))
            .map(t => t.name)
            .join(", ");
    };

    const prepareBlogForUpdate = (blog) => ({
        id: blog.id,
        title: blog.title,
        excerpt: blog.excerpt,
        content: blog.content,
        categoryId: blog.categoryId,
        authorId: blog.authorId,
        status: blog.status,
        tagIds: blog.tagIds,
        thumbnail: null // prevent URL being uploaded
    });

    function jsonToFormData(obj) {
        const formData = new FormData();

        Object.entries(obj).forEach(([key, value]) => {
            if (value === null || value === undefined) return;

            if (Array.isArray(value)) {
                value.forEach(v => formData.append("TagIds", v));
            } else {
                formData.append(key, value);
            }
        });

        return formData;
    }

    const toggleStatus = async (blog) => {
        showLoader();
        try {
            const updated = {
                ...blog,
                status: !blog.status
            };

            const cleaned = prepareBlogForUpdate(updated);
            const formData = jsonToFormData(cleaned);

            await service.update(`/Blog/${blog.id}`, formData);

            setBlogs(prev =>
                prev.map(b => (b.id === blog.id ? updated : b))
            );

            toast.success(
                `Blog "${blog.title}" is now ${updated.status ? "Published" : "Unpublished"}`
            );
        } catch (err) {
            console.error(err);
            toast.error("Failed to update status");
        } finally {
            hideLoader();
        }
    };

    const deleteBlog = async (id) => {
        if (!window.confirm("Are you sure you want to delete this blog?")) return;
        showLoader();

        try {
            await service.remove(`/Blog/${id}`);
            setBlogs(prev => prev.filter(b => b.id !== id));
            toast.success("Blog deleted");
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete");
        } finally {
            hideLoader();
        }
    };

    // ===================== UI ======================
    return (
        <div className="max-w-7xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md mt-8">
            <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
                Blogs List
            </h1>

            {loading ? (
                <div className="flex justify-center">
                    <SmallSpinner size={8} />
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white dark:bg-gray-700 shadow rounded-lg">
                        <thead>
                            <tr className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
                                <th className="py-3 px-6 text-left">Title</th>
                                <th className="py-3 px-6 text-left">Category</th>
                                <th className="py-3 px-6 text-left">Tags</th>
                                <th className="py-3 px-6 text-left">Author</th>
                                <th className="py-3 px-6 text-left">Status</th>
                                <th className="py-3 px-6 text-left">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {blogs.length > 0 ? (
                                blogs.map(blog => (
                                    <tr
                                        key={blog.id}
                                        className="border-b border-gray-200 dark:border-gray-600"
                                    >
                                        <td className="py-3 px-6">{blog.title}</td>

                                        <td className="py-3 px-6">
                                            {getCategoryName(blog.categoryId)}
                                        </td>

                                        <td className="py-3 px-6">
                                            {getTagNames(blog.tagIds)}
                                        </td>

                                        <td className="py-3 px-6">{blog.authorName}</td>

                                        <td className="py-3 px-6">
                                            <span
                                                onClick={() => toggleStatus(blog)}
                                                className={`inline-block cursor-pointer px-3 py-1 rounded-full text-sm font-medium ${blog.status
                                                    ? "bg-green-200 text-green-800"
                                                    : "bg-red-200 text-red-800"
                                                    }`}
                                            >
                                                {blog.status ? "Published" : "Unpublished"}
                                            </span>
                                        </td>

                                        <td className="py-3 px-6">
                                            <button
                                                onClick={() => navigate(`/admin/blog/create/${blog.id}`)}
                                                className="px-3 py-1 mr-2 m-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deleteBlog(blog.id)}
                                                className="px-3 py-1 m-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="py-4 text-center text-gray-500 dark:text-gray-300"
                                    >
                                        No blogs found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default BlogListAdmin;
