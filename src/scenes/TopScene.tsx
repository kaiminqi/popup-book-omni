import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ContactShadow, Panel, Stand, Stage} from '../components/Stage';
import {BackPage, CoverFlat, FrontPage, TAB_DEFS, TabIcons} from '../art/Book';
import {Girl, SeaScene, Tag} from '../art/PopupArt';
import {FilmPanel} from '../art/FilmPanels';
import {easeOut, lerp, ramp} from '../lib/motion';

const rnd = (i: number, salt = 0) => {
  const x = Math.sin(i * 97.13 + salt * 13.7) * 43758.5453;
  return x - Math.floor(x);
};

export const Sheet: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  opacity?: number;
  lines?: number;
}> = ({x, y, w, h, rot, opacity = 1, lines = 5}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      transform: `rotate(${rot}deg)`,
      background: 'linear-gradient(178deg, #f4ead4 0%, #e2d3b4 100%)',
      boxShadow: '0 10px 18px rgba(10,4,0,0.45), 0 1px 0 rgba(255,255,255,0.5) inset',
      opacity,
      padding: '12px 14px',
    }}
  >
    {Array.from({length: lines}).map((_, i) => (
      <div
        key={i}
        style={{
          height: 2,
          marginTop: 8,
          width: `${88 - rnd(i + x, y) * 34}%`,
          background: '#b6a488',
          opacity: 0.5,
        }}
      />
    ))}
  </div>
);

export const TopScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = ramp(frame, 0, 150);
  const elevation = lerp(60, 64, t);
  const zoom = lerp(0.72, 0.77, t);

  return (
    <Stage camera={{elevation, zoom, x: 960, y: 420}}>
      <ContactShadow x={60} z={300} y={2} width={1650} height={150} opacity={0.45} />
      <Panel x={0} z={-80} y={0} width={1500} depth={640}>
        <CoverFlat width={1500} depth={640} title="视频生成提示词" showTitle />

        {/* sheets raining down onto the cover */}
        {Array.from({length: 34}).map((_, i) => {
          const appear = 6 + i * 3.2;
          const p = ramp(frame, appear, appear + 16, easeOut);
          if (p <= 0) return null;
          const w = 118 + rnd(i) * 90;
          const h = 66 + rnd(i, 2) * 70;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                opacity: p,
                transform: `translate3d(0, ${lerp(-40, 0, p)}px, 0)`,
              }}
            >
              <Sheet
                x={60 + rnd(i, 3) * 1360}
                y={40 + rnd(i, 4) * 560}
                w={w}
                h={h}
                rot={-38 + rnd(i, 5) * 76}
                opacity={0.94}
                lines={3 + Math.floor(rnd(i, 6) * 4)}
              />
            </div>
          );
        })}

        {/* index tabs along the near edge */}
        {TAB_DEFS.map((tab, i) => (
          <div
            key={tab.label}
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              transform: `translate(${430 + i * 168}px, 12px) rotate(${i % 2 ? 3 : -3}deg)`,
            }}
          >
            <Tag
              text={tab.label}
              icon={<TabIcons kind={tab.kind} color={tab.color} size={17} />}
              color={tab.color}
              width={160}
              fontSize={18}
              checked
            />
          </div>
        ))}
      </Panel>
    </Stage>
  );
};

export const FinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = ramp(frame, 0, 36);
  return (
    <Stage camera={{elevation: lerp(23, 25, t), zoom: lerp(0.9, 0.95, t), x: 960, y: 720}}>
      <ContactShadow x={80} z={110} y={2} width={1900} height={160} opacity={0.45} />

      {/* back page with the seascape */}
      <Stand x={0} z={0} width={1500} height={640}>
        <BackPage width={1500} height={640}>
          <SeaScene width="100%" height="100%" beam={0.5 + Math.sin(frame / 26) * 0.5} />
        </BackPage>
      </Stand>

      {/* front page, covered in loose sheets */}
      <Panel x={0} z={0} y={3} width={1500} depth={500}>
        <FrontPage width={1500} depth={500}>
          {Array.from({length: 15}).map((_, i) => (
            <Sheet
              key={i}
              x={-60 + rnd(i, 21) * 1560}
              y={-40 + rnd(i, 22) * 520}
              w={130 + rnd(i, 23) * 90}
              h={70 + rnd(i, 24) * 60}
              rot={-36 + rnd(i, 25) * 72}
              lines={3}
            />
          ))}
        </FrontPage>
      </Panel>

      {/* a few sheets spilling onto the table */}
      {[-1, 1].map((side) => (
        <Panel key={side} x={side * 1130} z={120} y={2} width={900} depth={560} rotate={side * 3}>
          {Array.from({length: 4}).map((_, i) => (
            <Sheet
              key={i}
              x={60 + rnd(i + side * 9, 31) * 780}
              y={80 + rnd(i + side * 9, 32) * 420}
              w={120 + rnd(i, 33) * 80}
              h={66 + rnd(i, 34) * 50}
              rot={-34 + rnd(i, 35) * 68}
              lines={3}
            />
          ))}
        </Panel>
      ))}

      {/* grass strip */}
      <Stand x={-20} z={46} y={0} width={1400} height={80}>
        <svg viewBox="0 0 1400 80" width="100%" height="100%" preserveAspectRatio="none">
          <path d="M0 80 L0 46 Q120 30 240 44 Q360 58 470 40 Q580 24 700 42 Q820 58 940 40 Q1060 26 1180 44 Q1280 58 1400 42 L1400 80 Z" fill="#3f6b47" />
          {Array.from({length: 34}).map((_, i) => (
            <path
              key={i}
              d={`M${20 + i * 41} 62 q 8 -20 16 0`}
              stroke="#2d5a3a"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </Stand>

      <Stand x={60} z={285} y={0} width={150} height={275}>
        <Girl height={275} />
      </Stand>

      {/* four shot cards */}
      {[0, 1, 2, 3].map((i) => (
        <Stand key={i} x={-540 + i * 360} z={250} y={0} width={300} height={250}>
          <FilmPanel
            index={i + 1}
            year={['1925', '1965', '1995', '2035'][i]}
            variant={(['rail', 'rocket', 'city', 'neon'] as const)[i]}
            mood={(['warm', 'cool', 'pale', 'night'] as const)[i]}
            width={300}
            height={250}
          />
        </Stand>
      ))}

      {/* tabs, all checked */}
      {TAB_DEFS.map((tab, i) => (
        <Stand key={tab.label} x={-640 + i * 320} z={470 + i * 6} y={0} width={244} height={64}>
          <div style={{transform: `rotate(${i % 2 ? 2.4 : -2.4}deg)`}}>
            <Tag
              text={tab.label}
              icon={<TabIcons kind={tab.kind} color={tab.color} />}
              color={tab.color}
              width={244}
              fontSize={27}
              checked
            />
          </div>
        </Stand>
      ))}
    </Stage>
  );
};
