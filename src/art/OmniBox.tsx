import React from 'react';
import {C, FONT_HAND, FONT_SERIF} from '../theme';

/* --------------------------------- OMNI 纸盒 --------------------------------- */

export const OmniBox: React.FC<{width?: number}> = ({width = 420}) => (
  <svg viewBox="0 0 420 340" width={width} height={width * 0.81} style={{display: 'block'}}>
    <defs>
      <linearGradient id="boxFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e6dcc0" />
        <stop offset="55%" stopColor="#dcd0b2" />
        <stop offset="100%" stopColor="#c9bb9a" />
      </linearGradient>
      <linearGradient id="boxTop" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#efe5cb" />
        <stop offset="100%" stopColor="#ddd0b0" />
      </linearGradient>
      <linearGradient id="boxSide" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#c9b998" />
        <stop offset="100%" stopColor="#a99a7c" />
      </linearGradient>
    </defs>

    {/* side */}
    <path d="M298 72 L392 26 L392 288 L298 330 Z" fill="url(#boxSide)" />
    <path d="M298 72 L392 26 L392 288 L298 330 Z" fill="none" stroke="#8d7c5d" strokeWidth="1.5" opacity="0.6" />
    {/* top */}
    <path d="M24 70 L118 26 L392 26 L298 72 Z" fill="url(#boxTop)" />
    <path d="M24 70 L118 26 L392 26 L298 72 Z" fill="none" stroke="#8d7c5d" strokeWidth="1.5" opacity="0.6" />
    {/* top slot */}
    <path d="M150 40 L340 40 L332 50 L142 50 Z" fill="#2b2118" opacity="0.92" />
    <path d="M150 40 L340 40 L339 42 L149 42 Z" fill="#14100b" />
    {/* front */}
    <rect x="24" y="70" width="274" height="260" fill="url(#boxFront)" />
    <rect x="24" y="70" width="274" height="260" fill="none" stroke="#8d7c5d" strokeWidth="2" opacity="0.7" />
    {/* cardboard flutes */}
    {Array.from({length: 16}).map((_, i) => (
      <rect key={i} x="24" y={78 + i * 16} width="274" height="1.2" fill="#9c8b6c" opacity="0.16" />
    ))}
    {/* screws */}
    {[
      [36, 82],
      [284, 82],
      [36, 318],
      [284, 318],
    ].map(([sx, sy], i) => (
      <circle key={i} cx={sx} cy={sy} r="4.5" fill="#b6a684" stroke="#7d6c4d" strokeWidth="1" />
    ))}
    {/* logo */}
    <text
      x="161"
      y="176"
      textAnchor="middle"
      fontFamily={FONT_SERIF}
      fontSize="72"
      fontWeight={700}
      letterSpacing="6"
      fill="#2c2119"
    >
      OMNI
    </text>
    <text
      x="161"
      y="206"
      textAnchor="middle"
      fontFamily={FONT_SERIF}
      fontSize="18"
      letterSpacing="7"
      fill="#4b3b28"
    >
      AI VIDEO MODEL
    </text>
    {/* front slot */}
    <rect x="62" y="246" width="198" height="16" rx="3" fill="#241b12" />
    <rect x="62" y="246" width="198" height="5" rx="2" fill="#0e0b08" />
    {/* lever on the side */}
    <rect x="352" y="140" width="16" height="46" rx="3" fill="#8d7c5d" />
    <rect x="356" y="126" width="8" height="24" fill="#d8c9a8" />
    <circle cx="360" cy="122" r="9" fill="#c3422c" />
    <circle cx="357" cy="119" r="2.6" fill="#ef8a72" opacity="0.8" />
  </svg>
);

/* -------------------------------- 提示词卡片 -------------------------------- */

export const PromptCard: React.FC<{width?: number; caption?: boolean}> = ({width = 300, caption = true}) => (
  <div
    style={{
      width,
      boxSizing: 'border-box',
      padding: '18px 20px 24px',
      background: 'linear-gradient(178deg, #f7eed8 0%, #eee1c4 100%)',
      boxShadow: '0 14px 26px rgba(12,5,0,0.45)',
      transform: 'rotate(-4deg)',
      fontFamily: FONT_HAND,
      color: '#2b2117',
    }}
  >
    {caption ? (
      <div style={{fontSize: 14, color: '#8a7357', letterSpacing: 2, marginBottom: 8}}>
        一句话提示词
      </div>
    ) : null}
    <div style={{fontSize: 28, lineHeight: 1.5, letterSpacing: 1.5, whiteSpace: 'nowrap'}}>
      海边，女孩，电影感
    </div>
    <div
      style={{
        position: 'absolute',
        right: 16,
        bottom: 10,
        width: 46,
        height: 8,
        background: 'rgba(200,90,60,0.35)',
        transform: 'rotate(-8deg)',
      }}
    />
  </div>
);

/* --------------------------------- 印章玩具 --------------------------------- */

export const StampToy: React.FC<{width?: number}> = ({width = 130}) => (
  <svg viewBox="0 0 150 150" width={width} height={width} style={{display: 'block'}}>
    <ellipse cx="75" cy="142" rx="52" ry="6" fill="#2a1a0f" opacity="0.4" />
    <rect x="26" y="106" width="98" height="30" rx="5" fill="#b9834a" />
    <rect x="26" y="106" width="98" height="8" fill="#d3a068" />
    <rect x="58" y="52" width="34" height="56" rx="6" fill="#cf9457" />
    <circle cx="75" cy="42" r="26" fill="#c98c4f" />
    <circle cx="68" cy="34" r="9" fill="#e2b57c" opacity="0.75" />
    <rect x="20" y="130" width="110" height="10" rx="4" fill="#8a5c2c" />
  </svg>
);

export const CheckMark: React.FC<{size?: number; style?: React.CSSProperties}> = ({size = 26, style}) => (
  <svg viewBox="0 0 30 30" width={size} height={size} style={style}>
    <path
      d="M5 16 L12 23 L25 7"
      stroke="#c8422c"
      strokeWidth="5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SpeedLines: React.FC<{width?: number; color?: string}> = ({width = 60, color = C.red}) => (
  <svg viewBox="0 0 60 40" width={width} height={width * 0.66}>
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M2 ${10 + i * 9} L${34 - i * 6} ${10 + i * 9}`}
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    ))}
  </svg>
);
