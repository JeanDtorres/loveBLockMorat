import React, { useEffect, useState } from 'react';

/**
 * Área protagonista de Hello Kitty por página.
 * - Mantiene movimiento orgánico continuo (flotación/balanceo suave).
 * - Dispara un gesto corto y tierno (`pulseKey`) al cambiar de hoja o al aparecer
 *   una nueva línea de la canción.
 * - Anima los detalles alrededor (corazones, destellos y moñito) con ritmos distintos.
 */
export function CharacterStage({ character, pageId, pulseKey = 0 }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [character?.imageSrc, pageId]);

  if (!character) return null;

  const animClass =
    character.animation && character.animation !== 'none'
      ? `illus-anim--${character.animation}`
      : 'illus-anim--float';

  const showCustomImage = Boolean(character.imageSrc) && !imgFailed;

  return (
    <figure className="page-illustration character-stage">
      <div className={`page-illustration__frame character-stage__frame ${animClass}`}>
        <div key={pulseKey} className="character-stage__gesture">
          {showCustomImage ? (
            <img
              src={character.imageSrc}
              alt={character.alt || 'Hello Kitty'}
              className="page-illustration__img"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <HelloKittySvg
              pose={character.characterPose}
              expression={character.expression}
              alt={character.alt}
            />
          )}
        </div>
      </div>
    </figure>
  );
}

function KittyFace({
  cx = 110,
  cy = 78,
  bowColor = '#E84A6F',
  expression = 'default',
  glasses = false,
}) {
  return (
    <g className="kitty-head-bob" transform={`translate(${cx}, ${cy})`}>
      {/* Orejitas redondeadas */}
      <path
        d="M-36 -16C-40 -36 -33 -46 -18 -34Z"
        fill="#FFFFFF"
        stroke="#4A2B33"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M36 -16C40 -36 33 -46 18 -34Z"
        fill="#FFFFFF"
        stroke="#4A2B33"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Cabecita ovalada */}
      <ellipse cx="0" cy="0" rx="44" ry="34" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.6" />

      {/* Mejillas rosadas */}
      <ellipse cx="-25" cy="9" rx="6.4" ry="3.6" fill="#FF9EB5" fillOpacity="0.62" />
      <ellipse cx="25" cy="9" rx="6.4" ry="3.6" fill="#FF9EB5" fillOpacity="0.62" />

      {/* Ojitos */}
      {renderEyes(expression)}

      {/* Lentes opcionales de lectura */}
      {glasses && (
        <g stroke="#7A4C58" strokeWidth="2" fill="none">
          <circle cx="-17" cy="2" r="9.5" fill="#FFFDF9" fillOpacity="0.22" />
          <circle cx="17" cy="2" r="9.5" fill="#FFFDF9" fillOpacity="0.22" />
          <path d="M-7.5 2H7.5" />
        </g>
      )}

      {/* Naricita amarilla */}
      <ellipse cx="0" cy="8" rx="4.6" ry="3.3" fill="#FFD447" stroke="#4A2B33" strokeWidth="1.6" />

      {/* Bigotitos */}
      <path d="M-31 1L-48 -2M-32 7L-50 7M-31 13L-48 16" stroke="#4A2B33" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31 1L48 -2M32 7L50 7M31 13L48 16" stroke="#4A2B33" strokeWidth="2.2" strokeLinecap="round" />

      {/* Moñito clásico con movimiento sutil */}
      <g transform="translate(26, -27) rotate(18)">
        <g className="kitty-bow-wiggle">
          <path
            d="M-3 0C-9 -9 -18 -8 -18 0C-18 8 -9 9 -3 2Z"
            fill={bowColor}
            stroke="#4A2B33"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M3 0C9 -9 18 -8 18 0C18 8 9 9 3 2Z"
            fill={bowColor}
            stroke="#4A2B33"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="1" r="5" fill={bowColor} stroke="#4A2B33" strokeWidth="2.2" />
          <circle cx="-1.5" cy="-0.5" r="1.4" fill="#FFF" fillOpacity="0.65" />
        </g>
      </g>
    </g>
  );
}

