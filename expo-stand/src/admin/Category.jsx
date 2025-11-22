import React, { useState, useEffect, useContext } from "react";
import service from "../services/service";
import { toast } from "react-toastify";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";

export default function Category() {
    const [inputField, setInputField] = useState({ name: "" });
    const [categories, setCategories] = useState([]);
    const [editingId, setEditingId] = useState(null); // Track edit mode

    const { loading, showLoader, hideLoader } = useContext(LoaderContext);

    // Fetch all categories
    const fetchCategories = async () => {
        showLoader();
        try {
            const res = await service.getAll("/Category");
            setCategories(res);
        } catch (error) {
            toast.error("Failed to load categories");
        } finally {
            hideLoader();
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // Add or Update category
    const handleSave = async () => {
        if (!inputField.name) {
            toast.error("Please enter category name");
            return;
        }

        showLoader();
        try {
            if (editingId) {
                // Update
                await service.update(`/Category/${editingId}`, { name: inputField.name });
                toast.success("Category updated!");
            } else {
                // Add
                await service.create("/Category", { name: inputField.name });
                toast.success("Category added!");
            }

            setInputField({ name: "" });
            setEditingId(null);
            fetchCategories();
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to save category");
        } finally {
            hideLoader();
        }
    };

    // Delete category
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this category?")) return;

        showLoader();
        try {
            await service.remove(`/Category/${id}`);
            toast.success("Deleted!");
            fetchCategories();
        } catch (err) {
            toast.error("Failed to delete");
        } finally {
            hideLoader();
        }
    };

    // Start editing
    const handleEdit = (cat) => {
        setInputField({ name: cat.name });
        setEditingId(cat.id);
    };

    return (
        <div className="max-w-6xl mx-auto mt-20 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h1 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-gray-100">
                Manage Categories
            </h1>

            {/* Add / Edit Category */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <input
                    type="text"
                    name="name"
                    placeholder="Category Name"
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
                    {editingId ? "Update Category" : "Add Category"}
                </button>
            </div>

            {loading && <SmallSpinner size={10} />}

            {/* Category List */}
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
                        {categories.map((cat) => (
                            <tr key={cat.id} className="bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-gray-100">
                                <td className="border px-4 py-2">{cat.name}</td>
                                <td className="border px-4 py-2">{cat.slug}</td>
                                <td className="border px-4 py-2 space-x-2">
                                    <button
                                        onClick={() => handleEdit(cat)}
                                        className="text-green-600 hover:underline"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(cat.id)}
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
