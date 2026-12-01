import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ContactShadow, Panel, Stand, Stage} from '../components/Stage';
import {CoverFlat, FrontPage, TAB_DEFS, TabIcons} from '../art/Book';
import {Tag} from '../art/PopupArt';
import {C, FONT_HAND, FONT_SERIF} from '../theme';
import {easeOut, lerp, popUp, ramp} from '../lib/motion';

const Bubble: React.FC<{
  bg: string;
  x: number;
  z: number;
  y?: number;
  size?: number;
  from?: number;
  frame: number;
  delay: number;
  children: React.ReactNode;
}> = ({bg, x, z, y = 0, size = 96, from = 40, frame, delay, children}) => {
  const t = ramp(frame, delay, delay + 16, easeOut);
  const lift = popUp(frame, delay, 18, from);
  return (
    <div style={{position: 'absolute', left: 0, top: 0}}>
      <Stand x={x} z={z} y={y + lift} width={size} height={size}>
        <div
          style={{
            width: size,
            height: size,
            borderRadius: size * 0.55,
            background: bg,
            border: '3px solid rgba(240,230,208,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 22px rgba(8,3,0,0.45)',
            opacity: t,
            transform: `scale(${lerp(0.55, 1, t)}) rotate(${lerp(-10, -2, t)}deg)`,
            color: '#f7efdc',
          }}
        >
          {children}
          <div
            style={{
              position: 'absolute',
              bottom: -10,
              left: '46%',
              width: 0,
              height: 0,
              borderLeft: '11px solid transparent',
              borderRight: '11px solid transparent',
              borderTop: `14px solid ${bg}`,
            }}
          />
        </div>
      </Stand>
    </div>
  );
};

const GridIcon: React.FC<{size: number}> = ({size}) => (
  <svg viewBox="0 0 24 24" width={size} height={size}>
    <rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="#f7efdc" strokeWidth="1.6" />
    <path d="M3 12h18M9 4v16M15 4v16" stroke="#f7efdc" strokeWidth="1.2" />
  </svg>
);
const GlobeIcon: React.FC<{size: number}> = ({size}) => (
  <svg viewBox="0 0 24 24" width={size} height={size}>
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="#f7efdc" strokeWidth="1.6" />
    <path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17" stroke="#f7efdc" strokeWidth="1.2" fill="none" />
  </svg>
);
const PenIcon: React.FC<{size: number}> = ({size}) => (
  <svg viewBox="0 0 24 24" width={size} height={size}>
    <path d="M4 20l3-1 11-11-2-2L5 17z" fill="none" stroke="#f7efdc" strokeWidth="1.6" />
    <path d="M14 6l2 2" stroke="#f7efdc" strokeWidth="1.4" />
  </svg>
);
const HourIcon: React.FC<{size: number}> = ({size}) => (
  <svg viewBox="0 0 24 24" width={size} height={size}>
    <path d="M7 3h10M7 21h10M8 4c0 5 8 5 8 11 0 6-8 6-8 11M16 4c0 5-8 5-8 11" stroke="#f7efdc" strokeWidth="1.5" fill="none" />
  </svg>
);

const HandNote: React.FC<{text: string; sub?: string; underline: string; width?: number; rotate?: number; fontSize?: number}> = ({
  text,
  sub,
  underline,
  width = 200,
  rotate = -4,
  fontSize,
}) => (
  <div
    style={{
      width,
      padding: '16px 18px 20px',
      background: 'linear-gradient(178deg, #f7eed8 0%, #e9dcbf 100%)',
      boxShadow: '0 10px 20px rgba(8,3,0,0.42)',
      transform: `rotate(${rotate}deg)`,
      fontFamily: FONT_HAND,
      color: '#2b2117',
      borderBottom: `5px solid ${underline}`,
    }}
  >
    <div style={{fontSize: fontSize ?? (text.length > 2 ? 30 : 64), lineHeight: 1.1, letterSpacing: 2}}>{text}</div>
    {sub ? <div style={{fontSize: 13, color: '#8a7357', marginTop: 4, fontFamily: FONT_SERIF}}>{sub}</div> : null}
  </div>
);

