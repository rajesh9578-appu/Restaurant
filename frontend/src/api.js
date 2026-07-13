import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Backend-la authMiddleware vachurukom, so token headers-la povanum
API.interceptors.request.use((req) => {
    req.headers.Authorization = `SecretToken123`;
    return req;
});

export const fetchMenu = () => API.get('/menu');
export const placeOrder = (orderData) => API.post('/orders', orderData);
export const trackOrder = (id) => API.get(`/orders/${id}`);
export const updateStatus = (id, status) => API.patch(`/orders/${id}/status`, { status });

export default API;