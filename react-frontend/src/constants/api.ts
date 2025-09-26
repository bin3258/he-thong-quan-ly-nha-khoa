import axios from "axios";

const BASE_API_URL = import.meta.env.VITE_BASE_API_URL;
const apiClient = axios.create({
    baseURL: BASE_API_URL,
    headers: {
        "Content-Type": "application/json",
    }
})
export default apiClient;

