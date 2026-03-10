import axios from "axios";

/**
 * Axios API instance — centralized HTTP client.
 * TODO: Update BASE_URL when backend is deployed.
 */
const API = axios.create({
    baseURL: "https://api.urbanshelter.com/v1", // TODO: Replace with real base URL
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// ── Request Interceptor — attach auth token ──
API.interceptors.request.use(
    (config) => {
        // TODO: Get token from Redux store or AsyncStorage
        // const token = store.getState().user.token;
        // if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    },
    (error) => Promise.reject(error)
);

// ── Response Interceptor — handle errors globally ──
API.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message =
            error.response?.data?.message ||
            error.message ||
            "Something went wrong";

        console.warn("[API Error]", message);

        // TODO: Handle 401 → logout, 503 → maintenance mode, etc.
        return Promise.reject({ message, status: error.response?.status });
    }
);

export default API;