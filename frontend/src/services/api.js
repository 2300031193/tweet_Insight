import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export const fetchTweet = async (url) => {
    try {
        const res = await axios.post(`${API_BASE}/fetch-tweet`, { url });
        return res.data;
    } catch (error) {
        throw error.response?.data?.detail || 'Failed to fetch tweet';
    }
};

export const analyzeText = async (text, username) => {
    try {
        const res = await axios.post(`${API_BASE}/analyze`, { text, username });
        return res.data;
    } catch (error) {
        throw error.response?.data?.detail || 'Failure analyzing text';
    }
};
