import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://localhost:7111/api",
});

// Auto attach token
axiosInstance.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.token) {
        config.headers.Authorization = `${user.tokenType} ${user.token}`;
    }
    return config;
});

export default axiosInstance;
