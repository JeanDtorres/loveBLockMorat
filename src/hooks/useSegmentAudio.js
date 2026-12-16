import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/**
 * Hook para controlar la reproducción de la canción sincronizada con las páginas:
 * - Inicia en `audioConfig.initialStartSec` (0:10) para saltar la intro instrumental.
 * - En páginas con `endSec` finito y modo Auto activo, avanza automáticamente
 *   a la siguiente página cuando el audio alcanza `endSec`.
 * - En páginas con `freeRun: true` (Página 5 desde 1:23 y Cierre), la canción
 *   continúa libremente hasta el final sin cortes ni encierro de tramo.
 */
export function useSegmentAudio(audioConfig, activePage, { onAutoAdvance } = {}) {
  const initialStart = audioConfig?.initialStartSec ?? 0;

  const audioRef = useRef(null);
  const suppressNextSeekRef = useRef(false);
  const pendingSeekRef = useRef(initialStart);
  const autoAdvancedPageRef = useRef(null);
  const onAutoAdvanceRef = useRef(onAutoAdvance);
  onAutoAdvanceRef.current = onAutoAdvance;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [loopSegment, setLoopSegment] = useState(Boolean(audioConfig?.loopByDefault));
  const [syncWithPage, setSyncWithPage] = useState(
    audioConfig?.syncWithPageByDefault !== undefined ? audioConfig.syncWithPageByDefault : true
  );
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(initialStart);
  const [audioReady, setAudioReady] = useState(false);
  const [audioError, setAudioError] = useState('');

  const audioSrc = audioConfig?.src || '';
  const trackLabel = audioConfig?.trackTitle || 'Canción';

  const { startSec, endSec, isFreeRun } = useMemo(() => {
    const pageHasStart = typeof activePage?.startSec === 'number';
    const pageHasEnd = typeof activePage?.endSec === 'number';
    const pageFreeRun = Boolean(activePage?.freeRun) || !pageHasEnd;

    if (!syncWithPage) {
      return {
        startSec: initialStart,
        endSec: duration > 0 ? duration : 0,
        isFreeRun: true,
      };
    }

    const rawStart = pageHasStart ? activePage.startSec : initialStart;
    const safeStart =
      duration > 0 ? Math.min(Math.max(0, rawStart), Math.max(0, duration - 0.25)) : Math.max(0, rawStart);

    if (pageFreeRun) {
      return {
        startSec: safeStart,
        endSec: duration > 0 ? duration : 0,
        isFreeRun: true,
      };
    }

    const safeEnd =
      duration > 0
        ? Math.min(Math.max(safeStart + 0.5, activePage.endSec), duration)
        : Math.max(safeStart + 1, activePage.endSec);

    return {
      startSec: safeStart,
      endSec: safeEnd,
      isFreeRun: false,
    };
  }, [activePage?.endSec, activePage?.freeRun, activePage?.startSec, duration, initialStart, syncWithPage]);

  // Inicializar el elemento Audio HTML5 una sola vez
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const applyPendingSeek = () => {
      if (pendingSeekRef.current !== null && Number.isFinite(pendingSeekRef.current)) {
        const target = pendingSeekRef.current;
        pendingSeekRef.current = null;
        try {
          audio.currentTime = target;
          setCurrentTime(target);
        } catch {
          // noop
        }
      }
    };

    const onLoadedMetadata = () => {
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      setDuration(dur);
      setAudioReady(true);
      setAudioError('');
      applyPendingSeek();
    };

    const onCanPlay = () => {
      applyPendingSeek();
    };

    const onError = () => {
      setAudioReady(false);
      setIsPlaying(false);
      setAudioError('No se pudo cargar el audio.');
    };

    const onEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('error', onError);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) return;

    audio.pause();
    setIsPlaying(false);
    setAudioReady(false);
    setAudioError('');
    pendingSeekRef.current = initialStart;
    audio.src = audioSrc;
    audio.load();
  }, [audioSrc, initialStart]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
    if (!isMuted && audio.volume === 0) {
      audio.volume = 1;
    }
  }, [isMuted]);

  // Al cambiar manualmente de página, saltar al `startSec` de esa página (si tiene uno)
  const prevPageIdRef = useRef(activePage?.id);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const pageChanged = prevPageIdRef.current !== activePage?.id;
    prevPageIdRef.current = activePage?.id;

    if (!pageChanged) return;

    autoAdvancedPageRef.current = null;

    if (suppressNextSeekRef.current) {
      suppressNextSeekRef.current = false;
      return;
    }

    if (syncWithPage && typeof activePage?.startSec === 'number') {
      const target = startSec;
      try {
        if (audioReady || audio.readyState >= 1) {
          audio.currentTime = target;
          pendingSeekRef.current = null;
        } else {
          pendingSeekRef.current = target;
        }
      } catch {
        pendingSeekRef.current = target;
      }
      audio.volume = isMuted ? 0 : 1;
      setCurrentTime(target);
    }
  }, [activePage?.id, activePage?.startSec, audioReady, isMuted, startSec, syncWithPage]);

  // Monitoreo continuo para letras en tiempo real y avance automático al alcanzar `endSec`
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isPlaying) return undefined;

    let rafId = null;

    const tick = () => {
      const nowTime = audio.currentTime;
      setCurrentTime(nowTime);

      if (syncWithPage && !isFreeRun && endSec > 0) {
        if (nowTime >= endSec - 0.05) {
          if (loopSegment) {
            audio.currentTime = startSec;
            setCurrentTime(startSec);
          } else if (autoAdvancedPageRef.current !== activePage?.id) {
            autoAdvancedPageRef.current = activePage?.id;
            suppressNextSeekRef.current = true;
            onAutoAdvanceRef.current?.();
            return;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activePage?.id, endSec, isFreeRun, isPlaying, loopSegment, startSec, syncWithPage]);

  const playFrom = useCallback(
    async (explicitStart) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (!audio.src && audioSrc) {
        audio.src = audioSrc;
      }

      const targetStart = typeof explicitStart === 'number' ? explicitStart : startSec;

      try {
        if (audio.readyState >= 1) {
          if (typeof explicitStart === 'number') {
            audio.currentTime = targetStart;
            setCurrentTime(targetStart);
          } else if (
            audio.currentTime < initialStart - 0.1 ||
            (!isFreeRun && endSec > 0 && (audio.currentTime < targetStart - 0.15 || audio.currentTime >= endSec - 0.15))
          ) {
            audio.currentTime = targetStart;
            setCurrentTime(targetStart);
          }
          pendingSeekRef.current = null;
        } else {
          pendingSeekRef.current = targetStart;
          setCurrentTime(targetStart);
        }

        audio.volume = isMuted ? 0 : 1;
        await audio.play();
        setIsPlaying(true);
        setAudioError('');
      } catch {
        setIsPlaying(false);
      }
    },
    [audioSrc, endSec, initialStart, isFreeRun, isMuted, startSec]
  );

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.volume = isMuted ? 0 : 1;
    setIsPlaying(false);
  }, [isMuted]);

  const resetToStart = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    try {
      if (audio.readyState >= 1) {
        audio.currentTime = initialStart;
        pendingSeekRef.current = null;
      } else {
        pendingSeekRef.current = initialStart;
      }
    } catch {
      pendingSeekRef.current = initialStart;
    }
    audio.volume = isMuted ? 0 : 1;
    setCurrentTime(initialStart);
    setIsPlaying(false);
    autoAdvancedPageRef.current = null;
  }, [initialStart, isMuted]);

  const seekWithinSegment = useCallback(
    (nextTime) => {
      const audio = audioRef.current;
      const upper = endSec > startSec ? endSec : Math.max(startSec + 1, duration || nextTime);
      const clamped = Math.max(startSec, Math.min(upper, nextTime));
      setCurrentTime(clamped);
      if (audio && (audioReady || audio.readyState >= 1)) {
        try {
          audio.currentTime = clamped;
        } catch {
          // noop
        }
      } else {
        pendingSeekRef.current = clamped;
      }
    },
    [audioReady, duration, endSec, startSec]
  );

  const displayEnd = endSec > startSec ? endSec : duration;
  const rangeSpan = Math.max(0.5, (displayEnd || startSec + 1) - startSec);
  const clampedCurrent = Math.max(
    startSec,
    displayEnd > startSec ? Math.min(displayEnd, currentTime || startSec) : currentTime || startSec
  );
  const segmentProgress = Math.max(0, Math.min(1, (clampedCurrent - startSec) / rangeSpan));

  return {
    isPlaying,
    isMuted,
    setIsMuted,
    loopSegment,
    setLoopSegment,
    syncWithPage,
    setSyncWithPage,
    startSec,
    endSec: displayEnd,
    isFreeRun,
    currentTime: clampedCurrent,
    rawCurrentTime: currentTime,
    duration,
    segmentProgress,
    trackLabel,
    audioError,
    playFrom,
    pause,
    resetToStart,
    seekWithinSegment,
  };
}

export function formatSeconds(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
