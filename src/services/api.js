import axios from "axios";

const api = axios.create({
    baseURL: 'http://172.16.0.165:2121/api',
    headers: {
        "Content-Type": "application/json"
    }
});

// 1. Request Interceptor: Otomatis tempel token JWT
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);


// 2. Response Interceptor: Penanganan Otomatis jika Token Expired (401)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Jika backend merespon HTTP 401 Unauthorized (Token expired/invalid/login gagal)
        if (error.response && error.response.status === 401) {
            
            // Tentukan target URL login lengkap (/reportsimrs/login)
            const baseUrl = import.meta.env.BASE_URL; // nilainya "/reportsimrs/"
            const loginPath = `${baseUrl}login`.replace('//', '/'); // hasil akhir: "/reportsimrs/login"

            // Hanya hapus storage & redirect jika user TIDAK SEDANG di halaman login
            if (window.location.pathname !== loginPath) {
                localStorage.clear();
                window.location.href = loginPath;
            }
        }
        return Promise.reject(error);
    }
);

export default api;