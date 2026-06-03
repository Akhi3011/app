// =========================================================================
// TECHBUILDERZ — FRAMER MOTION PRESETS
// Every animation in the experience uses one of these tokens. No ad-hoc values.
// =========================================================================
import { easing, duration } from '@/lib/design/tokens';

export const transitions = {
  silk:    { duration: duration.base,   ease: easing.silk },
  luxury:  { duration: duration.slow,   ease: easing.luxury },
  cinema:  { duration: duration.cinema, ease: easing.cinema },
  porsche: { duration: duration.base,   ease: easing.porsche },
  apple:   { duration: duration.slow,   ease: easing.apple },
  springSoft: { type: 'spring', stiffness: 120, damping: 18, mass: 0.6 },
  springFirm: { type: 'spring', stiffness: 260, damping: 24, mass: 0.8 },
};

export const fadeUp = {
  initial: { opacity: 0, y: 32, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0,  filter: 'blur(0px)' },
  transition: transitions.luxury,
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: transitions.silk,
};

export const fadeDown = {
  initial: { opacity: 0, y: -24 },
  animate: { opacity: 1, y: 0 },
  transition: transitions.luxury,
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  transition: transitions.apple,
};

export const slideInLeft = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 },
  transition: transitions.luxury,
};

export const slideInRight = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  transition: transitions.luxury,
};

export const blurReveal = {
  initial: { opacity: 0, filter: 'blur(24px)', scale: 1.05 },
  animate: { opacity: 1, filter: 'blur(0px)',  scale: 1 },
  transition: { duration: duration.cinema, ease: easing.cinema },
};

export const stagger = (delayChildren = 0.08, staggerChildren = 0.06) => ({
  initial: {},
  animate: { transition: { delayChildren, staggerChildren } },
});

// Character reveal — used by CharacterRevealText
export const charReveal = {
  initial: { y: '110%', opacity: 0 },
  animate: { y: '0%',  opacity: 1 },
  transition: transitions.luxury,
};

// Page transitions
export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -12 },
  transition: transitions.apple,
};

// Hover micro-interactions
export const magnetHover = { transition: transitions.springSoft };
export const tiltHover   = { transition: { duration: 0.25, ease: easing.silk } };

// Viewport defaults for scroll-reveal
export const viewportOnce = { once: true, amount: 0.35 };

const motionPresets = {
  transitions, fadeUp, fadeIn, fadeDown, scaleIn, slideInLeft, slideInRight,
  blurReveal, stagger, charReveal, pageTransition, magnetHover, tiltHover, viewportOnce,
};
export default motionPresets;
