import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Lumi } from '../components/ui/Lumi';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card style={{ textAlign: 'center', marginTop: '40px', padding: '40px 20px' }}>
      <div className="lumi-container">
        <Lumi state="empathy" />
      </div>

      <h1 style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '10px' }}>404</h1>
      <h2 style={{ marginBottom: '15px' }}>¡Ups! Te has salido del camino</h2>

      <p style={{ maxWidth: '450px', margin: '0 auto 25px', fontSize: '1rem', color: 'var(--text-main)' }}>
        No te preocupes, a veces perderse es parte del viaje. Lumi está aquí para guiarte de vuelta al refugio seguro.
      </p>

      <Button onClick={() => navigate('/dashboard')} fullWidth style={{ maxWidth: '300px' }}>
        Volver al Refugio Seguro 🏠
      </Button>
    </Card>
  );
};

export default NotFoundPage;
