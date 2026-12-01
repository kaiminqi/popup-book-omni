import React from 'react';
import {C, FONT_SANS, FONT_SERIF} from '../theme';

type Variant = 'rail' | 'rocket' | 'city' | 'neon';

const PALETTES: Record<Variant, {sky: string; ground: string; accent: string; ink: string}> = {
  rail: {sky: '#e4a05c', ground: '#b9702f', accent: '#c3422c', ink: '#4a2a14'},
  rocket: {sky: '#8ec2d8', ground: '#2f7c8c', accent: '#c3422c', ink: '#1f4652'},
  city: {sky: '#e7ded0', ground: '#b9b0a0', accent: '#3f7a63', ink: '#4a4234'},
  neon: {sky: '#1a2140', ground: '#2b2350', accent: '#7d6bd0', ink: '#0d1226'},
};

export const MiniScene: React.FC<{variant: Variant; mood?: 'warm' | 'cool' | 'pale' | 'night'}> = ({
  variant,
  mood,
}) => {
  const p = {...PALETTES[variant]};
  if (mood === 'cool') {
    p.sky = '#93c7d8';
    p.ground = '#357f92';
    p.accent = '#c3422c';
  }
  if (mood === 'pale') {
    p.sky = '#efe7d6';
    p.ground = '#cfc4ae';
    p.accent = '#4f8f7a';
  }
  if (mood === 'warm') {
    p.sky = '#e9a763';
    p.ground = '#a5652c';
    p.accent = '#8f3b2a';
  }
  if (mood === 'night') {
    p.sky = '#161b36';
    p.ground = '#2a2350';
    p.accent = '#8a76e0';
  }
  return (
    <svg viewBox="0 0 300 200" width="100%" height="100%" preserveAspectRatio="none">
      <rect width="300" height="200" fill={p.sky} />
      {variant === 'rail' ? (
        <>
          <circle cx="228" cy="52" r="24" fill="#f6dfa8" opacity="0.95" />
          <path d="M0 118 L48 96 L92 112 L140 92 L188 114 L232 100 L300 120 L300 150 L0 150 Z" fill={p.ground} opacity="0.55" />
          <path d="M0 132 L300 132 L300 150 L0 150 Z" fill={p.ground} />
          <path d="M118 200 L146 140 L160 140 L188 200 Z" fill={p.ink} opacity="0.75" />
          <path d="M0 150 L300 150" stroke={p.ink} strokeWidth="2" opacity="0.6" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={10 + i * 78} y={96 - i * 3} width="4" height={40 + i * 3} fill={p.ink} opacity="0.5" />
          ))}
          <rect x="20" y="150" width="70" height="16" fill={p.ink} opacity="0.8" />
          <rect x="30" y="140" width="30" height="12" fill={p.accent} opacity="0.85" />
        </>
      ) : null}

      {variant === 'rocket' ? (
        <>
          <circle cx="70" cy="46" r="30" fill="#f4ecd6" opacity="0.8" />
          <circle cx="250" cy="62" r="20" fill="#f4ecd6" opacity="0.6" />
          <path d="M0 150 L60 128 L120 148 L200 124 L300 150 L300 200 L0 200 Z" fill={p.ground} opacity="0.5" />
          <rect x="128" y="70" width="44" height="92" rx="6" fill="#f2e8d2" />
          <path d="M128 70 L150 30 L172 70 Z" fill="#f2e8d2" />
          <path d="M128 96 L112 130 L128 124 Z" fill={p.accent} />
          <path d="M172 96 L188 130 L172 124 Z" fill={p.accent} />
          <circle cx="150" cy="86" r="9" fill="#5b9dbb" stroke="#c9b28a" strokeWidth="2" />
          <path d="M136 162 L150 196 L164 162 Z" fill="#f1b45c" />
          <path d="M0 175 L300 175 L300 200 L0 200 Z" fill={p.ground} opacity="0.35" />
        </>
      ) : null}

      {variant === 'city' ? (
        <>
          {[
            [30, 96, 46, 104],
            [86, 70, 40, 130],
            [134, 108, 34, 92],
            [176, 84, 44, 116],
            [228, 100, 40, 100],
          ].map(([x, y, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} fill="#efe6d3" opacity="0.95" />
              <rect x={x} y={y} width={w} height={h} fill="none" stroke={p.ink} strokeWidth="1" opacity="0.35" />
              {Array.from({length: 4}).map((_, j) => (
                <rect key={j} x={x + 7} y={y + 12 + j * 18} width={w - 14} height="7" fill={p.accent} opacity="0.35" />
              ))}
            </g>
          ))}
          <rect x="0" y="175" width="300" height="25" fill={p.ground} opacity="0.9" />
          <rect x="200" y="150" width="52" height="30" fill="#cfd8c8" />
          <rect x="204" y="154" width="44" height="20" fill="#2d5c47" />
          <rect x="206" y="158" width="30" height="3" fill="#7fe0a8" opacity="0.8" />
          <rect x="206" y="164" width="38" height="3" fill="#7fe0a8" opacity="0.6" />
        </>
      ) : null}

      {variant === 'neon' ? (
        <>
          {[
            [26, 60, 34, 120],
            [72, 40, 28, 140],
            [112, 92, 40, 88],
            [164, 56, 30, 124],
            [206, 80, 46, 100],
            [258, 62, 26, 118],
          ].map(([x, y, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} fill={p.ink} opacity="0.9" />
              {Array.from({length: 5}).map((_, j) => (
                <rect
                  key={j}
                  x={x + 5}
                  y={y + 10 + j * 20}
                  width={w - 10}
                  height="3"
                  fill={j % 2 ? p.accent : '#54c8d8'}
                  opacity="0.7"
                />
              ))}
            </g>
          ))}
          <rect x="0" y="180" width="300" height="20" fill={p.ground} />
          <ellipse cx="150" cy="182" rx="90" ry="6" fill={p.accent} opacity="0.18" />
        </>
      ) : null}

      {/* grain */}
      <rect width="300" height="200" fill="none" stroke="#a08a66" strokeWidth="2" opacity="0.25" />
    </svg>
  );
};

