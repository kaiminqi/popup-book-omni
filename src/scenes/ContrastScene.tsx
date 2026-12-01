import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ContactShadow, Panel, Stand, Stage} from '../components/Stage';
import {BackPage, FrontPage, TAB_DEFS, TabIcons} from '../art/Book';
import {OmniBox, StampToy} from '../art/OmniBox';
import {SeaScene, Tag, Girl, Train, Rocket, Computer} from '../art/PopupArt';
import {C, FONT_HAND, FONT_SERIF} from '../theme';
import {easeBack, easeOut, lerp, ramp} from '../lib/motion';

const Equal: React.FC<{size?: number; opacity?: number}> = ({size = 210, opacity = 1}) => (
  <div
    style={{
      fontFamily: FONT_SERIF,
      fontSize: size,
      lineHeight: 1,
      color: '#c8341e',
      fontWeight: 700,
      opacity,
      transform: 'rotate(-6deg)',
      textShadow: '0 8px 18px rgba(10,3,0,0.45)',
      WebkitTextStroke: '9px #c8341e',
    }}
  >
    ≠
  </div>
);

const NoSign: React.FC<{size?: number}> = ({size = 90}) => (
  <svg viewBox="0 0 100 100" width={size} height={size}>
    <circle cx="50" cy="50" r="34" fill="none" stroke="#c8341e" strokeWidth="7" opacity="0.8" />
    <path d="M27 73 L73 27" stroke="#c8341e" strokeWidth="7" opacity="0.8" />
  </svg>
);

export const ContrastScene: React.FC = () => {
  const frame = useCurrentFrame();
  const pull = ramp(frame, 0, 180);
  const elevation = lerp(26, 32, pull);
  const zoom = lerp(0.92, 0.86, pull);

  const equalT = ramp(frame, 34, 54, easeBack);
  const boxT = ramp(frame, 0, 26, easeOut);
  const bookT = ramp(frame, 0, 22, easeOut);
  const tagT = ramp(frame, 30, 48, easeOut);
  const noT = ramp(frame, 44, 62, easeOut);

  return (
    <Stage camera={{elevation, zoom, x: 960, y: 640}}>
      <ContactShadow x={-640} z={250} y={2} width={760} height={130} opacity={0.5} />
      <ContactShadow x={560} z={170} y={2} width={1100} height={150} opacity={0.5} />

      {/* ---------------- OMNI box, the "average" output ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          opacity: boxT,
          transform: `translate3d(${lerp(-90, 0, boxT)}px, 0, 0)`,
        }}
      >
        <Stand x={-660} z={180} y={0} width={430} height={348}>
          <OmniBox width={430} />
        </Stand>
        {/* average tag */}
        <div style={{opacity: tagT}}>
          <Stand x={-800} z={222} y={-46} width={158} height={52}>
            <div style={{transform: 'rotate(-8deg)'}}>
              <Tag text="平均水平" color="#8a7357" width={158} fontSize={20} />
            </div>
          </Stand>
        </div>
        {/* rejected paper on the table */}
        <div style={{opacity: noT}}>
          <Panel x={-560} z={470} y={2} width={300} depth={210} rotate={-6}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(178deg, #f7eed8, #e6d7b8)',
                boxShadow: '0 12px 22px rgba(8,3,0,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_HAND,
                fontSize: 22,
                color: '#5c4a35',
              }}
            >
              <div style={{position: 'absolute', top: 16, left: 18, fontSize: 14, opacity: 0.7}}>
                PROMPT
              </div>
              <NoSign size={86} />
            </div>
          </Panel>
        </div>
      </div>

      {/* ---------------- pop-up book, the "specific" output ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          opacity: bookT,
          transform: `translate3d(${lerp(90, 0, bookT)}px, 0, 0)`,
        }}
      >
        <Stand x={560} z={0} width={880} height={380}>
          <BackPage width={880} height={380}>
            <SeaScene width="100%" height="100%" beam={0.5 + Math.sin(frame / 30) * 0.5} />
          </BackPage>
        </Stand>
        <Panel x={560} z={0} y={3} width={880} depth={300}>
          <FrontPage width={880} depth={300} />
        </Panel>
        <Stand x={560} z={60} y={0} width={760} height={46}>
          <svg viewBox="0 0 760 46" width="100%" height="100%" preserveAspectRatio="none">
            <path d="M0 46 L0 26 Q120 14 260 26 Q400 38 540 22 Q650 10 760 26 L760 46 Z" fill="#3f6b47" />
          </svg>
        </Stand>
        <Stand x={600} z={170} y={0} width={86} height={140}>
          <Girl height={140} />
        </Stand>
        <Stand x={300} z={230} y={0} width={150} height={90}>
          <Train width={150} />
        </Stand>
        <Stand x={470} z={240} y={0} width={76} height={114}>
          <Rocket width={76} />
        </Stand>
        <Stand x={760} z={235} y={0} width={140} height={104}>
          <Computer width={140} />
        </Stand>

        {TAB_DEFS.map((tab, i) => (
          <Stand key={tab.label} x={560 - 330 + i * 168} z={70 + i * 4} y={0} width={150} height={48}>
            <div style={{transform: `rotate(${i % 2 ? 2 : -2}deg)`}}>
              <Tag
                text={tab.label}
                icon={<TabIcons kind={tab.kind} color={tab.color} size={17} />}
                color={tab.color}
                width={150}
                fontSize={17}
                checked
              />
            </div>
          </Stand>
        ))}
      </div>

      {/* ---------------- the inequality sign ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          opacity: equalT,
          transform: `translate3d(0, ${lerp(160, 0, equalT)}px, 0)`,
        }}
      >
        <Stand x={-40} z={420} y={-320} width={340} height={330}>
          <div style={{transform: `scale(${lerp(0.7, 1, equalT)})`, transformOrigin: '50% 100%'}}>
            <Equal size={320} />
          </div>
        </Stand>
      </div>
    </Stage>
  );
};
