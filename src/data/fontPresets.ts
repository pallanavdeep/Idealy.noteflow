import { FontPreset } from '../types/thinkspace';

export interface FontPresetMeta {
  id: FontPreset;
  name: string;
  tagline: string;
  pairing: string;
  displayFont: string;
  bodyFont: string;
}

export const FONT_PRESETS: FontPresetMeta[] = [
  {
    id: 'jakarta',
    name: 'Thinkspace Classic',
    tagline: 'Balanced modern SaaS clarity',
    pairing: 'Plus Jakarta Sans + DM Sans',
    displayFont: '"Plus Jakarta Sans", sans-serif',
    bodyFont: '"DM Sans", sans-serif',
  },
  {
    id: 'swiss',
    name: 'Swiss Neutral',
    tagline: 'Clean product minimalism',
    pairing: 'Inter + Inter',
    displayFont: '"Inter", sans-serif',
    bodyFont: '"Inter", sans-serif',
  },
  {
    id: 'geometric',
    name: 'Geometric Studio',
    tagline: 'Architectural, expressive headings',
    pairing: 'Space Grotesk + Manrope',
    displayFont: '"Space Grotesk", sans-serif',
    bodyFont: '"Manrope", sans-serif',
  },
  {
    id: 'editorial',
    name: 'Editorial Serif',
    tagline: 'Literary warmth for deep writing',
    pairing: 'Newsreader + Inter',
    displayFont: '"Newsreader", Georgia, serif',
    bodyFont: '"Inter", sans-serif',
  },
  {
    id: 'warm',
    name: 'Humanist Sans',
    tagline: 'Friendly, open reading rhythm',
    pairing: 'Outfit + Source Sans 3',
    displayFont: '"Outfit", sans-serif',
    bodyFont: '"Source Sans 3", sans-serif',
  },
  {
    id: 'mono',
    name: 'Technical Mono',
    tagline: 'Crisp, structured notebook feel',
    pairing: 'JetBrains Mono + Inter',
    displayFont: '"JetBrains Mono", monospace',
    bodyFont: '"Inter", sans-serif',
  },
];
