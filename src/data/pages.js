/**
 * ============================================================================
 *  LIBRITO VIRTUAL · "APRENDER A QUERERTE" (MORAT) · TEMÁTICA HELLO KITTY
 * ============================================================================
 *  - Audio principal: `/audio/Morat_prender_A_Quererte.mp3`
 *  - Inicio de la voz (saltando intro instrumental): `initialStartSec: 10` (0:10)
 *  - Cada línea dentro de `lyricsLines[0].lines` define su `appearAt` exacto en
 *    segundos para ajustar cualquier décima de segundo fácilmente.
 * ============================================================================
 */

export const BOOK_CONFIG = {
  title: 'Aprender a quererte',
  openButtonLabel: 'Abrir y escuchar',
  restartLabel: 'Volver a leer',
  spineColor: '#F497AE',
  ribbonColor: '#E84A6F',
};

export const AUDIO_CONFIG = {
  src: '/audio/Morat_prender_A_Quererte.mp3',
  trackTitle: 'Aprender a quererte',
  // Segundo exacto donde entra la voz (salta la intro instrumental 0:00 -> 0:10)
  initialStartSec: 10,
  fadeOutSec: 0.7,
  loopByDefault: false,
  syncWithPageByDefault: true,
};

export const PAGES = [
  // =========================================================================
  // PORTADA
  // =========================================================================
  {
    id: 'cover',
    pageNumber: 0,
    type: 'cover',
    startSec: 10,
    endSec: null,
    freeRun: false,
    palette: {
      accent: '#E84A6F',
      textColor: '#4D2B36',
    },
    bgStyle: {
      background: 'linear-gradient(155deg, #FFF7FA 0%, #FFE4EE 58%, #FFD4E4 100%)',
      pattern: 'gingham',
    },
    character: {
      characterPose: 'bow-welcome',
      expression: 'happy-wave',
      imageSrc: '',
      alt: 'Hello Kitty saludando con su moño rojo',
      animation: 'float',
    },
    lyricsLines: [
      {
        text: 'Aprender a quererte',
        variant: 'title',
        size: 'xl',
        weight: 'bold',
        color: '#4D2B36',
      },
    ],
    stickers: [
      { kind: 'tape', x: '15%', y: '7%', size: 54, rotate: -18, color: '#FFBACB' },
      { kind: 'tape', x: '84%', y: '10%', size: 52, rotate: 20, color: '#FFE18D' },
      { kind: 'bow', x: '83%', y: '32%', size: 26, rotate: 12, color: '#E84A6F', floatDelay: 0.3 },
      { kind: 'sparkle', x: '18%', y: '76%', size: 20, rotate: 8, color: '#F7B948', floatDelay: 0.8 },
    ],
  },

  // =========================================================================
  // PÁGINA 1 (0:10 - 0:28)
  // =========================================================================
  {
    id: 'page-1',
    pageNumber: 1,
    type: 'content',
    startSec: 10,
    endSec: 28,
    freeRun: false,
    palette: {
      accent: '#D63864',
      textColor: '#4A2633',
    },
    bgStyle: {
      background: 'linear-gradient(165deg, #FFFDF9 0%, #FFF0F5 100%)',
      pattern: 'dots',
    },
    character: {
      characterPose: 'first-sight-wonder',
      expression: 'sparkling-eyes',
      imageSrc: '',
      alt: 'Hello Kitty emocionada y sorprendida con el corazón latiendo',
      animation: 'breathe',
    },
    lyricsLines: [
      {
        variant: 'lyric',
        color: '#4A2633',
        lines: [
          {
            appearAt: 10.0,
            fontStyle: 'serif',
            parts: [
              { text: 'Cuando te vi sentí ' },
              { text: 'algo raro', emphasis: 'strong', color: '#C82D57', highlightBg: '#FFE0EA' },
              { text: ' por dentro' },
            ],
          },
          {
            appearAt: 15.5,
            fontStyle: 'soft',
            parts: [
              { text: 'Una mezcla de ' },
              { text: 'miedo', emphasis: 'italic-accent', color: '#8A3B63' },
              { text: ' con ' },
              { text: 'locura', emphasis: 'strong', color: '#D65A64', highlightBg: '#FFE8DD' },
            ],
          },
          {
            appearAt: 20.5,
            fontStyle: 'serif',
            parts: [
              { text: 'Y tu mirada, me juro que si te pierdo' },
            ],
          },
          {
            appearAt: 25.0,
            fontStyle: 'script',
            color: '#A9244B',
            parts: [
              { text: 'Habré perdido la más grande ' },
              { text: 'fortuna.', emphasis: 'gold', color: '#A66A14', highlightBg: '#FFF0C2' },
            ],
          },
        ],
      },
    ],
    stickers: [
      { kind: 'heart', x: '16%', y: '18%', size: 20, rotate: -12, color: '#F48CA4', floatDelay: 0.2 },
      { kind: 'sparkle', x: '84%', y: '22%', size: 18, rotate: 10, color: '#F7B948', floatDelay: 0.7 },
    ],
  },

  // =========================================================================
  // PÁGINA 2 (0:28 - 0:45)
  // =========================================================================
  {
    id: 'page-2',
    pageNumber: 2,
    type: 'content',
    startSec: 28,
    endSec: 45,
    freeRun: false,
    palette: {
      accent: '#4E6EC2',
      textColor: '#2B3759',
    },
    bgStyle: {
      background: 'linear-gradient(160deg, #F6FAFF 0%, #E8F1FF 65%, #FCECF4 100%)',
      pattern: 'clouds',
    },
    character: {
      characterPose: 'writing-notes',
      expression: 'dreamy-smile',
      imageSrc: '',
      alt: 'Hello Kitty escribiendo sin pensar en una hojita de cuaderno',
      animation: 'float',
    },
    lyricsLines: [
      {
        variant: 'lyric',
        color: '#2B3759',
        lines: [
          {
            appearAt: 29.5,
            fontStyle: 'serif',
            parts: [
              { text: 'No sé nada de tu ' },
              { text: 'historia', emphasis: 'italic-accent', color: '#4563B8' },
            ],
          },
          {
            appearAt: 34.5,
            fontStyle: 'soft',
            parts: [
              { text: 'Ni de tu filosofía' },
            ],
          },
          {
            appearAt: 39.0,
            fontStyle: 'script',
            color: '#7A3D6B',
            parts: [
              { text: 'Hoy te escribo ' },
              { text: 'sin pensar', emphasis: 'strong', color: '#B8336A', highlightBg: '#FFE2EE' },
            ],
          },
          {
            appearAt: 42.5,
            fontStyle: 'script',
            color: '#4563B8',
            parts: [
              { text: 'Y sin ortografía.' },
            ],
          },
        ],
      },
    ],
    stickers: [
      { kind: 'star', x: '18%', y: '18%', size: 20, rotate: -12, color: '#FFD15C', floatDelay: 0.3 },
      { kind: 'bow', x: '83%', y: '20%', size: 22, rotate: 14, color: '#F07195', floatDelay: 0.8 },
    ],
  },

  // =========================================================================
  // PÁGINA 3 (0:45 - 1:03)
  // =========================================================================
  {
    id: 'page-3',
    pageNumber: 3,
    type: 'content',
    startSec: 45,
    endSec: 63,
    freeRun: false,
    palette: {
      accent: '#C9546E',
      textColor: '#4A2E2B',
    },
    bgStyle: {
      background: 'linear-gradient(160deg, #FFFBF2 0%, #FFF0DF 58%, #FFE7EE 100%)',
      pattern: 'stripes',
    },
    character: {
      characterPose: 'reading-slowly',
      expression: 'default',
      imageSrc: '',
      alt: 'Hello Kitty leyendo un libro con calma y dedicación',
      animation: 'sway',
    },
    lyricsLines: [
      {
        variant: 'lyric',
        color: '#4A2E2B',
        lines: [
          {
            appearAt: 46.5,
            fontStyle: 'script',
            color: '#C2385B',
            parts: [
              { text: 'Para ' },
              { text: 'aprender a quererte', emphasis: 'strong', color: '#B3244A', highlightBg: '#FFDCE6' },
            ],
          },
          {
            appearAt: 51.0,
            fontStyle: 'serif',
            parts: [
              { text: 'Voy a estudiar cómo se cumplen tus ' },
              { text: 'sueños', emphasis: 'gold', color: '#A86E18', highlightBg: '#FFF0C6' },
            ],
          },
          {
            appearAt: 56.0,
            fontStyle: 'soft',
            parts: [
              { text: 'Voy a leerte siempre ' },
              { text: 'muy lentamente', emphasis: 'italic-accent', color: '#C4535D' },
            ],
          },
          {
            appearAt: 60.0,
            fontStyle: 'script',
            color: '#7A3550',
            parts: [
              { text: 'Quiero entenderte.' },
            ],
          },
        ],
      },
    ],
    stickers: [
      { kind: 'sparkle', x: '84%', y: '22%', size: 20, rotate: 12, color: '#F5B841', floatDelay: 0.5 },
      { kind: 'tape', x: '50%', y: '6%', size: 54, rotate: -2, color: '#FFD2DC' },
    ],
  },

  // =========================================================================
  // PÁGINA 4 (1:03 - 1:23)
  // =========================================================================
  {
    id: 'page-4',
    pageNumber: 4,
    type: 'content',
    startSec: 63,
    endSec: 83,
    freeRun: false,
    palette: {
      accent: '#D93860',
      textColor: '#48202D',
    },
    bgStyle: {
      background: 'linear-gradient(155deg, #FFF4F8 0%, #FFE0EB 55%, #FFF4D9 100%)',
      pattern: 'hearts',
    },
    character: {
      characterPose: 'good-feeling',
      expression: 'singing-joy',
      imageSrc: '',
      alt: 'Hello Kitty ilusionada abrazando un corazón cálido',
      animation: 'pop',
    },
    lyricsLines: [
      {
        variant: 'lyric',
        color: '#48202D',
        lines: [
          {
            appearAt: 64.5,
            fontStyle: 'serif',
            parts: [
              { text: 'Cuando te vi, tuve un ' },
              { text: 'buen presentimiento', emphasis: 'strong', color: '#C42854', highlightBg: '#FFD9E6' },
            ],
          },
          {
            appearAt: 70.5,
            fontStyle: 'soft',
            parts: [
              { text: 'De esos que llegan ' },
              { text: 'una vez en la vida', emphasis: 'gold', color: '#A36814', highlightBg: '#FFF0C2' },
            ],
          },
          {
            appearAt: 75.5,
            fontStyle: 'serif',
            parts: [
              { text: 'Quiero tenerte aunque sea solo un momento' },
            ],
          },
          {
            appearAt: 80.0,
            fontStyle: 'script',
            color: '#B82B54',
            parts: [
              { text: 'Y si me dejas, tal vez ' },
              { text: 'todos los días.', emphasis: 'italic-accent', color: '#9C1F45' },
            ],
          },
        ],
      },
    ],
    stickers: [
      { kind: 'heart', x: '16%', y: '18%', size: 22, rotate: -14, color: '#E84A6F', floatDelay: 0.1 },
      { kind: 'star', x: '84%', y: '78%', size: 20, rotate: 16, color: '#F5BA42', floatDelay: 0.5 },
    ],
  },

  // =========================================================================
  // PÁGINA 5 (1:23 a 1:43 — avanza automáticamente al cierre en el seg 103)
  // =========================================================================
  {
    id: 'page-5',
    pageNumber: 5,
    type: 'content',
    startSec: 83,
    endSec: 103,
    freeRun: false,
    palette: {
      accent: '#8252AE',
      textColor: '#3A284F',
    },
    bgStyle: {
      background: 'linear-gradient(160deg, #FAF6FF 0%, #EFE6FF 58%, #FFEBF2 100%)',
      pattern: 'stars',
    },
    character: {
      characterPose: 'nostalgic-letter',
      expression: 'cozy-blush',
      imageSrc: '',
      alt: 'Hello Kitty sosteniendo una cartita íntima con sello de corazón',
      animation: 'float',
    },
    lyricsLines: [
      {
        variant: 'lyric',
        color: '#3A284F',
        lines: [
          {
            appearAt: 84.5,
            fontStyle: 'serif',
            parts: [
              { text: 'No sé nada de tu ' },
              { text: 'historia', emphasis: 'italic-accent', color: '#7842A8' },
            ],
          },
          {
            appearAt: 89.5,
            fontStyle: 'soft',
            parts: [
              { text: 'Ni de tu filosofía' },
            ],
          },
          {
            appearAt: 94.0,
            fontStyle: 'script',
            color: '#9C3B74',
            parts: [
              { text: 'Hoy te escribo ' },
              { text: 'sin pensar', emphasis: 'strong', color: '#A82E6B', highlightBg: '#FBDCEC' },
            ],
          },
          {
            appearAt: 98.0,
            fontStyle: 'script',
            color: '#6D3D9B',
            parts: [
              { text: 'Y sin ortografía' },
            ],
          },
        ],
      },
    ],
    stickers: [
      { kind: 'sparkle', x: '17%', y: '20%', size: 19, rotate: 8, color: '#B58CE0', floatDelay: 0.2 },
      { kind: 'heart', x: '83%', y: '22%', size: 19, rotate: 12, color: '#EC7E9B', floatDelay: 0.7 },
    ],
  },

  // =========================================================================
  // PÁGINA FINAL / CIERRE (música libre + dedicatoria para Adriana)
  // =========================================================================
  {
    id: 'closing',
    pageNumber: 6,
    type: 'closing',
    startSec: null,
    endSec: null,
    freeRun: true,
    palette: {
      accent: '#E84A6F',
      textColor: '#4D2B36',
    },
    bgStyle: {
      background: 'linear-gradient(160deg, #FFF7FA 0%, #FFE4EE 62%, #FFDAE5 100%)',
      pattern: 'gingham',
    },
    character: {
      characterPose: 'sleeping-bow',
      expression: 'peaceful-sleep',
      imageSrc: '',
      alt: 'Hello Kitty descansando sobre el librito cerrado',
      animation: 'breathe',
    },
    // Edita aquí el mensaje personalizado y la firma de la página final
    lyricsLines: [
      {
        variant: 'dedication',
        color: '#4D2B36',
        lines: [
          {
            fontStyle: 'script',
            color: '#B82E52',
            parts: [
              { text: 'Adriana', emphasis: 'strong', color: '#A9244B', highlightBg: '#FFE0EA' },
              { text: ', hoy empiezo a escribir sin prisa ni suerte,' },
            ],
          },
          {
            fontStyle: 'serif',
            color: '#4D2B36',
            parts: [
              { text: 'porque lo único que quiero es ' },
              { text: 'aprender a quererte.', emphasis: 'italic-accent', color: '#C82D57' },
            ],
          },
        ],
      },
    ],
    footerSignature: 'Coautor: J.T.',
    stickers: [
      { kind: 'bow', x: '17%', y: '18%', size: 24, rotate: -14, color: '#E84A6F', floatDelay: 0.2 },
      { kind: 'star', x: '83%', y: '18%', size: 20, rotate: 14, color: '#F5BE49', floatDelay: 0.6 },
      { kind: 'heart', x: '82%', y: '78%', size: 20, rotate: 12, color: '#E84A6F', floatDelay: 0.4 },
    ],
  },
];
