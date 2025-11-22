import React, { useEffect, useState, useContext } from "react";
import tagService from "../services/service";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function UserList() {
    const [users, setUsers] = useState([]);

    const { loading, showLoader, hideLoader } = useContext(LoaderContext);

    // Fetch all users
    const fetchUsers = async () => {
        try {
            showLoader();
            const result = await tagService.getAll("/Users");
            setUsers(result); // assuming API returns array
        } catch (error) {
            toast.error("Failed to load users");
        } finally {
            hideLoader();
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Delete user
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;

        try {
            showLoader();
            await tagService.remove(`/Users/${id}`);
            toast.success("User deleted");

            // Refresh list
            fetchUsers();
        } catch (error) {
            toast.error("Failed to delete user");
        } finally {
            hideLoader();
        }
    };

    return (
        <div className="max-w-6xl mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100 text-center">
                User List
            </h1>

            {/* Loader on top */}
            {loading && <SmallSpinner size={10} />}

            <table className="w-full border border-gray-300 dark:border-gray-700 rounded mt-4">
                <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr className="text-gray-900 dark:text-gray-100">
                        <th className="border px-4 py-2 text-left">Name</th>
                        <th className="border px-4 py-2 text-left">Email</th>
                        <th className="border px-4 py-2 text-left">Role</th>
                        <th className="border px-4 py-2 text-center">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.length === 0 && !loading ? (
                        <tr>
                            <td
                                colSpan="4"
                                className="text-center py-4 text-gray-500 dark:text-gray-400"
                            >
                                No users found
                            </td>
                        </tr>
                    ) : (
                        users.map((user) => (
                            <tr
                                key={user.id}
                                className="text-gray-900 dark:text-gray-100"
                            >
                                <td className="border px-4 py-2">{user.name}</td>
                                <td className="border px-4 py-2">{user.email}</td>
                                <td className="border px-4 py-2 capitalize">
                                    {user.role}
                                </td>
                                <td className="border px-4 py-2 text-center">
                                    <Link to={`/admin/user/edit/${user.id}`} className="text-green-600 hover:underline m-1">
                                        Edit
                                    </Link>

                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="text-red-600 hover:underline m-1"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
