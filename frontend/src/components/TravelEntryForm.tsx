import React, { useState } from 'react';
import { createTravel, type TravelRecord } from '../services/api';

const TravelEntryForm: React.FC = () => {
    const [formData, setFormData] = useState<TravelRecord>({
        title: '',
        location: '',
        cost: 0,
        imageUrl: '',
        description: '',
        isPublic: true
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;

        setFormData(prev => ({
            ...prev,
            // Используем Number.parseFloat для соответствия современным стандартам 2025 года
            [name]: type === 'number' ? Number.parseFloat(value) || 0 : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await createTravel(formData);
            console.log('Успешно сохранено:', response.data);
            alert('Путешествие добавлено в ваш дневник!');
            setFormData({ title: '', location: '', cost: 0, imageUrl: '', description: '', isPublic: true });
        } catch (error) {
            console.error('Ошибка при сохранении:', error);
            alert('Не удалось сохранить запись.');
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={{ textAlign: 'center' }}>Новое путешествие</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    name="title"
                    placeholder="Название поездки"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    style={styles.input}
                />

                <input
                    name="location"
                    placeholder="Местоположение (например, Париж, Франция)"
                    value={formData.location}
                    onChange={handleChange}
                    style={styles.input}
                />

                <input
                    name="cost"
                    type="number"
                    placeholder="Стоимость (в рублях)"
                    value={formData.cost}
                    onChange={handleChange}
                    style={styles.input}
                />

                <input
                    name="imageUrl"
                    placeholder="Ссылка на фото (URL)"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    style={styles.input}
                />

                <textarea
                    name="description"
                    placeholder="Ваши впечатления..."
                    value={formData.description}
                    onChange={handleChange}
                    style={styles.textarea}
                />

                <div style={styles.labelContainer}>
                    <label style={styles.label}>
                        <input
                            type="checkbox"
                            checked={formData.isPublic}
                            onChange={(e) => setFormData({...formData, isPublic: e.target.checked})}
                        />
                        <span> Сделать запись публичной</span>
                    </label>
                </div>

                <button type="submit" style={styles.button}>Сохранить в дневник</button>
            </form>
        </div>
    );
};

const styles = {
    container: { maxWidth: '500px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px', backgroundColor: '#fff' },
    form: { display: 'flex', flexDirection: 'column' as const, gap: '15px' },
    input: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' },
    textarea: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc', minHeight: '80px', fontSize: '14px' },
    labelContainer: { margin: '5px 0' },
    label: { fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' },
    button: { padding: '12px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' as const }
};

export default TravelEntryForm;
