import { useContext, useState } from "react";
import tagService from "../services/service";
import { toast } from "react-toastify";
import { LoaderContext } from "../context/LoaderProvider";
import SmallSpinner from "../component/Loader";
export default function Login() {
    const [inputField, setInputField] = useState({
        email: "",
        password: "",
    });
    const { loading, showLoader, hideLoader } = useContext(LoaderContext)
    const handleInputChange = (evt) => {
        const { name, value } = evt.target;
        setInputField((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        showLoader();
        const data = { ...inputField };

        try {
            console.log("Login Data:", data);

            const result = await tagService.create("/Auth/login", data);

            console.log("Login Response:", result);
            debugger
            localStorage.setItem("user", JSON.stringify(result));
            toast.success("Login successful!");

            setTimeout(() => {
                window.location.href = "/admin/dashboard";
            }, 800);

        } catch (error) {
            console.error("Login Error:", error);
            toast.error("Invalid email or password!");
        } finally {
            hideLoader();
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-700 transition-colors">

            <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">

                {/* Logo */}
                <div className="flex flex-col items-center mb-6">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-md">
                        A
                    </div>
                    <h1 className="mt-4 text-3xl font-extrabold text-gray-800 dark:text-white tracking-wide">
                        AvinashCMS
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                        Admin Login Panel
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={inputField.email}
                            onChange={handleInputChange}
                            placeholder="example@domain.com"
                            className="mt-1 w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 
                                       text-gray-800 dark:text-gray-200 
                                       focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={inputField.password}
                            onChange={handleInputChange}
                            placeholder="••••••••"
                            className="mt-1 w-full p-3 rounded-lg bg-gray-100 dark:bg-gray-700 
                                       text-gray-800 dark:text-gray-200 
                                       focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 
                                   text-white font-semibold rounded-lg 
                                   shadow-md transition-transform transform hover:scale-[1.02]"
                    >
                        Login
                    </button>
                    {loading && <SmallSpinner size={8} />}
                </form>

                {/* Footer */}
                <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-6">
                    © {new Date().getFullYear()} AvinashCMS. All rights reserved.
                </p>

            </div>
        </div>
    );
}
