import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

export const createSummary = (data) => api.post('/summaries', data);
export const shareSummary = (data) => api.post('/share', data);
