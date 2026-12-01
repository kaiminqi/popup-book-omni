import React from 'react';
import {PAPER_BG, PaperTexture} from '../components/Stage';
import {C, FONT_SERIF} from '../theme';

export const PageSurface: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({
  children,
  style,
}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: PAPER_BG,
      boxShadow:
        'inset 0 0 60px rgba(120,95,60,0.18), inset 0 2px 0 rgba(255,255,255,0.5), 0 0 0 1px rgba(150,128,96,0.35)',
      ...style,
    }}
  >
    <PaperTexture opacity={0.12} />
    {children}
  </div>
);

/** The flat, closed book lying on the table. */
export const CoverFlat: React.FC<{
  width?: number;
  depth?: number;
  title?: string;
  showTitle?: boolean;
  tabs?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({width = 900, depth = 620, title = '视频生成提示词', showTitle = true, tabs, style}) => (
  <div style={{position: 'absolute', inset: 0, ...style}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(165deg, #12495a 0%, ${C.tealDeep} 45%, #082a33 100%)`,
        borderRadius: 4,
        boxShadow: '0 26px 44px rgba(10,4,0,0.55), inset 0 1px 0 rgba(120,190,190,0.35)',
      }}
    >
      <PaperTexture opacity={0.08} />
      {/* gold frame */}
      <div
        style={{
          position: 'absolute',
          inset: 26,
          border: '2px solid rgba(231,191,104,0.85)',
          borderRadius: 2,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 34,
          border: '1px solid rgba(231,191,104,0.35)',
          borderRadius: 2,
        }}
      />
      {showTitle ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: Math.round(width / 14),
              fontWeight: 700,
              color: C.gold,
              letterSpacing: 8,
              textShadow: '0 2px 0 rgba(0,0,0,0.45), 0 0 26px rgba(231,191,104,0.35)',
            }}
          >
            {title}
          </div>
          <div style={{display: 'flex', gap: 7, marginTop: 6}}>
            {[C.red, C.yellow, C.green, C.blue, C.purple].map((c, i) => (
              <div key={i} style={{width: 9, height: 9, borderRadius: 9, background: c, opacity: 0.85}} />
            ))}
          </div>
        </div>
      ) : null}
      {tabs}
    </div>
  </div>
);

/** Standing back page of the open pop-up book. */
export const BackPage: React.FC<{
  width?: number;
  height?: number;
  children?: React.ReactNode;
  frameColor?: string;
  style?: React.CSSProperties;
}> = ({width = 900, height = 590, children, frameColor = C.teal, style}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: frameColor,
      borderRadius: 3,
      boxShadow: '0 40px 70px rgba(6,2,0,0.6), 0 6px 14px rgba(0,0,0,0.5)',
      padding: 8,
      ...style,
    }}
  >
    <div style={{position: 'absolute', inset: 8, overflow: 'hidden', background: PAPER_BG}}>
      <PaperTexture opacity={0.14} />
      {/* inner shadow of the page */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 70px rgba(120,95,58,0.22)',
          pointerEvents: 'none',
        }}
      />
      {children}
    </div>
  </div>
);

/** The front page lying on the table, tilted towards camera. */
export const FrontPage: React.FC<{
  width?: number;
  depth?: number;
  children?: React.ReactNode;
  frameColor?: string;
  style?: React.CSSProperties;
}> = ({width = 900, depth = 560, children, frameColor = C.teal, style}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: frameColor,
      borderRadius: 3,
      boxShadow: '0 18px 34px rgba(8,3,0,0.45)',
      padding: '0 8px 8px',
      ...style,
    }}
  >
    <div style={{position: 'absolute', inset: '8px 8px 8px 8px', background: PAPER_BG, overflow: 'hidden'}}>
      <PaperTexture opacity={0.16} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 50px rgba(120,95,58,0.14)',
        }}
      />
      {/* shadow cast by the standing back page */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 52,
          background: 'linear-gradient(180deg, rgba(48,30,14,0.3) 0%, rgba(48,30,14,0.0) 100%)',
          pointerEvents: 'none',
        }}
      />
      {children}
    </div>
  </div>
);

export const TabColors = [C.green, '#d99b3f', C.red, C.blue, C.purple];

export const TAB_DEFS = [
  {label: '世界观·故事', kind: 'globe' as const, color: C.green},
  {label: '时间跨度', kind: 'clock' as const, color: '#d99b3f'},
  {label: '时代背景', kind: 'era' as const, color: C.red},
  {label: '画面风格', kind: 'brush' as const, color: C.blue},
  {label: '节奏·声音', kind: 'note' as const, color: C.purple},
];

export const TabIcons: React.FC<{kind: 'globe' | 'clock' | 'era' | 'brush' | 'note'; color: string; size?: number}> = ({
  kind,
  color,
  size = 22,
}) => {
  const s = size;
  if (kind === 'globe')
    return (
      <svg viewBox="0 0 24 24" width={s} height={s}>
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.6" fill="none" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" stroke={color} strokeWidth="1.2" fill="none" />
      </svg>
    );
  if (kind === 'clock')
    return (
      <svg viewBox="0 0 24 24" width={s} height={s}>
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.6" fill="none" />
        <path d="M12 6v6l4 3" stroke={color} strokeWidth="1.6" fill="none" />
      </svg>
    );
  if (kind === 'era')
    return (
      <svg viewBox="0 0 24 24" width={s} height={s}>
        <rect x="3" y="5" width="18" height="14" rx="2" stroke={color} strokeWidth="1.5" fill="none" />
        <path d="M3 15h18M8 5v14M16 5v14" stroke={color} strokeWidth="1.2" fill="none" />
      </svg>
    );
  if (kind === 'brush')
    return (
      <svg viewBox="0 0 24 24" width={s} height={s}>
        <path d="M4 20c2 1 4 0 5-2l9-11-3-3-9 11c-2 1-3 3-2 5Z" stroke={color} strokeWidth="1.5" fill="none" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width={s} height={s}>
      <path d="M8 18V5l11-2v13" stroke={color} strokeWidth="1.6" fill="none" />
      <circle cx="5.5" cy="18" r="2.6" stroke={color} strokeWidth="1.4" fill="none" />
      <circle cx="16.5" cy="16" r="2.6" stroke={color} strokeWidth="1.4" fill="none" />
    </svg>
  );
};
