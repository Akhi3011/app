// =========================================================================
// TECHBUILDERZ — DESIGN TOKENS
// Single source of truth shared between Tailwind, motion presets, and Three.js.
// =========================================================================

export const colors = {
  espresso: '#1A120B',
  mocha:    '#3C2A21',
  latte:    '#D5CEA3',
  cream:    '#FFF8EA',
  scale: {
    50:  '#FFF8EA',
    100: '#F5EFD9',
    200: '#E8DFC2',
    300: '#D5CEA3',
    400: '#B6A878',
    500: '#8C7A52',
    600: '#5E4A33',
    700: '#3C2A21',
    800: '#27190F',
    900: '#1A120B',
    950: '#0E0905',
  },
};

export const typography = {
  display: { family: 'Playfair Display, serif', weights: [400, 500, 600, 700] },
  body:    { family: 'Inter, sans-serif',       weights: [300, 400, 500, 600, 700] },
  scale: {
    'display-xl': 'clamp(4rem, 11vw, 12rem)',
    'display-lg': 'clamp(3rem, 7.5vw, 7.5rem)',
    'display':    'clamp(2.25rem, 5vw, 4.5rem)',
    'heading':    'clamp(1.75rem, 3vw, 2.75rem)',
    'subheading': 'clamp(1.125rem, 1.6vw, 1.5rem)',
    'body-lg':    'clamp(1.0625rem, 1.15vw, 1.25rem)',
    'body':       '1rem',
    'caption':    '0.8125rem',
    'eyebrow':    '0.6875rem',
  },
};

export const spacing = {
  base: 8,
  gutter: '1.5rem',
  section:   'clamp(5rem, 10vw, 10rem)',
  editorial: 'clamp(7rem, 14vw, 14rem)',
};

export const elevation = {
  soft:     '0 1px 2px rgba(26,18,11,.06), 0 4px 12px rgba(26,18,11,.04)',
  elevated: '0 4px 12px rgba(26,18,11,.08), 0 24px 48px -12px rgba(26,18,11,.18)',
  lifted:   '0 8px 24px rgba(26,18,11,.12), 0 32px 80px -16px rgba(26,18,11,.32)',
};

export const easing = {
  luxury:  [0.65, 0.05, 0.36, 1],
  silk:    [0.22, 1, 0.36, 1],
  cinema:  [0.83, 0, 0.17, 1],
  porsche: [0.6, 0.01, 0, 1],
  apple:   [0.16, 1, 0.3, 1],
  // CSS strings
  cssLuxury:  'cubic-bezier(0.65, 0.05, 0.36, 1)',
  cssSilk:    'cubic-bezier(0.22, 1, 0.36, 1)',
  cssCinema:  'cubic-bezier(0.83, 0, 0.17, 1)',
  cssPorsche: 'cubic-bezier(0.6, 0.01, 0, 1)',
  cssApple:   'cubic-bezier(0.16, 1, 0.3, 1)',
};

export const duration = {
  instant: 0.12,
  fast:    0.24,
  base:    0.4,
  slow:    0.7,
  cinema:  1.2,
  epic:    1.8,
};

export const z = {
  base: 0,
  raised: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  vignette: 50,
  grain: 60,
  cursor: 70,
  loader: 80,
};

const tokens = { colors, typography, spacing, elevation, easing, duration, z };
export default tokens;
