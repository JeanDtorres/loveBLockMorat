import React from 'react';

/**
 * Colección de stickers decorativos kawaii (moñitos, fresas, manzanas,
 * notas musicales, corazones, estrellas, destellos y cinta washi).
 */
export function Sticker({ kind, x, y, size = 22, rotate = 0, color = '#E84A6F', floatDelay = 0 }) {
  const isTape = kind === 'tape';

  return (
    <div
      className={`sticker ${isTape ? 'sticker--tape' : 'sticker--floating'}`}
      style={{
        left: x,
        top: y,
        width: size,
        height: isTape ? size * 0.38 : size,
        color,
        '--sticker-rotate': `${rotate}deg`,
        '--sticker-delay': `${floatDelay}s`,
      }}
      aria-hidden="true"
    >
      {renderStickerSvg(kind, color)}
    </div>
  );
}

function renderStickerSvg(kind, color) {
  switch (kind) {
    case 'bow':
      return (
        <svg viewBox="0 0 36 26" fill="none">
          <path
            d="M15 13C11 6.5 4 5.5 3.5 11.5C3 17.5 10 20 15 14.5Z"
            fill={color}
            stroke="#7A2438"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M21 13C25 6.5 32 5.5 32.5 11.5C33 17.5 26 20 21 14.5Z"
            fill={color}
            stroke="#7A2438"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="13.5" r="4.2" fill={color} stroke="#7A2438" strokeWidth="1.6" />
          <circle cx="16.8" cy="12.2" r="1.2" fill="#FFF" fillOpacity="0.65" />
        </svg>
      );

    case 'strawberry':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 28C16 28 7 21.5 7 13.5C7 9.8 10.2 7.5 16 7.5C21.8 7.5 25 9.8 25 13.5C25 21.5 16 28 16 28Z"
            fill={color}
            stroke="#8B2942"
            strokeWidth="1.6"
          />
          <path
            d="M11 8C12 5 14 4 16 5.5C18 4 20 5 21 8C19 9.5 13 9.5 11 8Z"
            fill="#69B578"
            stroke="#3C7549"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="12.5" cy="14" r="1" fill="#FFE8A3" />
          <circle cx="19.5" cy="14" r="1" fill="#FFE8A3" />
          <circle cx="16" cy="18" r="1" fill="#FFE8A3" />
          <circle cx="13.5" cy="21" r="1" fill="#FFE8A3" />
          <circle cx="18.5" cy="21" r="1" fill="#FFE8A3" />
        </svg>
      );

    case 'apple':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 9.5C13.2 8 8.2 9.2 7.5 15.2C6.8 21.5 11.2 26.8 14.4 26.8C15.4 26.8 15.8 26.2 16 26.2C16.2 26.2 16.6 26.8 17.6 26.8C20.8 26.8 25.2 21.5 24.5 15.2C23.8 9.2 18.8 8 16 9.5Z"
            fill={color}
            stroke="#8B2942"
            strokeWidth="1.6"
          />
          <path d="M16 9.5C16 7 17.2 5 19.2 4.5" stroke="#7A4C38" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16.5 7.2C18.5 5 21.5 5.2 22 7.2C20.2 8.5 17.8 8.3 16.5 7.2Z" fill="#7AC283" />
          <path d="M11 13.5C10.2 14.5 10 16.2 10.4 17.5" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      );

    case 'music-note':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M12 22.5V8.5L24 6V20"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="9.5" cy="23" rx="3.8" ry="2.8" transform="rotate(-15 9.5 23)" fill={color} />
          <ellipse cx="21.5" cy="20.5" rx="3.8" ry="2.8" transform="rotate(-15 21.5 20.5)" fill={color} />
        </svg>
      );

    case 'heart':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 27.2C16 27.2 4.5 20.1 4.5 11.4C4.5 7.7 7.4 5 10.9 5C13.2 5 15.1 6.2 16 7.9C16.9 6.2 18.8 5 21.1 5C24.6 5 27.5 7.7 27.5 11.4C27.5 20.1 16 27.2 16 27.2Z"
            fill={color}
            fillOpacity="0.9"
          />
          <path
            d="M9.6 9.2C8.4 9.7 7.8 11 8 12.4"
            stroke="#FFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 3.5L19.4 11.1L27.6 12L21.4 17.5L23.2 25.6L16 21.3L8.8 25.6L10.6 17.5L4.4 12L12.6 11.1L16 3.5Z"
            fill={color}
            fillOpacity="0.92"
            stroke="#B98225"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'sparkle':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2C17 10.5 21.5 15 30 16C21.5 17 17 21.5 16 30C15 21.5 10.5 17 2 16C10.5 15 15 10.5 16 2Z"
            fill={color}
            fillOpacity="0.88"
          />
        </svg>
      );

    case 'flower':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="8.5" r="4.5" fill={color} fillOpacity="0.85" />
          <circle cx="23.2" cy="13.8" r="4.5" fill={color} fillOpacity="0.85" />
          <circle cx="20.4" cy="22.2" r="4.5" fill={color} fillOpacity="0.85" />
          <circle cx="11.6" cy="22.2" r="4.5" fill={color} fillOpacity="0.85" />
          <circle cx="8.8" cy="13.8" r="4.5" fill={color} fillOpacity="0.85" />
          <circle cx="16" cy="16" r="4.2" fill="#FFF3B0" />
        </svg>
      );

    case 'tape':
      return (
        <svg viewBox="0 0 80 28" preserveAspectRatio="none" fill="none">
          <path d="M3 2L77 1L74 14L78 26L4 27L1 14L3 2Z" fill={color} fillOpacity="0.65" />
          <path
            d="M10 7H68M12 14H66M9 21H69"
            stroke="#FFF"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
        </svg>
      );

    default:
      return null;
  }
}
