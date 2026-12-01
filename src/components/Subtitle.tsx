import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_SANS, SUBTITLES} from '../theme';
import {ramp} from '../lib/motion';

export const Subtitles: React.FC<{frame: number}> = ({frame}) => {
  const active = SUBTITLES.find((s) => frame >= s.from && frame < s.to);
  if (!active) return null;
  const t = ramp(frame, active.from, active.from + 8);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 932,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 600,
            letterSpacing: 1.4,
            color: '#161210',
            background: 'linear-gradient(180deg, #fbf7ec 0%, #f2ead7 100%)',
            padding: '16px 40px 18px',
            borderRadius: 16,
            boxShadow: '0 18px 38px rgba(0,0,0,0.45), 0 2px 0 rgba(255,255,255,0.4) inset',
            opacity: t,
            transform: `translateY(${(1 - t) * 16}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          {active.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};
