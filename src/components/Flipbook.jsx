import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PageView } from './PageView';
import { MusicPlayerBar } from './MusicPlayerBar';
import { useSegmentAudio } from '../hooks/useSegmentAudio';
import { playPageFlipSound } from '../utils/sound';

const FLIP_DURATION_MS = 520;
const RETURN_DURATION_MS = 300;
const MAX_FLIP_ANGLE = 170;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Motor principal del librito virtual (Flipbook 3D Hello Kitty)
 * con avance automático sincronizado con la canción.
 */
export function Flipbook({ pages, bookConfig, audioConfig }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pageSoundEnabled, setPageSoundEnabled] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [flipState, setFlipState] = useState(null);

  const bookRef = useRef(null);
  const animFrameRef = useRef(null);
  const dragRef = useRef(null);
  const flipStateRef = useRef(null);
  flipStateRef.current = flipState;
  const currentIndexRef = useRef(currentIndex);
  currentIndexRef.current = currentIndex;

  const totalPages = pages.length;
  const contentPagesCount = useMemo(
    () => pages.filter((p) => p.type === 'content').length,
    [pages]
  );

  const cancelAnimation = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  useEffect(() => () => cancelAnimation(), [cancelAnimation]);

  const animateFlip = useCallback(
    ({ direction, fromIndex, toIndex, startProgress = 0, targetProgress = 1, duration }) => {
      cancelAnimation();

      const startTime = performance.now();
      const totalDelta = targetProgress - startProgress;

      const step = (now) => {
        const elapsed = now - startTime;
        const rawT = duration > 0 ? Math.min(1, elapsed / duration) : 1;
        const eased = easeOutCubic(rawT);
        const progress = startProgress + totalDelta * eased;

        if (rawT < 1) {
          setFlipState({
            direction,
            fromIndex,
            toIndex,
            progress,
            isDragging: false,
          });
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          if (targetProgress === 1) {
            setCurrentIndex(toIndex);
          }
          setFlipState(null);
          animFrameRef.current = null;
        }
      };

      setFlipState({
        direction,
        fromIndex,
        toIndex,
        progress: startProgress,
        isDragging: false,
      });
      animFrameRef.current = requestAnimationFrame(step);
    },
    [cancelAnimation]
  );

  const triggerFlipTo = useCallback(
    (targetIndex, forcedDirection) => {
      const curr = currentIndexRef.current;
      if (targetIndex < 0 || targetIndex >= totalPages) return;
      if (flipStateRef.current) return;
      if (targetIndex === curr) return;

      const direction = forcedDirection || (targetIndex > curr ? 'next' : 'prev');
      setHasInteracted(true);
      playPageFlipSound(direction, pageSoundEnabled);

      animateFlip({
        direction,
        fromIndex: curr,
        toIndex: targetIndex,
        startProgress: 0,
        targetProgress: 1,
        duration: FLIP_DURATION_MS,
      });
    },
    [animateFlip, pageSoundEnabled, totalPages]
  );

  const goNext = useCallback(() => {
    const curr = currentIndexRef.current;
    if (curr < totalPages - 1) {
      triggerFlipTo(curr + 1, 'next');
    }
  }, [totalPages, triggerFlipTo]);

  const goPrev = useCallback(() => {
    const curr = currentIndexRef.current;
    if (curr > 0) {
      triggerFlipTo(curr - 1, 'prev');
    }
  }, [triggerFlipTo]);

  const activePage = pages[currentIndex];
  const audio = useSegmentAudio(audioConfig, activePage, {
    onAutoAdvance: goNext,
  });

  // En portada: abre la Página 1 y arranca la canción en 0:10 (saltando la intro)
  const handleOpenAndPlay = useCallback(() => {
    const firstContentIdx = totalPages > 1 ? 1 : 0;
    const entrySec = audioConfig?.initialStartSec ?? 10;
    audio.playFrom(entrySec);
    if (firstContentIdx !== currentIndexRef.current) {
      triggerFlipTo(firstContentIdx, 'next');
    }
  }, [audio, audioConfig?.initialStartSec, totalPages, triggerFlipTo]);

  const handlePlayerPlay = useCallback(() => {
    if (currentIndexRef.current === 0) {
      handleOpenAndPlay();
    } else {
      audio.playFrom();
    }
  }, [audio, handleOpenAndPlay]);

  const handleRestart = useCallback(() => {
    audio.resetToStart();
    triggerFlipTo(0, 'prev');
  }, [audio, triggerFlipTo]);

  // Navegación por teclado (ArrowLeft / ArrowRight)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  // Gestos táctiles / arrastre con puntero
  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (flipStateRef.current) return;

    const rect = bookRef.current?.getBoundingClientRect();
    if (!rect) return;

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      rect,
      activeDirection: null,
      hasMovedHorizontally: false,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.hasMovedHorizontally) {
      if (Math.abs(dy) > 18 && Math.abs(dy) > Math.abs(dx)) {
        dragRef.current = null;
        return;
      }
      if (Math.abs(dx) < 10) return;

      const direction = dx < 0 ? 'next' : 'prev';
      if (direction === 'next' && currentIndex >= totalPages - 1) return;
      if (direction === 'prev' && currentIndex <= 0) return;

      drag.hasMovedHorizontally = true;
      drag.activeDirection = direction;
      setHasInteracted(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    const dragSpan = Math.max(160, drag.rect.width * 0.62);
    const rawProgress =
      drag.activeDirection === 'next' ? -dx / dragSpan : dx / dragSpan;
    const clampedProgress = Math.max(0.01, Math.min(0.98, rawProgress));
    const toIndex =
      drag.activeDirection === 'next' ? currentIndex + 1 : currentIndex - 1;

    setFlipState({
      direction: drag.activeDirection,
      fromIndex: currentIndex,
      toIndex,
      progress: clampedProgress,
      isDragging: true,
    });
  };

  const finishPointerInteraction = (e, cancelled = false) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;

    if (drag.hasMovedHorizontally && flipStateRef.current) {
      const { direction, fromIndex, toIndex, progress } = flipStateRef.current;
      const elapsed = Math.max(1, performance.now() - drag.startTime);
      const dx = e.clientX - drag.startX;
      const velocity = Math.abs(dx) / elapsed;
      const shouldCommit = !cancelled && (progress > 0.24 || velocity > 0.45);

      if (shouldCommit) {
        playPageFlipSound(direction, pageSoundEnabled);
        animateFlip({
          direction,
          fromIndex,
          toIndex,
          startProgress: progress,
          targetProgress: 1,
          duration: Math.max(180, (1 - progress) * FLIP_DURATION_MS),
        });
      } else {
        animateFlip({
          direction,
          fromIndex,
          toIndex,
          startProgress: progress,
          targetProgress: 0,
          duration: Math.max(150, progress * RETURN_DURATION_MS),
        });
      }
      return;
    }

    if (!cancelled) {
      const dx = Math.abs(e.clientX - drag.startX);
      const dy = Math.abs(e.clientY - drag.startY);
      if (dx < 10 && dy < 12) {
        const relX = (e.clientX - drag.rect.left) / drag.rect.width;
        if (relX <= 0.28 && currentIndex > 0) {
          goPrev();
        } else if (relX >= 0.72 && currentIndex < totalPages - 1) {
          goNext();
        } else if (currentIndex === 0 && relX > 0.28) {
          goNext();
        }
      }
    }
  };

  const isFlipping = Boolean(flipState);
  const basePageIndex = isFlipping
    ? flipState.direction === 'next'
      ? flipState.toIndex
      : flipState.fromIndex
    : currentIndex;

  const sheetPageIndex = isFlipping
    ? flipState.direction === 'next'
      ? flipState.fromIndex
      : flipState.toIndex
    : null;

  const flipAngle = isFlipping
    ? flipState.direction === 'next'
      ? -flipState.progress * MAX_FLIP_ANGLE
      : -(1 - flipState.progress) * MAX_FLIP_ANGLE
    : 0;

  const normalizedAngle = Math.abs(flipAngle) / MAX_FLIP_ANGLE;
  const liftIntensity = isFlipping ? Math.sin(Math.PI * normalizedAngle) : 0;
  const sheetOpacity =
    normalizedAngle > 0.72
      ? Math.max(0, 1 - (normalizedAngle - 0.72) / 0.28)
      : 1;

  const progressLabel = getProgressLabel(activePage, currentIndex, contentPagesCount, totalPages);
  const progressRatio = totalPages > 1 ? currentIndex / (totalPages - 1) : 1;
  const remainingRatio = totalPages > 1 ? (totalPages - 1 - currentIndex) / (totalPages - 1) : 0;

  return (
    <div className="flipbook-app">
      {/* Barra superior discreta */}
      <header className="top-hud">
        <div className="top-hud__brand">
          <span className="brand-bow" aria-hidden="true">🎀</span>
          <span className="brand-title">{bookConfig?.title || 'Aprender a quererte'}</span>
        </div>

        <div className="top-hud__actions">
          <span className="progress-pill" aria-live="polite">
            {progressLabel}
          </span>
          <button
            type="button"
            className={`icon-pill-btn ${pageSoundEnabled ? 'is-on' : 'is-muted'}`}
            onClick={() => setPageSoundEnabled((prev) => !prev)}
            aria-label={pageSoundEnabled ? 'Silenciar sonido de hojas' : 'Activar sonido de hojas'}
            title={pageSoundEnabled ? 'Sonido de hoja activo' : 'Sonido de hoja silenciado'}
          >
            {pageSoundEnabled ? <PageSoundOnIcon /> : <PageSoundOffIcon />}
          </button>
        </div>
      </header>

      {/* Escenario principal del cuaderno */}
      <main className="book-stage">
        <button
          type="button"
          className="side-nav-btn side-nav-btn--prev"
          onClick={goPrev}
          disabled={currentIndex === 0 || isFlipping}
          aria-label="Página anterior"
        >
          <ChevronLeftIcon />
        </button>

        <div
          className="book-shell"
          style={{
            '--stack-thickness': `${Math.round(remainingRatio * 7) + 2}px`,
          }}
        >
          <div
            className="ribbon-bookmark"
            style={{ '--ribbon-color': bookConfig?.ribbonColor || '#E84A6F' }}
            aria-hidden="true"
          />
          <div className="paper-stack-edge" aria-hidden="true" />

          <div
            ref={bookRef}
            className={`book-viewport ${isFlipping ? 'is-flipping' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={(e) => finishPointerInteraction(e, false)}
            onPointerCancel={(e) => finishPointerInteraction(e, true)}
          >
            <div className="page-layer page-layer--base">
              <PageView
                page={pages[basePageIndex]}
                bookConfig={bookConfig}
                currentTime={audio.rawCurrentTime}
                isPlaying={audio.isPlaying}
                syncWithPage={audio.syncWithPage}
                onOpenAndPlay={handleOpenAndPlay}
                onRestart={handleRestart}
                isInteractive={!isFlipping}
              />
              {isFlipping && (
                <div
                  className="cast-shadow-overlay"
                  style={{ opacity: liftIntensity * 0.85 }}
                  aria-hidden="true"
                />
              )}
            </div>

            {isFlipping && sheetPageIndex !== null && (
              <div
                className="flip-sheet"
                style={{
                  transform: `rotateY(${flipAngle}deg)`,
                  opacity: sheetOpacity,
                }}
                aria-hidden="true"
              >
                <div className="flip-sheet__face flip-sheet__face--front">
                  <PageView
                    page={pages[sheetPageIndex]}
                    bookConfig={bookConfig}
                    currentTime={audio.rawCurrentTime}
                    isPlaying={audio.isPlaying}
                    syncWithPage={audio.syncWithPage}
                    isInteractive={false}
                  />
                  <div
                    className="leaf-curl-shading"
                    style={{ opacity: liftIntensity * 0.7 }}
                  />
                </div>

                <div className="flip-sheet__face flip-sheet__face--back">
                  <div className="paper-back-surface">
                    <div className="paper-grain" />
                    <div className="paper-back-lines" />
                  </div>
                </div>
              </div>
            )}

            {currentIndex > 0 && !isFlipping && (
              <div className="tap-zone-hint tap-zone-hint--left" aria-hidden="true" />
            )}
            {currentIndex < totalPages - 1 && !isFlipping && (
              <div className="tap-zone-hint tap-zone-hint--right" aria-hidden="true" />
            )}
          </div>
        </div>

        <button
          type="button"
          className="side-nav-btn side-nav-btn--next"
          onClick={goNext}
          disabled={currentIndex === totalPages - 1 || isFlipping}
          aria-label="Página siguiente"
        >
          <ChevronRightIcon />
        </button>
      </main>

      {/* Reproductor de música y barra inferior limpia */}
      <footer className="bottom-hud">
        <MusicPlayerBar audio={audio} onPlayClick={handlePlayerPlay} />

        <div className="bottom-controls">
          <button
            type="button"
            className="mobile-nav-btn"
            onClick={goPrev}
            disabled={currentIndex === 0 || isFlipping}
            aria-label="Página anterior"
          >
            <ChevronLeftIcon />
          </button>

          <div className="progress-track-group">
            <div className="progress-dots" role="tablist" aria-label="Páginas del librito">
              {pages.map((page, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={page.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={
                      page.type === 'cover'
                        ? 'Ir a la portada'
                        : page.type === 'closing'
                          ? 'Ir al cierre'
                          : `Ir a la página ${page.pageNumber}`
                    }
                    className={`progress-dot ${isActive ? 'is-active' : ''}`}
                    onClick={() => triggerFlipTo(idx)}
                  />
                );
              })}
            </div>

            <div className="progress-bar" aria-hidden="true">
              <div
                className="progress-bar__fill"
                style={{ width: `${Math.round(progressRatio * 100)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            className="mobile-nav-btn"
            onClick={goNext}
            disabled={currentIndex === totalPages - 1 || isFlipping}
            aria-label="Página siguiente"
          >
            <ChevronRightIcon />
          </button>
        </div>

        <p className={`gesture-hint ${hasInteracted ? 'is-hidden' : ''}`}>
          Desliza, toca los bordes o usa ← →
        </p>
      </footer>
    </div>
  );
}

function getProgressLabel(page, currentIndex, contentPagesCount, totalPages) {
  if (!page) return '';
  if (page.type === 'cover') return 'Portada';
  if (page.type === 'closing') return 'Cierre';
  return `Página ${page.pageNumber || currentIndex} / ${contentPagesCount || totalPages - 2}`;
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M12.5 4.5L7 10L12.5 15.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M7.5 4.5L13 10L7.5 15.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PageSoundOnIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 4.5H12.5C13.6 4.5 14.5 5.4 14.5 6.5V15.5H5V4.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8 8.5H11.5M8 11.2H11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PageSoundOffIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 4.5H12.5C13.6 4.5 14.5 5.4 14.5 6.5V15.5H5V4.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M4 16L16 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
