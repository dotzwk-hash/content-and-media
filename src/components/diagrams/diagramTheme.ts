import type { DiagramAccent } from '../../types';

export const ACCENT_STYLES: Record<
  DiagramAccent,
  {
    border: string;
    bg: string;
    badge: string;
    text: string;
    stroke: string;
    fill: string;
  }
> = {
  ultramarine: {
    border: 'border-ultramarine-300',
    bg: 'bg-ultramarine-50',
    badge: 'bg-ultramarine-100 text-ultramarine-800 border-ultramarine-300',
    text: 'text-ultramarine-800',
    stroke: '#283D9E',
    fill: '#E0E8FF',
  },
  peridot: {
    border: 'border-peridot-500/70',
    bg: 'bg-peridot-50',
    badge: 'bg-peridot-100 text-peridot-700 border-peridot-500/50',
    text: 'text-peridot-700',
    stroke: '#8CC61F',
    fill: '#E9F8CE',
  },
  vpink: {
    border: 'border-vpink-400/70',
    bg: 'bg-vpink-50',
    badge: 'bg-vpink-100 text-vpink-600 border-vpink-400/50',
    text: 'text-vpink-600',
    stroke: '#F23878',
    fill: '#FFE0EB',
  },
  gold: {
    border: 'border-gold-400',
    bg: 'bg-gold-50',
    badge: 'bg-gold-50 text-gold-700 border-gold-400',
    text: 'text-gold-700',
    stroke: '#F5C451',
    fill: '#FEF9EB',
  },
};

export function getAccentStyle(accent?: DiagramAccent) {
  return ACCENT_STYLES[accent ?? 'ultramarine'];
}
