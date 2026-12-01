import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ContactShadow, Panel, Stand, Stage} from '../components/Stage';
import {BackPage, FrontPage, TAB_DEFS, TabIcons} from '../art/Book';
import {SeaScene, Girl, Tag, Train, Rocket, Computer, Gramophone, Speaker, MusicNotes} from '../art/PopupArt';
import {FilmPanel} from '../art/FilmPanels';
import {C, FONT_SERIF} from '../theme';
import {easeOut, lerp, popUp, ramp} from '../lib/motion';

const BOOK_W = 1500;
const BOOK_H = 640;
const FRONT_D = 500;

const GrassStrip: React.FC = () => (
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
    <path d="M0 48 L1400 48 L1400 56 L0 56 Z" fill="#2b5034" opacity="0.6" />
  </svg>
);

export const BookScene: React.FC = () => {
  const frame = useCurrentFrame();

  // camera
  const pushT = ramp(frame, 0, 260);
  const elevation = lerp(21.5, 24.5, pushT);
  const zoom = lerp(0.94, 0.985, pushT) - ramp(frame, 460, 528) * 0.015;

  // sea
  const seaRise = ramp(frame, 96, 156);
  const hedgePop = ramp(frame, 116, 140, easeOut);
  const girlPop = ramp(frame, 134, 158, easeOut);
  const girlY = popUp(frame, 134, 20, 110);
  const beam = 0.5 + Math.sin(frame / 34) * 0.5;

  // film panels
  const panelStarts = [186, 198, 210, 222];
  const propStarts = {train: 214, rocket: 226, computer: 238};

  // style flip
  const flip = ramp(frame, 360, 390);
  const flip2 = ramp(frame, 390, 420);

  // sound
  const soundT = ramp(frame, 456, 480, easeOut);

  // checks
  const checkT = (i: number) => ramp(frame, 470 + i * 6, 486 + i * 6);

  return (
    <Stage camera={{elevation, zoom, x: 960, y: 700}}>
      <ContactShadow x={80} z={110} y={2} width={1850} height={150} opacity={0.5} />

      {/* ---------------- standing back page with the pop-up seascape ---------------- */}
      <Stand x={0} z={0} width={BOOK_W} height={BOOK_H}>
        <BackPage width={BOOK_W} height={BOOK_H}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: seaRise,
              transform: `translateY(${lerp(90, 0, seaRise)}%)`,
              clipPath: `inset(${lerp(100, 0, seaRise)}% 0 0 0)`,
            }}
          >
            <SeaScene width="100%" height="100%" beam={beam} />
          </div>
          {/* subtle page crease */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: 26,
              background: 'linear-gradient(180deg, rgba(90,70,45,0.28), rgba(0,0,0,0))',
            }}
          />
        </BackPage>
      </Stand>

      {/* ---------------- front page on the table ---------------- */}
      <Panel x={0} z={0} y={3} width={BOOK_W} depth={FRONT_D}>
        <FrontPage width={BOOK_W} depth={FRONT_D} />
      </Panel>

      {/* ---------------- pop-up grass strip in front of the sea ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          opacity: hedgePop,
          transform: `translate3d(0, ${lerp(28, 0, hedgePop)}px, 0)`,
        }}
      >
        <Stand x={-20} z={46} y={0} width={1400} height={80}>
          <GrassStrip />
        </Stand>
      </div>

      {/* ---------------- the girl ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          opacity: girlPop,
          transform: `translate3d(0, ${girlY}px, 0)`,
        }}
      >
        <Stand x={60} z={285} y={0} width={150} height={275}>
          <Girl height={275} />
        </Stand>
      </div>
      <ContactShadow x={120} z={285} y={2} width={250} height={62} opacity={0.4} />

      {/* ---------------- four shot panels ---------------- */}
      {[0, 1, 2, 3].map((i) => {
        const t = ramp(frame, panelStarts[i], panelStarts[i] + 22, easeOut);
        const flipT = i <= 1 ? flip : flip2;
        const artFlip = ramp(frame, panelStarts[i] + 8, panelStarts[i] + 30);
        const panelX = -540 + i * 360;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              opacity: t,
              transform: `translate3d(0, ${lerp(70, 0, t)}px, 0)`,
            }}
          >
            <Stand x={panelX} z={250} y={0} width={300} height={250}>
              <div
                style={{
                  position: 'relative',
                  width: 300,
                  height: 250,
                  transformOrigin: '50% 100%',
                  transform: `rotateY(${lerp(0, -22, flipT)}deg)`,
                }}
              >
                <div style={{position: 'absolute', inset: 0, opacity: 1 - Math.min(1, flipT * 1.5)}}>
                  <FilmPanel
                    index={i + 1}
                    year={['1925', '1965', '1995', '2035'][i]}
                    variant={(['rail', 'rocket', 'city', 'neon'] as const)[i]}
                    width={300}
                    height={250}
                    active={ramp(frame, 270 + i * 12, 280 + i * 12) > 0.2 && flipT < 0.2}
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: Math.min(1, flipT * 1.5),
                  }}
                >
                  <FilmPanel
                    index={i + 1}
                    year={['1925', '1965', '1995', '2035'][i]}
                    variant={(['rail', 'rocket', 'city', 'neon'] as const)[i]}
                    mood={(['warm', 'cool', 'pale', 'night'] as const)[i]}
                    width={300}
                    height={250}
                  />
                </div>
              </div>
            </Stand>
            {/* year label above the strip */}
            <div style={{position: 'absolute', left: 0, top: 0, opacity: artFlip}} />
          </div>
        );
      })}

      {/* film perforation strip above panels */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          opacity: ramp(frame, 234, 262, easeOut),
        }}
      >
        <Stand x={-20} z={250} y={-252} width={1460} height={22}>
          <div
            style={{
              height: 22,
              background: 'linear-gradient(180deg, #f1e6cf, #ddcfb0)',
              boxShadow: '0 3px 8px rgba(0,0,0,0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '0 10px',
            }}
          >
            {Array.from({length: 60}).map((_, i) => (
              <div key={i} style={{width: 9, height: 9, background: '#b6a382', opacity: 0.7}} />
            ))}
          </div>
        </Stand>
      </div>

      {/* ---------------- props: train / rocket / computer ---------------- */}
      {(
        [
          {key: 'train', x: -455, z: 380, w: 205, cmp: <Train width={205} />, h: 124},
          {key: 'rocket', x: -60, z: 400, w: 100, cmp: <Rocket width={100} />, h: 152},
          {key: 'computer', x: 350, z: 392, w: 180, cmp: <Computer width={180} />, h: 166},
        ] as const
      ).map((p) => {
        const start = propStarts[p.key as 'train' | 'rocket' | 'computer'];
        const t = ramp(frame, start, start + 20, easeOut);
        return (
          <div
            key={p.key}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              opacity: t,
              transform: `translate3d(0, ${lerp(46, 0, t)}px, 0)`,
            }}
          >
            <Stand x={p.x} z={p.z} y={0} width={p.w} height={p.h}>
              {p.cmp}
            </Stand>
          </div>
        );
      })}

      {/* ---------------- sound props ---------------- */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          opacity: soundT,
          transform: `translate3d(0, ${lerp(50, 0, soundT)}px, 0)`,
        }}
      >
        <Stand x={-620} z={430} y={0} width={170} height={160}>
          <Gramophone width={170} />
        </Stand>
        <Stand x={560} z={410} y={0} width={110} height={196}>
          <Speaker width={110} />
        </Stand>
      </div>

      {[0, 1, 2].map((i) => {
        const t = ramp(frame, 470 + i * 8, 486 + i * 8, easeOut);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              opacity: t,
              transform: `translate3d(0, ${lerp(30, 0, t) - Math.sin((frame + i * 20) / 20) * 6}px, 0)`,
            }}
          >
            <Stand x={-760 + i * 30} z={360 + i * 20} y={-140 - i * 26} width={40} height={60}>
              <MusicNotes size={38} color={i % 2 ? '#c3422c' : '#d98a3f'} style={{transform: `rotate(${-12 + i * 12}deg)`}} />
            </Stand>
          </div>
        );
      })}

      {/* ---------------- five constraint tags ---------------- */}
      {TAB_DEFS.map((tab, i) => {
        const t = ramp(frame, 0 + i * 6, 18 + i * 6, easeOut);
        const checked = checkT(i) > 0.5;
        return (
          <div
            key={tab.label}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              opacity: t,
              transform: `translate3d(0, ${lerp(24, 0, t)}px, 0)`,
            }}
          >
            <Stand x={-640 + i * 320} z={470 + i * 6} y={0} width={244} height={64}>
              <div style={{transform: `rotate(${i % 2 ? 2.4 : -2.4}deg)`}}>
                <Tag
                  text={tab.label}
                  icon={<TabIcons kind={tab.kind} color={tab.color} />}
                  color={tab.color}
                  width={244}
                  fontSize={27}
                  checked={checked}
                />
              </div>
            </Stand>
          </div>
        );
      })}
    </Stage>
  );
};
