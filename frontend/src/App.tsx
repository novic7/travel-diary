import React, { useEffect, useState } from 'react';
import TravelEntryForm from './components/TravelEntryForm';
// Импортируем всё одной строкой, чтобы не было дублей
import { getPublicTravels, type TravelRecord } from './services/api';

function App() {
  const [travels, setTravels] = useState<TravelRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchTravels = async () => {
    try {
      setLoading(true);
      const response = await getPublicTravels();
      setTravels(response.data);
    } catch (error) {
      console.error("Ошибка при получении данных:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTravels();
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <header style={{ background: '#2c3e50', color: 'white', padding: '1rem', textAlign: 'center' }}>
        <h1>Travel Diary 2025</h1>
      </header>

      <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <TravelEntryForm />

        <div style={{ textAlign: 'center', margin: '20px 0' }}>
           <button onClick={fetchTravels} style={{ padding: '10px 20px', cursor: 'pointer' }}>
             🔄 Обновить ленту
           </button>
        </div>

        <h2 style={{ textAlign: 'center' }}>Лента путешествий</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {travels.map(t => (
            <div key={t.id} style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
              <img src={t.imageUrl} alt={t.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
              <div style={{ padding: '10px' }}>
                <h3>{t.title}</h3>
                <p>📍 {t.location}</p>
                <p>💰 {t.cost} руб.</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
