import React, { useEffect, useState } from 'react';
import QueryList from '../History/QueryList';
import '../styles/history.css';

const HistoryPage = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:3000'}/api/queries/history`, {
          credentials: 'include',
        });
        const data = await response.json();
        setQueries(data);
      } catch (err) {
        console.error('Error fetching query history', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="history-page container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Historial de Consultas</h1>
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <QueryList queries={queries} />
      )}
    </div>
  );
};

export default HistoryPage;
