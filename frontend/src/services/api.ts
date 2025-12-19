import axios from 'axios';

// Интерфейс должен строго соответствовать полям в Java
export interface TravelRecord {
    id?: number;
    title: string;
    location: string;
    cost: number;
    imageUrl: string;
    description: string;
    isPublic: boolean;
}

// URL вашего Spring Boot бэкенда
const API_URL = 'http://localhost:8080/api/travels';

// Именованный экспорт для получения данных
export const getPublicTravels = () => {
    return axios.get<TravelRecord[]>(`${API_URL}/public`);
};

// Именованный экспорт для создания данных
export const createTravel = (data: TravelRecord) => {
    return axios.post<TravelRecord>(API_URL, data);
};
