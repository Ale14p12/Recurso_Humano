import React from 'react';
import './history.css';

const QueryList = ({ queries }) => {
  if (!queries || queries.length === 0) {
    return <p className="empty-state">No hay consultas registradas.</p>;
  }

  return (
    <div className="query-list grid gap-4">
      {queries.map((q) => (
        <div key={q.id} className="query-card bg-white/10 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow">
          <p className="text-sm text-gray-300">{new Date(q.createdAt).toLocaleString()}</p>
          <p className="mt-2 text-white">{q.content}</p>
        </div>
      ))}
    </div>
  );
};

export default QueryList;
