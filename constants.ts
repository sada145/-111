import { TreeConfig } from './types';

export const THEME = {
  colors: {
    emeraldDark: '#002815',
    emerald: '#005020',
    emeraldLight: '#007a3d',
    gold: '#FFD700',
    goldDark: '#B8860B',
    goldLight: '#FFF8DC',
    background: '#010a06',
  },
  bloom: {
    intensity: 2.0, // Increased intensity for more drama
    luminanceThreshold: 0.4, // Lower threshold so gold glows easier
    luminanceSmoothing: 0.9,
  }
};

export const DEFAULT_TREE_CONFIG: TreeConfig = {
  height: 13,
  radius: 4.5,
  spiralCount: 9,
  density: 220 // Significantly increased density for luxury feel
};

export const GREETING_PROMPTS = [
  "Write a short, poetic, and luxurious Christmas greeting for a VIP client of a high-end jewelry brand.",
  "Generate a sophisticated holiday wish invoking the sparkle of gold and the depth of emeralds.",
  "Create an elegant New Year message that feels like a cinematic whisper of prosperity."
];