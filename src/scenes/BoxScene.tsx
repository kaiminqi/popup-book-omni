import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ContactShadow, Stand, Stage} from '../components/Stage';
import {OmniBox, PromptCard, StampToy} from '../art/OmniBox';
import {FONT_HAND, FONT_SANS} from '../theme';
import {lerp, ramp} from '../lib/motion';

export const BoxScene: React.FC = () => {
  const frame = useCurrentFrame();

  // camera: slow push-in
  const push = ramp(frame, 0, 120);
  const zoom = lerp(1.0, 1.08, push);

  // prompt card: sits in front -> lifts -> drops into the slot
  const lift = ramp(frame, 18, 44);
  const drop = ramp(frame, 44, 60);
  const cardY = lift < 1 ? lerp(30, -900, lift) : lerp(-900, -470, drop);
  const cardZ = lerp(330, -50, Math.min(1, lift * 1.15));
  const cardRot = lerp(-5, 1, Math.min(1, lift * 1.4));

  // stamped sheet + toy stamp
  const sheetIn = ramp(frame, 66, 84);
  const stampDown = ramp(frame, 78, 94);
  const stampUp = ramp(frame, 100, 116);
  const stampY = stampDown < 1 ? lerp(-250, -12, stampDown) : lerp(-12, -250, stampUp);

  return (
    <Stage camera={{elevation: 13.5, zoom, x: 960, y: 800}}>
      <ContactShadow x={100} z={230} y={4} width={820} height={110} opacity={0.55} />
      <ContactShadow x={330} z={360} y={4} width={620} height={120} opacity={0.3} skew={-30} />

      {/* card */}
      <Stand x={-20} z={cardZ} y={cardY} width={300} height={210}>
        <div style={{transform: `rotate(${cardRot}deg)`, transformOrigin: '50% 100%'}}>
          <PromptCard width={300} />
        </div>
      </Stand>

      <Stand x={0} z={60} width={560} height={453}>
        <OmniBox width={560} />
      </Stand>

      {/* stamped sheet on the table */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: sheetIn}}>
        <div
          style={{
            position: 'absolute',
            left: -215,
            top: 0,
            width: 430,
            height: 288,
            transformOrigin: '50% 0%',
            transform: `translate3d(-140px, 0px, ${lerp(330, 560, sheetIn)}px) rotateX(90deg) rotateZ(-4deg)`,
            background: 'linear-gradient(178deg, #f7eed8 0%, #eaddbe 100%)',
            boxShadow: '0 16px 30px rgba(10,4,0,0.5)',
            padding: '24px 28px',
            fontFamily: FONT_HAND,
            color: '#2b2117',
          }}
        >
          <div style={{fontSize: 13, letterSpacing: 2, color: '#8a7357', fontFamily: FONT_SANS}}>
            PROMPT · 02
          </div>
          <div style={{fontSize: 28, marginTop: 14, lineHeight: 1.6}}>海边，女孩</div>
          <div style={{fontSize: 28, lineHeight: 1.6}}>电影感</div>
          <div
            style={{
              position: 'absolute',
              right: 24,
              bottom: 22,
              width: 88,
              height: 88,
              border: '3px solid rgba(190,70,50,0.5)',
              borderRadius: 88,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(190,70,50,0.7)',
              fontFamily: FONT_SANS,
              fontSize: 11,
              letterSpacing: 1,
              transform: 'rotate(-11deg)',
            }}
          >
            OMNI
          </div>
        </div>
      </div>

      {/* stamp toy */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: sheetIn}}>
        <Stand x={-210} z={430} y={stampY} width={180} height={180}>
          <StampToy width={180} />
        </Stand>
      </div>
    </Stage>
  );
};
