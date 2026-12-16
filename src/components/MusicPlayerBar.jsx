import React from 'react';
import { formatSeconds } from '../hooks/useSegmentAudio';

/**
 * Reproductor de música discreto en la barra inferior:
 * Play/Pause, progreso, repetir tramo, sincronización automática y silencio.
 */
export function MusicPlayerBar({ audio, onPlayClick }) {
  const handleBarSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const upper = audio.endSec > audio.startSec ? audio.endSec : Math.max(audio.startSec + 1, audio.duration);
    const target = audio.startSec + ratio * (upper - audio.startSec);
    audio.seekWithinSegment(target);
  };

  const handleToggle = () => {
    if (audio.isPlaying) {
      audio.pause();
    } else if (onPlayClick) {
      onPlayClick();
    } else {
      audio.playFrom();
    }
  };

  const endDisplay = audio.endSec > 0 ? formatSeconds(audio.endSec) : '--:--';

  return (
    <section className="music-player" aria-label="Reproductor de música del librito">
      <div className="music-player__main">
        <button
          type="button"
          className={`music-play-btn ${audio.isPlaying ? 'is-playing' : ''}`}
          onClick={handleToggle}
          aria-label={audio.isPlaying ? 'Pausar canción' : 'Reproducir canción'}
          title={audio.isPlaying ? 'Pausar' : 'Reproducir'}
        >
          {audio.isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        <div className="music-player__info">
          <div className="music-player__meta">
            <span className="music-track-name">♪ {audio.trackLabel}</span>
            <span className="music-time-label">
              {formatSeconds(audio.currentTime)} / {endDisplay}
            </span>
          </div>

          <div
            className="music-seek-track"
            role="slider"
            tabIndex={0}
            aria-label="Progreso de reproducción"
            aria-valuemin={Math.round(audio.startSec)}
            aria-valuemax={Math.round(audio.endSec || audio.duration || 0)}
            aria-valuenow={Math.round(audio.currentTime)}
            onClick={handleBarSeek}
          >
            <div
              className="music-seek-track__fill"
              style={{ width: `${Math.round(audio.segmentProgress * 100)}%` }}
            />
          </div>

          {audio.audioError && (
            <div className="music-range-caption">
              <span className="music-error">{audio.audioError}</span>
            </div>
          )}
        </div>

        <div className="music-player__toggles">
          {!audio.isFreeRun && (
            <button
              type="button"
              className={`player-chip-btn ${audio.loopSegment ? 'is-active' : ''}`}
              onClick={() => audio.setLoopSegment((v) => !v)}
              aria-pressed={audio.loopSegment}
              title={audio.loopSegment ? 'Repetir tramo activado' : 'Repetir tramo desactivado'}
            >
              <LoopIcon />
            </button>
          )}

          <button
            type="button"
            className={`player-chip-btn player-chip-btn--sync ${audio.syncWithPage ? 'is-active' : ''}`}
            onClick={() => audio.setSyncWithPage((v) => !v)}
            aria-pressed={audio.syncWithPage}
            title={
              audio.syncWithPage
                ? 'Avance automático sincronizado activado'
                : 'Reproducción libre sin salto automático'
            }
          >
            <SyncIcon />
            <span className="chip-text">Auto</span>
          </button>

          <button
            type="button"
            className={`player-chip-btn ${audio.isMuted ? 'is-muted' : ''}`}
            onClick={() => audio.setIsMuted((v) => !v)}
            aria-label={audio.isMuted ? 'Activar sonido de música' : 'Silenciar música'}
            title={audio.isMuted ? 'Música silenciada' : 'Silenciar música'}
          >
            {audio.isMuted ? <MuteIcon /> : <VolumeIcon />}
          </button>
        </div>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M6.2 4.5L15.4 10L6.2 15.5V4.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <rect x="5.5" y="4.5" width="3.2" height="11" rx="1.2" />
      <rect x="11.3" y="4.5" width="3.2" height="11" rx="1.2" />
    </svg>
  );
}

function LoopIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 9.5C4.5 6.8 6.7 4.8 9.5 4.8H14.5M14.5 4.8L12.3 2.8M14.5 4.8L12.3 6.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 10.5C15.5 13.2 13.3 15.2 10.5 15.2H5.5M5.5 15.2L7.7 13.2M5.5 15.2L7.7 17.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SyncIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 5.5H12.5C13.6 5.5 14.5 6.4 14.5 7.5V14.5M4.5 5.5V14.5H14.5M8 9.2H11.5M8 11.8H10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VolumeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.8 8.2H6.6L10.4 4.8V15.2L6.6 11.8H3.8V8.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M13.3 7.2C14.2 8 14.7 9 14.7 10C14.7 11 14.2 12 13.3 12.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.8 8.2H6.6L10.4 4.8V15.2L6.6 11.8H3.8V8.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 7.8L16.8 12.2M16.8 7.8L13.5 12.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