export const FilmPanel: React.FC<{
  index: number;
  year: string;
  variant: Variant;
  mood?: 'warm' | 'cool' | 'pale' | 'night';
  width?: number;
  height?: number;
  active?: boolean;
}> = ({index, year, variant, mood, width = 300, height = 232, active = false}) => (
  <div
    style={{
      width,
      height,
      background: '#f6eeda',
      border: `1px solid rgba(150,128,96,0.5)`,
      boxShadow: active
        ? '0 10px 22px rgba(10,4,0,0.5), 0 0 0 2px rgba(195,66,44,0.35)'
        : '0 8px 18px rgba(10,4,0,0.4)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '7px 10px 5px',
        fontFamily: FONT_SANS,
        fontSize: 15,
        color: '#4a3d2c',
        letterSpacing: 1.5,
      }}
    >
      <span>镜头 {index}</span>
      <span style={{color: C.red, fontWeight: 700, letterSpacing: 2}}>{year}</span>
    </div>
    <div style={{flex: 1, position: 'relative', overflow: 'hidden'}}>
      <MiniScene variant={variant} mood={mood} />
    </div>
    <div style={{display: 'flex', gap: 4, padding: '5px 8px 7px'}}>
      {Array.from({length: 5}).map((_, i) => (
        <div key={i} style={{width: 4, height: 6, background: '#c9b797'}} />
      ))}
    </div>
  </div>
);

export const PaperTape: React.FC<{width?: number; style?: React.CSSProperties}> = ({width = 54, style}) => (
  <div
    style={{
      width,
      height: 16,
      background: 'rgba(226,214,186,0.85)',
      transform: 'rotate(-4deg)',
      boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
      ...style,
    }}
  />
);

export const SectionLabel: React.FC<{text: string; color?: string}> = ({text, color = C.teal}) => (
  <div
    style={{
      fontFamily: FONT_SERIF,
      fontSize: 15,
      color,
      letterSpacing: 3,
      opacity: 0.75,
      padding: '2px 8px',
      borderBottom: `1px solid ${color}`,
    }}
  >
    {text}
  </div>
);
