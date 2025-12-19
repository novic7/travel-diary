import React, { useEffect, useState } from 'react';
import { travelService } from '../services/api';

const PublicTravelsPage = () => {
    const [travels, setTravels] = useState([]);

    useEffect(() => {
        // Загружаем данные с бэкенда при открытии страницы
        travelService.getPublicTravels()
            .then(response => setTravels(response.data))
            .catch(err => console.error("Ошибка загрузки:", err));
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h1>Дневники путешественников</h1>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {travels.map(t => (
                    <div key={t.id} style={{ border: '1px solid #ccc', borderRadius: '8px', width: '300px', overflow: 'hidden' }}>
                        <img src={t.imageUrl || 'via.placeholder.com'} alt={t.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <div style={{ padding: '15px' }}>
                            <h3>{t.title}</h3>
                            <p>📍 <strong>Место:</strong> {t.location}</p>
                            <p>💰 <strong>Стоимость:</strong> {t.cost} руб.</p>
                            <p>{t.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PublicTravelsPage;
