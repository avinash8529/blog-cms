import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import service from "../services/service";
import { toast } from "react-toastify";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";

export default function BlogForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = !!id;

    const { loading, showLoader, hideLoader } = useContext(LoaderContext);
    const user = JSON.parse(localStorage.getItem("user"));

    const [inputField, setInputField] = useState({
        title: "",
        categoryId: 0,
        excerpt: "",
        content: "",
        status: false,
        authorId: user?.userId || 0,
        tagIds: [],
        thumbnail: null,
    });

    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);
    const [existingThumbnail, setExistingThumbnail] = useState(null);

    // Load categories + tags
    useEffect(() => {
        const fetchData = async () => {
            showLoader();
            try {
                const [catRes, tagRes] = await Promise.all([
                    service.getAll("/Category"),
                    service.getAll("/Tag"),
                ]);
                setCategories(catRes);
                setTags(tagRes);
            } catch {
                toast.error("Failed to load categories or tags");
            } finally {
                hideLoader();
            }
        };

        fetchData();
    }, []);

    // Load blog for edit
    useEffect(() => {
        if (!isEditMode) return;

        const fetchBlog = async () => {
            showLoader();
            try {
                const blog = await service.getById(`/Blog/${id}`);

                setInputField({
                    title: blog.title ?? "",
                    categoryId: blog.categoryId ?? 0,
                    excerpt: blog.excerpt ?? "",
                    content: blog.content ?? "",
                    status: blog.status ?? false,
                    authorId: blog.authorId ?? user?.userId,
                    tagIds: blog.tagIds || [],
                    thumbnail: null,
                });

                setExistingThumbnail(blog.thumbnail);

            } catch (err) {
                console.error(err);
                toast.error("Failed to load blog data");
            } finally {
                hideLoader();
            }
        };

        fetchBlog();
    }, [id, isEditMode]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setInputField(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setInputField(prev => ({ ...prev, thumbnail: file }));
        setExistingThumbnail(null);
    };

    const toggleTag = (tagId) => {
        setInputField(prev => ({
            ...prev,
            tagIds: prev.tagIds.includes(tagId)
                ? prev.tagIds.filter(id => id !== tagId)
                : [...prev.tagIds, tagId]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!inputField.title || inputField.categoryId === 0) {
            toast.error("Title and Category are required");
            return;
        }

        showLoader();

        try {
            const formData = new FormData();

            formData.append("Title", inputField.title);
            formData.append("CategoryId", inputField.categoryId);
            formData.append("Excerpt", inputField.excerpt);
            formData.append("Content", inputField.content);
            formData.append("AuthorId", inputField.authorId);
            formData.append("Status", inputField.status);

            inputField.tagIds.forEach(id => formData.append("TagIds", id));

            if (inputField.thumbnail instanceof File) {
                formData.append("Thumbnail", inputField.thumbnail);
            }

            if (isEditMode && !inputField.thumbnail && existingThumbnail) {
                formData.append(
                    "ExistingThumbnail",
                    existingThumbnail.replace("https://localhost:7111", "")
                );
            }

            if (isEditMode) {
                await service.update(`/Blog/${id}`, formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });
                toast.success("Blog updated successfully!");
            } else {
                if (!inputField.thumbnail) {
                    toast.error("Thumbnail is required!");
                    hideLoader();
                    return;
                }

                await service.create("/Blog/create", formData, {
                    headers: { "Content-Type": "multipart/form-data" }
                });

                toast.success("Blog created successfully!");
            }

            navigate("/admin/blog/list");

        } catch (err) {
            console.error(err);
            toast.error("Failed to save blog");
        } finally {
            hideLoader();
        }
    };

    return (
        <div className="max-w-6xl mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-6 text-center">
                {isEditMode ? "Edit Blog" : "Create New Blog"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Title */}
                <div>
                    <label className="block mb-2 font-semibold">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={inputField.title}
                        onChange={handleInputChange}
                        placeholder="Enter blog title"
                        className="w-full border p-3 rounded"
                        required
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block mb-2 font-semibold">Category</label>
                    <select
                        name="categoryId"
                        value={inputField.categoryId}
                        onChange={handleInputChange}
                        className="w-full border p-3 rounded"
                        required
                    >
                        <option value={0}>Select a category</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                {/* Tags */}
                <div>
                    <label className="block mb-2 font-semibold">Tags</label>
                    <div className="flex flex-wrap gap-2">
                        {tags.map(tag => (
                            <button
                                type="button"
                                key={tag.id}
                                onClick={() => toggleTag(tag.id)}
                                className={`px-3 py-1 text-gray-700 rounded-full border ${inputField.tagIds.includes(tag.id)
                                    ? "bg-blue-500 text-white"
                                    : "bg-white"
                                    }`}
                            >
                                {tag.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Short Description */}
                <div>
                    <label className="block mb-2 font-semibold">Short Description</label>
                    <textarea
                        name="excerpt"
                        value={inputField.excerpt}
                        onChange={handleInputChange}
                        placeholder="Write a short description..."
                        rows={3}
                        className="w-full border p-3 rounded"
                    />
                </div>

                {/* Content */}
                <div>
                    <label className="block mb-2 font-semibold">Content</label>
                    <textarea
                        name="content"
                        value={inputField.content}
                        onChange={handleInputChange}
                        placeholder="Write full blog content..."
                        rows={6}
                        className="w-full border p-3 rounded"
                    />
                </div>

                {/* Thumbnail */}
                <div>
                    <label className="block mb-2 font-semibold">Thumbnail</label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="
        w-full
        p-3
        border border-gray-300 dark:border-gray-600
        rounded-lg
        bg-white dark:bg-gray-700
        text-gray-700 dark:text-gray-200
        cursor-pointer
        file:mr-4 
        file:py-2 
        file:px-4
        file:rounded-md 
        file:border-0
        file:bg-blue-600 
        file:text-white 
        file:cursor-pointer
        hover:file:bg-blue-700
        transition
    "
                        placeholder="Upload thumbnail image"
                    />


                    {(inputField.thumbnail || existingThumbnail) && (
                        <div className="mt-4 w-40 h-40">
                            <img
                                src={
                                    inputField.thumbnail
                                        ? URL.createObjectURL(inputField.thumbnail)
                                        : existingThumbnail
                                }
                                className="w-full h-full object-contain"
                            />
                        </div>
                    )}
                </div>

                <button type="submit" className="w-full py-3 bg-green-600 text-white rounded">
                    {loading ? <SmallSpinner /> : isEditMode ? "Update Blog" : "Publish Blog"}
                </button>
            </form>
        </div>
    );
}
