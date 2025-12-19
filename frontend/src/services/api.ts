import axios from 'axios';

// Базовый URL будет подставляться через прокси в vite.config.js
const API_URL = '/api/travels';

export const travelService = {
    // Получить публичные путешествия других пользователей
    getPublicTravels: () => axios.get(`${API_URL}/public`),

    // Создать свою запись
    createEntry: (data) => axios.post(API_URL, data),

    // Получить только свои записи (позже добавим userId)
    getMyTravels: () => axios.get(`${API_URL}/my`)
};
