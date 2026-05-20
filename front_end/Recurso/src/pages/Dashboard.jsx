import React from 'react';
import Sidebar from '../components/Layout/Sidebar';
import ChatWindow from '../components/Chatbot/ChatWindow';

const Dashboard = () => {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="page-header">
          <h1>Bienvenido al Portal de RRHH</h1>
          <p>
            Resuelve tus dudas al instante con nuestro asistente inteligente basado en los manuales oficiales de la empresa Garnier.
          </p>
        </header>

        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          <ChatWindow />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
