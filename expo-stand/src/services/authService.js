import axiosInstance from "../api/axiosInstance";

const login = async (email, password) => {
    const response = await axiosInstance.post("/Auth/login", {
        email,
        password,
    });

    const data = response.data;

    // Save user data
    localStorage.setItem("user", JSON.stringify(data));

    return data;
};

const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/admin/login"; // redirect
};

const getUser = () => {
    return JSON.parse(localStorage.getItem("user"));
};

const isLoggedIn = () => {
    const user = getUser();
    if (!user) return false;

    // Check token expiry
    const expiresAt = new Date(user.expiresAt).getTime();
    return Date.now() < expiresAt;
};

export default {
    login,
    logout,
    getUser,
    isLoggedIn
};
