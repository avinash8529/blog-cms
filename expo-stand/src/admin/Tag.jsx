import React, { useState, useEffect, useContext } from "react";
import service from "../services/service";
import { toast } from "react-toastify";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";

export default function Tag() {
    const [inputField, setInputField] = useState({ name: "" });
    const [tags, setTags] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const { loading, showLoader, hideLoader } = useContext(LoaderContext);

    // Fetch all tags
    const fetchTags = async () => {
        showLoader();
        try {
            const res = await service.getAll("/Tag");
            setTags(res);
        } catch (error) {
            toast.error("Failed to load tags");
        } finally {
            hideLoader();
        }
    };

    useEffect(() => {
        fetchTags();
    }, []);

    // Add or Update Tag
    const handleSave = async () => {
        if (!inputField.name) {
            toast.error("Please enter tag name");
            return;
        }

        showLoader();
        try {
            if (editingId) {
                // Update
                await service.update(`/Tag/${editingId}`, { name: inputField.name });
                toast.success("Tag updated!");
            } else {
                // Create
                await service.create("/Tag", { name: inputField.name });
                toast.success("Tag added!");
            }

            setInputField({ name: "" });
            setEditingId(null);
            fetchTags();
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to save tag");
        } finally {
            hideLoader();
        }
    };

    // Delete tag
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this tag?")) return;

        showLoader();
        try {
            await service.remove(`/Tag/${id}`);
            toast.success("Deleted!");
            fetchTags();
        } catch (err) {
            toast.error("Failed to delete");
        } finally {
            hideLoader();
        }
    };

    // Edit tag
    const handleEdit = (tag) => {
        setInputField({ name: tag.name });
        setEditingId(tag.id);
    };

    return (
        <div className="max-w-6xl mx-auto mt-20 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h1 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-gray-100">
                Manage Tags
            </h1>

            {/* Add / Edit Tag */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <input
                    type="text"
                    name="name"
                    placeholder="Tag Name"
                    value={inputField.name}
                    onChange={(e) => setInputField({ name: e.target.value })}
                    className="border-2 border-gray-300 dark:border-gray-700 px-3 py-2 rounded shadow-sm 
                               bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 
                               focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-600"
                />

                <button
                    onClick={handleSave}
                    className={`${editingId ? "bg-yellow-600 hover:bg-yellow-700" : "bg-green-600 hover:bg-green-700"} 
                                text-white rounded px-4 py-2 transition`}
                >
                    {editingId ? "Update Tag" : "Add Tag"}
                </button>
            </div>

            {loading && <SmallSpinner size={10} />}

            {/* Tag List */}
            <div className="overflow-x-auto rounded-lg shadow-md">
                <table className="min-w-full border-collapse">
                    <thead className="bg-gray-100 dark:bg-gray-800">
                        <tr>
                            <th className="border px-4 py-2 text-left text-gray-900 dark:text-gray-100">Name</th>
                            <th className="border px-4 py-2 text-left text-gray-900 dark:text-gray-100">Slug</th>
                            <th className="border px-4 py-2 text-left text-gray-900 dark:text-gray-100">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tags.map((tag) => (
                            <tr key={tag.id} className="bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-gray-100">
                                <td className="border px-4 py-2">{tag.name}</td>
                                <td className="border px-4 py-2">{tag.slug}</td>
                                <td className="border px-4 py-2 space-x-2">
                                    <button
                                        onClick={() => handleEdit(tag)}
                                        className="text-green-600 hover:underline"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(tag.id)}
                                        className="text-red-600 hover:underline"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