export const TableScene: React.FC = () => {
  const frame = useCurrentFrame();

  const open = ramp(frame, 66, 100);
  const spread = ramp(frame, 96, 126);
  const camT = ramp(frame, 60, 132);
  const elevation = lerp(60, 22, camT);
  const camY = lerp(400, 700, camT);
  const zoom = lerp(0.62, 0.94, ramp(frame, 96, 132));

  const cardInL = ramp(frame, 0, 30, easeOut);
  const cardInR = ramp(frame, 6, 36, easeOut);

  const angle = lerp(90, -5, open);
  const titleFade = ramp(frame, 74, 96);
  const pageFade = ramp(frame, 78, 98);

  return (
    <Stage camera={{elevation, zoom, x: 960, y: camY}}>
      <ContactShadow x={60} z={300} y={2} width={1700} height={150} opacity={0.5} />

      {/* the closed cover, rotating open around its far edge */}
      <div
        style={{
          position: 'absolute',
          left: -750,
          top: 0,
          width: 1500,
          height: 640,
          transformOrigin: '50% 0%',
          transform: `rotateX(${angle}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div style={{position: 'absolute', inset: 0, opacity: 1 - pageFade}}>
          <CoverFlat width={1500} depth={640} title="视频生成提示词" showTitle />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: pageFade}}>
          <CoverFlat width={1500} depth={640} showTitle={false} />
        </div>

        {/* rainbow index tabs at the bottom edge of the cover */}
        {[C.green, '#d99b3f', C.red, C.blue, C.purple].map((c, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom: 86,
              left: 620 + i * 46,
              width: 26,
              height: 54,
              background: c,
              opacity: 0.9,
              boxShadow: '0 6px 12px rgba(0,0,0,0.35)',
            }}
          />
        ))}
      </div>

      {/* front page grows out of the crease */}
      <Panel x={0} z={0} y={2} width={1500} depth={Math.max(spread * 500, 2)}>
        <FrontPage width={1500} depth={Math.max(spread * 500, 2)} />
      </Panel>

      {/* the two chat partners */}
      <div style={{position: 'absolute', left: 0, top: 0}}>
        <Stand x={lerp(-1240, -1040, cardInL)} z={70} y={0} width={300} height={215}>
          <div style={{opacity: cardInL}}>
            <HandNote text="我" sub="user" underline={C.yellow} width={300} rotate={-5} fontSize={86} />
          </div>
        </Stand>
        <Stand x={lerp(1240, 1040, cardInR)} z={70} y={0} width={300} height={215}>
          <div style={{opacity: cardInR}}>
            <HandNote text="Gemini" sub="assistant" underline={C.purple} width={300} rotate={4} fontSize={50} />
          </div>
        </Stand>
      </div>

      {/* dialogue bubbles */}
      <Bubble bg={C.red} x={-900} z={150} y={-190} frame={frame} delay={22} size={96}>
        <GridIcon size={42} />
      </Bubble>
      <Bubble bg={C.green} x={-980} z={250} y={-104} frame={frame} delay={30} size={100}>
        <GlobeIcon size={44} />
      </Bubble>
      <Bubble bg={C.blue} x={900} z={150} y={-186} frame={frame} delay={26} size={96}>
        <PenIcon size={40} />
      </Bubble>
      <Bubble bg="#db9f3f" x={980} z={250} y={-100} frame={frame} delay={34} size={100}>
        <HourIcon size={42} />
      </Bubble>

      {/* five constraint tags popping along the crease */}
      {TAB_DEFS.map((t, i) => {
        const start = 100 + i * 7;
        const t2 = ramp(frame, start, start + 14, easeOut);
        return (
          <div
            key={t.label}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              opacity: t2,
              transform: `translate3d(0, ${lerp(70, 0, t2)}px, 0)`,
            }}
          >
            <Stand x={-640 + i * 320} z={30 + i * 6} y={0} width={230} height={64}>
              <div style={{transform: `rotate(${i % 2 ? 2.5 : -2.5}deg)`}}>
                <Tag text={t.label} icon={<TabIcons kind={t.kind} color={t.color} />} color={t.color} width={230} fontSize={26} />
              </div>
            </Stand>          </div>
        );
      })}
    </Stage>
  );
};

