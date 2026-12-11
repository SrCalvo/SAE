import React from 'react';
import { Card } from '../components/ui/Card';

const ActivitiesPage: React.FC = () => {
  return (
    <Card style={{ marginTop: '20px' }}>
      <h2>Actividades para sentirte mejor</h2>
      <p>Aquí tienes un espacio para respirar y relajarte.</p>

      <div style={{ marginTop: '20px', backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-card)' }}>
        <h3 style={{ marginBottom: '15px' }}>🎧 Música Relajante (Spotify)</h3>
        <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
          <iframe
            src="https://open.spotify.com/embed/playlist/37i9dQZF1EIdrY8F1us1pO?utm_source=generator"
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Reproductor de música relajante"
            style={{ borderRadius: '12px', border: 'none' }}
          ></iframe>
        </div>
      </div>
    </Card>
  );
};

export default ActivitiesPage;
