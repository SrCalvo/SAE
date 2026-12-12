import React, { useState } from 'react';
import { Card } from './Card';
import { MusicNoteIcon } from './Icons';

interface PlaylistOption {
  id: string;
  name: string;
  emoji: string;
  desc: string;
  source: 'spotify' | 'youtube';
  uri: string;
}

const LOFI_PLAYLISTS: PlaylistOption[] = [
  {
    id: 'chill',
    name: 'Lo-Fi Girl (En Vivo)',
    emoji: '📻',
    desc: 'Radio 24/7 de Youtube: Beats suaves para relajarse o estudiar.',
    source: 'youtube',
    uri: 'jfKfPfyJRdk'
  },
  {
    id: 'synth',
    name: 'Synthwave / Retrowave (En Vivo)',
    emoji: '🌌',
    desc: 'Radio 24/7 de Youtube: Beats electrónicos para concentrarse.',
    source: 'youtube',
    uri: '4xDzrUhVKcg'
  },
  {
    id: 'study',
    name: 'Lo-Fi Estudio & Enfoque',
    emoji: '📚',
    desc: 'Playlist de Spotify para hacer tareas o leer.',
    source: 'spotify',
    uri: 'playlist/37i9dQZF1DX8NTLI2TtZa6'
  },
  {
    id: 'rain',
    name: 'Lo-Fi Lluvia & Piano',
    emoji: '🌧️',
    desc: 'Sonidos de lluvia suave y piano en Spotify.',
    source: 'spotify',
    uri: 'playlist/37i9dQZF1DX4PP3382R8m0'
  }
];

export const LofiPlayer: React.FC = () => {
  const [selectedPlaylist, setSelectedPlaylist] = useState<PlaylistOption>(LOFI_PLAYLISTS[0]);

  return (
    <Card style={{ marginTop: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
        <MusicNoteIcon size={26} color="var(--primary-color)" />
        <h3 style={{ margin: 0 }}>Música Lo-Fi Relajante</h3>
      </div>
      <p style={{ fontSize: '0.9rem', marginBottom: '15px' }}>
        Elige la música ambiente que mejor se adapte a tu actividad:
      </p>

      {/* Playlist Selector Buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '18px' }}>
        {LOFI_PLAYLISTS.map((pl) => {
          const isSelected = selectedPlaylist.id === pl.id;
          return (
            <button
              key={pl.id}
              onClick={() => setSelectedPlaylist(pl)}
              style={{
                backgroundColor: isSelected ? 'var(--primary-color)' : 'var(--bg-secondary)',
                color: isSelected ? 'var(--primary-text)' : 'var(--text-main)',
                border: `2px solid ${isSelected ? 'var(--primary-text)' : 'transparent'}`,
                borderRadius: 'var(--radius-card)',
                padding: '12px 14px',
                textAlign: 'left',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.88rem',
                transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>{pl.emoji}</span>
              <div>
                <div style={{ lineHeight: 1.2 }}>{pl.name}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '10px 15px', borderRadius: '12px', marginBottom: '15px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        ℹ️ Reproduciendo: <strong>{selectedPlaylist.name}</strong> — {selectedPlaylist.desc}
      </div>

      {/* Embedded Player (Hybrid Spotify / YouTube) */}
      <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
        {selectedPlaylist.source === 'spotify' ? (
          <iframe
            src={`https://open.spotify.com/embed/${selectedPlaylist.uri}?utm_source=generator&theme=0`}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title={`Reproductor Spotify - ${selectedPlaylist.name}`}
            style={{ borderRadius: '16px', border: 'none' }}
          />
        ) : (
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '16px' }}>
            <iframe
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
              src={`https://www.youtube.com/embed/${selectedPlaylist.uri}?autoplay=1&mute=0&controls=1&loop=1&playlist=${selectedPlaylist.uri}&origin=${window.location.origin}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={`Canal de YouTube - ${selectedPlaylist.name}`}
            />
          </div>
        )}
      </div>
    </Card>
  );
};

export default LofiPlayer;
