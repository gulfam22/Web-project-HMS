import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
    (config) => {
        const storedUser = localStorage.getItem('hostel_user');
        if (storedUser) {
            const { token } = JSON.parse(storedUser);
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor for global error handling
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        console.error('API Error:', error.response || error.message);
        // Optionally handle 401 Unauthorized to auto-logout
        return Promise.reject(error);
    }
);

export const apiCall = async (endpoint, options = {}) => {
    // Adapter to maintain compatibility with existing calls if needed, 
    // but ideally we should expose the axios instance directly or specific methods.
    // For now, mapping simple calls:
    const method = options.method ? options.method.toLowerCase() : 'get';
    const data = options.body ? JSON.parse(options.body) : undefined;

    return api({
        url: endpoint,
        method,
        data,
        ...options
    });
};

export default api;
