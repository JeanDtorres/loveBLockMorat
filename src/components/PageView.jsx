import React from 'react';
import { CharacterStage } from './CharacterStage';
import { Sticker } from './Stickers';

function getActiveLyricIndex(lines, currentTime) {
  let activeIdx = -1;
  for (const block of lines) {
    if (block.variant === 'lyric' && Array.isArray(block.lines)) {
      block.lines.forEach((lineObj, i) => {
        const appearAt = typeof lineObj === 'object' ? lineObj.appearAt : null;
        if (typeof appearAt === 'number' && currentTime >= appearAt - 0.08) {
          activeIdx = i;
        }
      });
    }
  }
  return activeIdx;
}

/**
 * Renderiza una hoja limpia del librito:
 * fondo pastel + stickers + ilustración animada de Hello Kitty + versos/dedicatoria.
 */
export function PageView({
  page,
  bookConfig,
  currentTime = 0,
  isPlaying = false,
  syncWithPage = true,
  onOpenAndPlay,
  onRestart,
  isInteractive = true,
}) {
  if (!page) return null;

  const isCover = page.type === 'cover';
  const isClosing = page.type === 'closing';
  const lines = page.lyricsLines || [];
  const bgValue = page.bgStyle?.background || '#FFF9FB';
  const pattern = page.bgStyle?.pattern || 'none';
  const accent = page.palette?.accent || '#E84A6F';

  const activeLineIdx = getActiveLyricIndex(lines, currentTime);
  const pulseKey = isInteractive ? `${page.id}-${activeLineIdx}` : page.id;

  return (
    <article
      className={`notebook-page notebook-page--${page.type} pattern--${pattern}`}
      style={{
        background: bgValue,
        '--page-accent': accent,
      }}
    >
      {/* Textura sutil de papel y sombreado del lomo/pliegue izquierdo */}
      <div className="paper-grain" aria-hidden="true" />
      <div className="spine-crease" aria-hidden="true" />

      {/* Costura sutil de encuadernación */}
      <div className="spine-stitches" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Borde decorativo en portada y cierre */}
      {(isCover || isClosing) && <div className="cover-frame-border" aria-hidden="true" />}

      {/* Stickers kawaii */}
      {Array.isArray(page.stickers) &&
        page.stickers.map((sticker, idx) => (
          <Sticker key={`${page.id}-sticker-${idx}`} {...sticker} />
        ))}

      {/* Cuerpo principal centrado */}
      <div className="page-body">
        <CharacterStage character={page.character} pageId={page.id} pulseKey={pulseKey} />

        {lines.length > 0 && (
          <div className="page-text-group">
            {lines.map((block, idx) => (
              <LyricBlock
                key={`${page.id}-line-${idx}`}
                block={block}
                currentTime={currentTime}
                isPlaying={isPlaying}
                syncWithPage={syncWithPage}
              />
            ))}
          </div>
        )}

        {/* Botón en portada */}
        {isCover && isInteractive && (
          <div className="page-cta-wrap">
            <button
              type="button"
              className="notebook-cta-btn"
              onClick={(e) => {
                e.stopPropagation();
                onOpenAndPlay?.();
              }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <span>{bookConfig?.openButtonLabel || 'Abrir y escuchar'}</span>
              <svg viewBox="0 0 20 20" fill="none" className="btn-arrow" aria-hidden="true">
                <path
                  d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}

        {/* Botón de reinicio en cierre */}
        {isClosing && isInteractive && (
          <div className="page-cta-wrap">
            <button
              type="button"
              className="notebook-cta-btn notebook-cta-btn--restart"
              onClick={(e) => {
                e.stopPropagation();
                onRestart?.();
              }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <svg viewBox="0 0 20 20" fill="none" className="btn-replay" aria-hidden="true">
                <path
                  d="M4.2 8.5C5 5.4 7.8 3.2 11.1 3.2C15 3.2 18.1 6.3 18.1 10.2C18.1 14.1 15 17.2 11.1 17.2C8.3 17.2 5.9 15.6 4.8 13.2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M3.5 4.8V8.8H7.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{bookConfig?.restartLabel || 'Volver a leer'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Firma discreta al pie cuando está definida (página de cierre) */}
      {page.footerSignature && (
        <footer className="page-footer">
          <span className="page-footer__signature">{page.footerSignature}</span>
        </footer>
      )}
    </article>
  );
}

function LyricBlock({ block, currentTime, isPlaying, syncWithPage }) {
  if ((block.variant === 'lyric' || block.variant === 'dedication') && Array.isArray(block.lines)) {
    const isDedication = block.variant === 'dedication';
    const showAllWithoutAudio = isDedication || (!syncWithPage && !isPlaying);

    let activeLineIdx = -1;
    if (!isDedication) {
      block.lines.forEach((lineObj, i) => {
        const appearAt = typeof lineObj === 'object' ? lineObj.appearAt : null;
        if (typeof appearAt === 'number' && currentTime >= appearAt - 0.08) {
          activeLineIdx = i;
        }
      });
    }

    return (
      <div
        className={`lyric-stanza ${isDedication ? 'lyric-stanza--dedication' : ''}`}
        style={{ color: block.color || undefined }}
      >
        {block.lines.map((lineObj, i) => {
          const isObject = typeof lineObj === 'object' && lineObj !== null;
          const appearAt = isObject ? lineObj.appearAt : null;
          const fontStyle = isObject ? lineObj.fontStyle || 'serif' : 'serif';
          const lineColor = isObject ? lineObj.color : undefined;
          const parts = isObject ? lineObj.parts : null;
          const plainText = isObject ? lineObj.text : lineObj;

          const isVisible =
            showAllWithoutAudio ||
            typeof appearAt !== 'number' ||
            currentTime >= appearAt - 0.08;
          const isActive = !isDedication && isVisible && i === activeLineIdx;

          const lineClasses = [
            'lyric-line',
            `lyric-line--font-${fontStyle}`,
            isVisible ? 'is-visible' : 'is-upcoming',
            isActive ? 'is-active' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <p
              key={i}
              className={lineClasses}
              style={{ color: lineColor || undefined }}
              aria-hidden={!isVisible}
            >
              {Array.isArray(parts)
                ? parts.map((part, pIdx) => <LyricPart key={pIdx} part={part} />)
                : plainText}
            </p>
          );
        })}
      </div>
    );
  }

  const {
    text,
    variant = 'body',
    size = 'md',
    weight = 'normal',
    rotate = 0,
    color,
    align = 'center',
  } = block;

  const classes = [
    'text-block',
    `text-block--${variant}`,
    `text-block--size-${size}`,
    `text-block--weight-${weight}`,
  ].join(' ');

  return (
    <p
      className={classes}
      style={{
        '--tb-rotate': `${rotate}deg`,
        textAlign: align,
        color: color || undefined,
      }}
    >
      {text}
    </p>
  );
}

function LyricPart({ part }) {
  if (!part.emphasis) {
    return <>{part.text}</>;
  }

  return (
    <span
      className={`lyric-word lyric-word--${part.emphasis}`}
      style={{
        color: part.color || undefined,
        backgroundColor: part.highlightBg || undefined,
      }}
    >
      {part.text}
    </span>
  );
}
