import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import tagService from "../services/service";
import { toast } from "react-toastify";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";

export default function CreateUser() {
    const navigate = useNavigate();
    const { id } = useParams();   // <-- GET ID FROM URL

    const isEditMode = !!id;       // true when editing user

    const [inputField, setInputField] = useState({
        name: "",
        email: "",
        role: "user",
        password: "",
    });

    const { loading, showLoader, hideLoader } = useContext(LoaderContext);

    // ⭐ Fetch user if editing
    useEffect(() => {
        if (!isEditMode) return;

        const fetchUser = async () => {
            showLoader();
            try {
                const res = await tagService.getById(`/Users/${id}`);

                setInputField({
                    name: res.name,
                    email: res.email,
                    role: res.role,
                    password: "", // password not returned for security
                });
                hideLoader();

            } catch (err) {
                toast.error("Failed to load user");
            } finally {
                hideLoader();
            }
        };

        fetchUser();
    }, [id, isEditMode]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setInputField((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        showLoader();
        debugger
        var data = {
            ...inputField
        }
        try {
            if (isEditMode) {
                // ⭐ UPDATE USER
                await tagService.update(`/Users/${id}`, data);
                toast.success("User updated successfully!");
            } else {
                // ⭐ CREATE USER
                await tagService.create("/Users", data);
                toast.success("User created successfully!");
            }

            setTimeout(() => navigate("/admin/user/list"), 500);
        } catch (error) {
            toast.error(error?.response?.data?.message || "Request failed");
            console.log(error)
        } finally {
            hideLoader();
        }
    };

    return (
        <div className="max-w-6xl mx-auto mt-10 p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100 text-center">
                {isEditMode ? "Edit User" : "Create New User"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                    <label className="block mb-1 text-gray-900 dark:text-gray-100">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={inputField.name}
                        onChange={handleInputChange}
                        placeholder="Enter full name"
                        className="w-full p-3 border-2 border-gray-300 dark:border-gray-700 
                                rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 text-gray-900 dark:text-gray-100">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={inputField.email}
                        onChange={handleInputChange}
                        placeholder="user@example.com"
                        className="w-full p-3 border-2 border-gray-300 dark:border-gray-700 
                                rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 text-gray-900 dark:text-gray-100">Role</label>
                    <select
                        name="role"
                        value={inputField.role}
                        onChange={handleInputChange}
                        className="w-full p-3 border-2 border-gray-300 dark:border-gray-700 
                                rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        required
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                {/* Only allow password editing when user types new password */}
                <div>
                    <label className="block mb-1 text-gray-900 dark:text-gray-100">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={inputField.password}
                        onChange={handleInputChange}
                        placeholder={isEditMode ? "Leave blank to keep unchanged" : "Enter password"}
                        className="w-full p-3 border-2 border-gray-300 dark:border-gray-700 
                                rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 
                            text-white font-bold rounded shadow transition"
                >
                    {isEditMode ? "Update User" : "Create User"}
                </button>

                {loading && <SmallSpinner size={8} />}
            </form>
        </div>
    );
}
