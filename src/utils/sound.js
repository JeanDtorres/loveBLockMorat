/**
 * Sintetizador ligero de sonido de paso de hoja usando Web Audio API.
 * No depende de archivos de audio externos y maneja de forma segura
 * las restricciones de autoplay de los navegadores.
 */

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  return audioCtx;
}

export function playPageFlipSound(direction = 'next', enabled = true) {
  if (!enabled) return;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const duration = 0.24;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);

    // Ruido suave filtrado (estilo roce de papel de algodón)
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.08 * white) / 1.08;
      // Envolvente orgánica en campana con ligero acento inicial
      const t = i / bufferSize;
      const env = Math.sin(Math.PI * Math.pow(t, 0.72)) * (1 - t * 0.25);
      data[i] = lastOut * 3.4 * env;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.15, now);

    // Barrido sutil distinto al avanzar o retroceder
    if (direction === 'next') {
      filter.frequency.setValueAtTime(950, now);
      filter.frequency.exponentialRampToValueAtTime(2100, now + duration * 0.65);
      filter.frequency.exponentialRampToValueAtTime(1100, now + duration);
    } else {
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(950, now + duration);
    }

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(0.11, now + 0.045);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noiseSource.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    noiseSource.start(now);
    noiseSource.stop(now + duration);
  } catch {
    // Silencioso si el navegador bloquea el contexto de audio
  }
}