function renderEyes(expression) {
  switch (expression) {
    case 'peaceful-sleep':
      return (
        <>
          <path d="M-21 1C-19 4.5 -14 4.5 -12 1" stroke="#4A2B33" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M12 1C14 4.5 19 4.5 21 1" stroke="#4A2B33" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      );
    case 'singing-joy':
    case 'dreamy-smile':
      return (
        <>
          <path d="M-21 3C-19 -1.5 -14 -1.5 -12 3" stroke="#4A2B33" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M12 3C14 -1.5 19 -1.5 21 3" stroke="#4A2B33" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </>
      );
    case 'sparkling-eyes':
      return (
        <>
          <ellipse cx="-17" cy="2" rx="3.7" ry="4.7" fill="#4A2B33" />
          <circle cx="-18.2" cy="0.3" r="1.4" fill="#FFF" />
          <ellipse cx="17" cy="2" rx="3.7" ry="4.7" fill="#4A2B33" />
          <circle cx="15.8" cy="0.3" r="1.4" fill="#FFF" />
        </>
      );
    case 'cozy-blush':
    default:
      return (
        <>
          <ellipse cx="-17" cy="2" rx="3.1" ry="4.2" fill="#4A2B33" />
          <ellipse cx="17" cy="2" rx="3.1" ry="4.2" fill="#4A2B33" />
        </>
      );
  }
}

function HelloKittySvg({ pose, expression, alt }) {
  switch (pose) {
    /* Página 1: sorpresa / emoción al verle */
    case 'first-sight-wonder':
      return (
        <svg viewBox="0 0 220 185" role="img" aria-label={alt || 'Hello Kitty emocionada'}>
          <ellipse cx="110" cy="166" rx="58" ry="9" fill="#F4A5BA" fillOpacity="0.28" />
          <path
            d="M84 114H136L144 155C144 159 140 162 135 162H85C80 162 76 159 76 155L84 114Z"
            fill="#FFA8C0"
            stroke="#4A2B33"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse cx="98" cy="126" rx="9" ry="7" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <ellipse cx="122" cy="126" rx="9" ry="7" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <path
            className="kitty-detail-heart"
            d="M110 148C110 148 100 141.5 100 135.5C100 132.5 102.3 130.2 105.2 130.2C107.2 130.2 109 131.3 110 133C111 131.3 112.8 130.2 114.8 130.2C117.7 130.2 120 132.5 120 135.5C120 141.5 110 148 110 148Z"
            fill="#E84A6F"
          />
          <KittyFace cx={110} cy={78} expression={expression} bowColor="#E84A6F" />
          <path
            className="kitty-detail-float-a"
            d="M46 66C46 66 37 60.5 37 54.5C37 51.5 39.3 49.2 42 49.2C43.8 49.2 45.2 50.2 46 51.6C46.8 50.2 48.2 49.2 50 49.2C52.7 49.2 55 51.5 55 54.5C55 60.5 46 66 46 66Z"
            fill="#FF7D9E"
          />
          <path
            className="kitty-detail-twinkle"
            d="M174 52L176.5 58L182.5 60.5L176.5 63L174 69L171.5 63L165.5 60.5L171.5 58L174 52Z"
            fill="#FFD15C"
          />
        </svg>
      );

    /* Página 2: escribiendo sin pensar */
    case 'writing-notes':
      return (
        <svg viewBox="0 0 220 185" role="img" aria-label={alt || 'Hello Kitty escribiendo'}>
          <ellipse cx="110" cy="166" rx="64" ry="9" fill="#B5C8EE" fillOpacity="0.3" />
          <path
            d="M84 112H136L143 154C143 158 139 161 134 161H86C81 161 77 158 77 154L84 112Z"
            fill="#9FC2FF"
            stroke="#4A2B33"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="78" y="126" width="54" height="36" rx="6" transform="rotate(-5 105 144)" fill="#FFFDF9" stroke="#6E82B5" strokeWidth="2.2" />
          <path d="M88 137H116M89 144H118M90 151H108" stroke="#B7C6E8" strokeWidth="2" strokeLinecap="round" />
          <g className="kitty-detail-float-b" transform="translate(132, 114) rotate(28)">
            <rect x="0" y="0" width="8" height="30" rx="3" fill="#FFD452" stroke="#4A2B33" strokeWidth="2" />
            <path d="M0 30L4 38L8 30Z" fill="#FFE8D6" stroke="#4A2B33" strokeWidth="1.6" />
          </g>
          <ellipse cx="80" cy="134" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <ellipse cx="136" cy="132" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <KittyFace cx={110} cy={76} expression={expression} bowColor="#FF7597" />
          <path
            className="kitty-detail-twinkle"
            d="M44 54L46 59L51 61L46 63L44 68L42 63L37 61L42 59L44 54Z"
            fill="#FFD15C"
          />
        </svg>
      );

    /* Página 3: leyendo lentamente */
    case 'reading-slowly':
      return (
        <svg viewBox="0 0 220 185" role="img" aria-label={alt || 'Hello Kitty leyendo un libro'}>
          <ellipse cx="110" cy="166" rx="62" ry="9" fill="#E6BFA8" fillOpacity="0.28" />
          <path
            d="M84 114H136L143 155C143 159 139 162 134 162H86C81 162 77 159 77 155L84 114Z"
            fill="#FFC6A8"
            stroke="#4A2B33"
            strokeWidth="2.5"
          />
          <path
            d="M70 124C86 120 100 122 110 128C120 122 134 120 150 124V156C134 152 120 154 110 160C100 154 86 152 70 156V124Z"
            fill="#FFFDF9"
            stroke="#8C5B53"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M110 128V160" stroke="#D9A79C" strokeWidth="2" />
          <path d="M79 134H99M79 142H97M121 134H141M121 142H138" stroke="#E4B8AC" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="72" cy="142" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <ellipse cx="148" cy="142" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <KittyFace cx={110} cy={78} expression={expression} bowColor="#E84A6F" glasses />
          <path
            className="kitty-detail-float-a"
            d="M174 68C174 68 167 63.5 167 59C167 56.8 168.7 55 170.8 55C172.2 55 173.3 55.8 174 56.8C174.7 55.8 175.8 55 177.2 55C179.3 55 181 56.8 181 59C181 63.5 174 68 174 68Z"
            fill="#F493A8"
          />
        </svg>
      );

    /* Página 4: ilusión / buen presentimiento */
    case 'good-feeling':
      return (
        <svg viewBox="0 0 220 185" role="img" aria-label={alt || 'Hello Kitty con ilusión'}>
          <ellipse cx="110" cy="166" rx="58" ry="9" fill="#F4A5BA" fillOpacity="0.3" />
          <path
            d="M84 114H136L146 156C146 160 142 162 136 162H84C78 162 74 160 74 156L84 114Z"
            fill="#FF7D9E"
            stroke="#4A2B33"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            className="kitty-detail-heart"
            d="M110 154C110 154 88 140 88 125C88 117.5 94 112 101 112C105.2 112 108.4 114.2 110 117.3C111.6 114.2 114.8 112 119 112C126 112 132 117.5 132 125C132 140 110 154 110 154Z"
            fill="#FFE082"
            stroke="#4A2B33"
            strokeWidth="2.2"
          />
          <ellipse cx="86" cy="130" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <ellipse cx="134" cy="130" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <KittyFace cx={110} cy={76} expression={expression} bowColor="#E84A6F" />
          <path
            className="kitty-detail-twinkle"
            d="M46 56L48.5 62L54.5 64.5L48.5 67L46 73L43.5 67L37.5 64.5L43.5 62L46 56Z"
            fill="#FFD15C"
          />
          <path
            className="kitty-detail-float-b"
            d="M174 58L176 63L181 65L176 67L174 72L172 67L167 65L172 63L174 58Z"
            fill="#FFD15C"
          />
        </svg>
      );

    /* Página 5: íntimo / nostálgico */
    case 'nostalgic-letter':
      return (
        <svg viewBox="0 0 220 185" role="img" aria-label={alt || 'Hello Kitty sosteniendo una carta'}>
          <ellipse cx="110" cy="166" rx="58" ry="9" fill="#C7B2E8" fillOpacity="0.28" />
          <path
            d="M84 114H136L143 155C143 159 139 162 134 162H86C81 162 77 159 77 155L84 114Z"
            fill="#CBB4F5"
            stroke="#4A2B33"
            strokeWidth="2.5"
          />
          <rect x="82" y="122" width="56" height="36" rx="6" fill="#FFFDF9" stroke="#7A5A9E" strokeWidth="2.2" />
          <path d="M84 124L110 142L136 124" stroke="#A788CE" strokeWidth="2" fill="none" strokeLinejoin="round" />
          <path
            className="kitty-detail-heart"
            d="M110 147C110 147 104 143 104 139.5C104 137.8 105.4 136.5 107 136.5C108.2 136.5 109.4 137.2 110 138.2C110.6 137.2 111.8 136.5 113 136.5C114.6 136.5 116 137.8 116 139.5C116 143 110 147 110 147Z"
            fill="#E84A6F"
          />
          <ellipse cx="80" cy="136" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <ellipse cx="140" cy="136" rx="8.5" ry="6.5" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <KittyFace cx={110} cy={78} expression={expression} bowColor="#E85A82" />
          <path
            className="kitty-detail-twinkle"
            d="M46 56L48 61L53 63L48 65L46 70L44 65L39 63L44 61L46 56Z"
            fill="#CFA6F7"
          />
        </svg>
      );

    /* Página de cierre: descansando dulcemente */
    case 'sleeping-bow':
      return (
        <svg viewBox="0 0 220 185" role="img" aria-label={alt || 'Hello Kitty descansando'}>
          <ellipse cx="110" cy="166" rx="68" ry="9" fill="#E89CB1" fillOpacity="0.3" />
          <rect x="46" y="122" width="128" height="32" rx="9" fill="#FFCCE0" stroke="#4A2B33" strokeWidth="2.5" />
          <rect x="53" y="131" width="114" height="14" rx="4" fill="#FFFDF9" />
          <path d="M144 154V170L150 164L156 170V154H144Z" fill="#E84A6F" />
          <ellipse cx="112" cy="112" rx="42" ry="18" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.5" />
          <ellipse cx="86" cy="122" rx="10" ry="6" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <ellipse cx="122" cy="122" rx="10" ry="6" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.3" />
          <KittyFace cx={106} cy={84} expression="peaceful-sleep" bowColor="#E84A6F" />
          <path
            className="kitty-detail-float-a"
            d="M166 56C166 56 158 51 158 45.5C158 42.8 160.1 40.8 162.6 40.8C164.2 40.8 165.4 41.7 166 42.9C166.6 41.7 167.8 40.8 169.4 40.8C171.9 40.8 174 42.8 174 45.5C174 51 166 56 166 56Z"
            fill="#F06A8A"
          />
          <path
            className="kitty-detail-twinkle"
            d="M48 64L50 69L55 71L50 73L48 78L46 73L41 71L46 69L48 64Z"
            fill="#FFD15C"
          />
        </svg>
      );

    /* Portada: bienvenida */
    case 'bow-welcome':
    default:
      return (
        <svg viewBox="0 0 220 185" role="img" aria-label={alt || 'Hello Kitty saludando'}>
          <ellipse cx="110" cy="166" rx="58" ry="9" fill="#F4A5BA" fillOpacity="0.3" />
          <path
            d="M84 114H136L144 155C144 159 140 162 135 162H85C80 162 76 159 76 155L84 114Z"
            fill="#5682D9"
            stroke="#4A2B33"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="92" y="114" width="36" height="14" rx="4" fill="#FFF07C" stroke="#4A2B33" strokeWidth="2" />
          <circle cx="96" cy="125" r="3" fill="#FFD447" stroke="#4A2B33" strokeWidth="1.5" />
          <circle cx="124" cy="125" r="3" fill="#FFD447" stroke="#4A2B33" strokeWidth="1.5" />
          <ellipse cx="70" cy="114" rx="9" ry="7" transform="rotate(-30 70 114)" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.4" />
          <ellipse cx="146" cy="130" rx="9" ry="7" fill="#FFFFFF" stroke="#4A2B33" strokeWidth="2.4" />
          <KittyFace cx={110} cy={78} expression={expression} bowColor="#E84A6F" />
          <path
            className="kitty-detail-twinkle"
            d="M44 62L46.5 68L52.5 70.5L46.5 73L44 79L41.5 73L35.5 70.5L41.5 68L44 62Z"
            fill="#FFD15C"
          />
          <circle className="kitty-detail-float-b" cx="176" cy="54" r="4" fill="#FF8DA8" />
        </svg>
      );
  }
}
