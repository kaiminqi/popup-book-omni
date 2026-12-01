import React from 'react';
import {C, FONT_SERIF} from '../theme';

/* ---------------------------------- 海面立体插画 --------------------------------- */

export const SeaScene: React.FC<{beam?: number; width?: number | string; height?: number | string}> = ({
  beam = 0,
  width = 900,
  height = 380,
}) => {
  const beamSweep = -8 + beam * 16;
  return (
    <svg
      viewBox="0 0 900 380"
      width={width}
      height={height}
      style={{display: 'block'}}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b4f55" />
          <stop offset="26%" stopColor="#12696a" />
          <stop offset="52%" stopColor="#2b8a7d" />
          <stop offset="72%" stopColor="#79a97c" />
          <stop offset="84%" stopColor="#c9955a" />
          <stop offset="100%" stopColor="#8a5b32" />
        </linearGradient>
        <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fdf6d8" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#f7e9bd" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f7e9bd" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moonBody" cx="0.38" cy="0.34" r="0.72">
          <stop offset="0%" stopColor="#fffaea" />
          <stop offset="62%" stopColor="#f5ebc9" />
          <stop offset="100%" stopColor="#e6d8ac" />
        </radialGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c837e" />
          <stop offset="55%" stopColor="#3a9a8e" />
          <stop offset="100%" stopColor="#57b1a1" />
        </linearGradient>
        <linearGradient id="cliff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a2a18" />
          <stop offset="100%" stopColor="#2a160c" />
        </linearGradient>
        <linearGradient id="beamGrad" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stopColor="#ffe9a8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffe9a8" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0c089" />
          <stop offset="100%" stopColor="#c9a169" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="900" height="380" fill="url(#sky)" />

      {/* stars */}
      {[
        [80, 38],
        [140, 82],
        [330, 34],
        [410, 62],
        [560, 26],
        [620, 76],
        [720, 48],
        [500, 96],
        [860, 60],
        [670, 30],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 3 === 0 ? 2.2 : 1.5} fill="#f8efc9" opacity={0.55} />
      ))}

      {/* moon */}
      <circle cx="248" cy="96" r="118" fill="url(#moonGlow)" />
      <circle cx="248" cy="96" r="56" fill="url(#moonBody)" />
      <ellipse cx="231" cy="82" rx="10" ry="7" fill="#e2d3a5" opacity="0.55" />
      <ellipse cx="266" cy="112" rx="13" ry="9" fill="#e2d3a5" opacity="0.45" />
      <ellipse cx="259" cy="72" rx="7" ry="5" fill="#e2d3a5" opacity="0.4" />

      {/* far mountains */}
      <path
        d="M0 219 L90 197 L150 209 L210 191 L268 211 L330 194 L392 214 L450 199 L520 217 L590 202 L660 219 L900 211 L900 238 L0 238 Z"
        fill="#1a5157"
        opacity="0.95"
      />
      {/* near mountains */}
      <path
        d="M0 232 L70 218 L130 229 L196 214 L250 232 L316 218 L380 235 L440 222 L520 235 L600 223 L676 237 L760 226 L900 236 L900 250 L0 250 Z"
        fill="#123f45"
      />

      {/* sea */}
      <rect x="0" y="219" width="900" height="70" fill="url(#sea)" />
      {/* scalloped waves */}
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(0 ${226 + row * 15})`}>
          {Array.from({length: 13}).map((_, i) => (
            <path
              key={i}
              d={`M${i * 70 + (row % 2 ? 22 : 0)} 9 q 17 -9 34 0`}
              stroke="#8fd6c6"
              strokeWidth="3.2"
              fill="none"
              opacity={0.75 - row * 0.13}
              strokeLinecap="round"
            />
          ))}
        </g>
      ))}
      <rect x="0" y="219" width="900" height="2.4" fill="#0f4a4d" opacity="0.4" />

      {/* village houses */}
      {[
        {x: 36, roof: '#c04a37'},
        {x: 96, roof: '#2f7268'},
        {x: 152, roof: '#8b5aa2'},
        {x: 208, roof: '#c98b3a'},
        {x: 262, roof: '#b9503f'},
      ].map((h, i) => (
        <g key={i}>
          <rect x={h.x} y={190} width={48} height={32} fill="#efe3c5" />
          <path d={`M${h.x - 6} 191 L${h.x + 24} 176 L${h.x + 54} 191 Z`} fill={h.roof} />
          <rect x={h.x + 10} y={200} width={11} height={9} fill="#8fa79b" opacity="0.75" />
          <rect x={h.x + 29} y={200} width={11} height={9} fill="#8fa79b" opacity="0.75" />
          <rect x={h.x} y={219} width={48} height={3} fill="#cbb999" />
        </g>
      ))}

      {/* rocky cliff */}
      <path
        d="M652 222 L676 190 L700 181 L724 190 L748 172 L790 166 L836 175 L868 170 L900 181 L900 300 L652 300 Z"
        fill="url(#cliff)"
      />
      <path d="M676 190 L700 181 L724 190 L712 213 L688 215 Z" fill="#5a3620" opacity="0.7" />

      {/* lighthouse */}
      <g>
        <path d="M772 172 L788 106 L812 106 L828 172 Z" fill="#f2e6c8" />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${774 + i * 5} ${158 - i * 17} L${826 - i * 5} ${158 - i * 17} L${824 - i * 5} ${148 - i * 17} L${776 + i * 5} ${148 - i * 17} Z`}
            fill="#c3422c"
          />
        ))}
        <rect x="780" y="99" width="40" height="8" fill="#3b2416" />
        <rect x="786" y="86" width="28" height="15" fill="#33200f" />
        <rect x="790" y="89" width="20" height="9" fill="#ffdd8a" />
        <path d="M792 86 L800 78 L808 86 Z" fill="#c3422c" />
        <rect x="800" y="70" width="2" height="10" fill="#33200f" />
      </g>
      {/* beam */}
      <g transform={`rotate(${beamSweep} 800 96)`} opacity="0.85">
        <path d="M800 96 L470 52 L470 140 Z" fill="url(#beamGrad)" />
        <path d="M800 96 L530 72 L530 120 Z" fill="#ffe9a8" opacity="0.18" />
      </g>
      <circle cx="800" cy="96" r="14" fill="#ffe9a8" opacity="0.5" />

      {/* shore */}
      <path
        d="M0 296 Q120 288 240 297 Q360 306 480 296 Q600 286 720 297 Q810 302 900 295 L900 330 L0 330 Z"
        fill="url(#sand)"
      />
      {/* grass strip with little plants */}
      <path d="M0 302 Q450 289 900 302 L900 313 Q450 300 0 313 Z" fill="#3f6b47" />
      {Array.from({length: 22}).map((_, i) => (
        <path
          key={i}
          d={`M${18 + i * 40} 305 q 6 -9 12 0`}
          stroke="#2d5a3a"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      ))}

      {/* foreground sand band */}
      <rect x="0" y="330" width="900" height="50" fill="#d9b67e" />
      <rect x="0" y="330" width="900" height="2" fill="#b89358" opacity="0.7" />

      {/* paper cut edge */}
      <rect x="0" y="0" width="900" height="380" fill="none" stroke="#bfa87f" strokeWidth="2" opacity="0.35" />
    </svg>
  );
};

/* ------------------------------------ 小女孩 ----------------------------------- */

export const Girl: React.FC<{height?: number}> = ({height = 170}) => (
  <svg viewBox="0 0 120 200" width={height * 0.6} height={height} style={{display: 'block'}}>
    <ellipse cx="60" cy="196" rx="40" ry="5" fill="#3a2513" opacity="0.45" />
    {/* legs */}
    <rect x="48" y="140" width="9" height="46" fill="#3b2a20" />
    <rect x="63" y="140" width="9" height="46" fill="#3b2a20" />
    <rect x="44" y="180" width="17" height="12" rx="3" fill="#c04a37" />
    <rect x="59" y="180" width="17" height="12" rx="3" fill="#c04a37" />
    {/* coat */}
    <path d="M38 96 L82 96 L88 148 L32 148 Z" fill="#efbe3f" />
    <path d="M38 96 L82 96 L80 108 L40 108 Z" fill="#f6d268" />
    {/* arms */}
    <path d="M38 100 L24 132 L32 136 L44 112 Z" fill="#efbe3f" />
    <path d="M82 100 L96 132 L88 136 L76 112 Z" fill="#efbe3f" />
    <circle cx="27" cy="136" r="5" fill="#e8c79c" />
    <circle cx="93" cy="136" r="5" fill="#e8c79c" />
    {/* collar */}
    <path d="M48 96 L60 112 L72 96 Z" fill="#f7efdc" />
    {/* head */}
    <circle cx="60" cy="74" r="24" fill="#f2d7b3" />
    <path d="M36 74 Q36 44 60 44 Q84 44 84 74 Q84 62 74 58 Q60 50 46 58 Q36 62 36 74 Z" fill="#2c2119" />
    <path d="M36 70 Q34 92 42 96 Q38 78 40 70 Z" fill="#2c2119" />
    <path d="M84 70 Q86 92 78 96 Q82 78 80 70 Z" fill="#2c2119" />
    {/* headband */}
    <path d="M37 60 Q60 48 83 60 L83 66 Q60 55 37 66 Z" fill="#c04a37" />
    {/* face */}
    <circle cx="52" cy="76" r="2.6" fill="#2c2119" />
    <circle cx="68" cy="76" r="2.6" fill="#2c2119" />
    <path d="M56 86 q4 4 8 0" stroke="#a4634a" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

/* ------------------------------------ 小火车 ----------------------------------- */

export const Train: React.FC<{width?: number}> = ({width = 150}) => (
  <svg viewBox="0 0 200 120" width={width} height={width * 0.6} style={{display: 'block'}}>
    <ellipse cx="100" cy="112" rx="82" ry="6" fill="#2a1a0f" opacity="0.4" />
    <rect x="30" y="44" width="118" height="46" rx="4" fill="#3a3226" />
    <rect x="30" y="44" width="118" height="10" fill="#4d4433" />
    <rect x="44" y="18" width="34" height="30" rx="3" fill="#2c2620" />
    <rect x="52" y="10" width="18" height="12" fill="#c04a37" />
    <circle cx="104" cy="34" r="13" fill="#e0a347" />
    <rect x="140" y="26" width="18" height="26" rx="2" fill="#2c2620" />
    <circle cx="52" cy="94" r="15" fill="#221a12" />
    <circle cx="52" cy="94" r="6" fill="#7a6a52" />
    <circle cx="100" cy="96" r="12" fill="#221a12" />
    <circle cx="100" cy="96" r="5" fill="#7a6a52" />
    <circle cx="140" cy="94" r="13" fill="#221a12" />
    <circle cx="140" cy="94" r="5" fill="#7a6a52" />
    <rect x="18" y="104" width="170" height="5" rx="2" fill="#4a3826" />
  </svg>
);

/* ------------------------------------ 火箭 ------------------------------------ */

export const Rocket: React.FC<{width?: number}> = ({width = 110}) => (
  <svg viewBox="0 0 120 190" width={width} height={width * 1.5} style={{display: 'block'}}>
    <ellipse cx="60" cy="186" rx="34" ry="5" fill="#2a1a0f" opacity="0.4" />
    <path d="M60 4 Q88 52 88 118 L32 118 Q32 52 60 4 Z" fill="#efe3c9" />
    <path d="M60 4 Q88 52 88 118 L60 118 Z" fill="#e2d3b4" />
    <path d="M32 96 L16 138 L32 132 Z" fill="#c04a37" />
    <path d="M88 96 L104 138 L88 132 Z" fill="#c04a37" />
    <circle cx="60" cy="52" r="12" fill="#4d7fa6" stroke="#c9b28a" strokeWidth="3" />
    <rect x="32" y="118" width="56" height="12" fill="#c04a37" />
    <path d="M44 130 L60 176 L76 130 Z" fill="#e0a347" opacity="0.9" />
    <path d="M52 130 L60 160 L68 130 Z" fill="#f6dd8f" opacity="0.9" />
  </svg>
);

/* ------------------------------------ 老电脑 ----------------------------------- */

export const Computer: React.FC<{width?: number}> = ({width = 150}) => (
  <svg viewBox="0 0 190 140" width={width} height={width * 0.74} style={{display: 'block'}}>
    <ellipse cx="95" cy="134" rx="72" ry="5" fill="#2a1a0f" opacity="0.4" />
    <rect x="34" y="24" width="120" height="82" rx="8" fill="#cfc4a8" />
    <rect x="46" y="34" width="96" height="62" rx="4" fill="#123a2b" />
    <rect x="54" y="44" width="52" height="4" fill="#6fd3a2" opacity="0.85" />
    <rect x="54" y="54" width="72" height="4" fill="#6fd3a2" opacity="0.7" />
    <rect x="54" y="64" width="40" height="4" fill="#6fd3a2" opacity="0.6" />
    <rect x="54" y="74" width="60" height="4" fill="#6fd3a2" opacity="0.5" />
    <rect x="30" y="106" width="132" height="20" rx="4" fill="#bdb094" />
    <rect x="40" y="110" width="66" height="12" rx="2" fill="#9a8d70" />
    <rect x="118" y="110" width="34" height="12" rx="2" fill="#9a8d70" />
  </svg>
);

/* ---------------------------------- 留声机/音箱 ---------------------------------- */

export const Gramophone: React.FC<{width?: number}> = ({width = 120}) => (
  <svg viewBox="0 0 160 150" width={width} height={width * 0.94} style={{display: 'block'}}>
    <ellipse cx="80" cy="146" rx="58" ry="5" fill="#2a1a0f" opacity="0.4" />
    <ellipse cx="78" cy="120" rx="44" ry="16" fill="#5b3d80" />
    <rect x="36" y="112" width="84" height="20" rx="6" fill="#4a3068" />
    <path d="M64 110 L64 56 L74 56 L74 110 Z" fill="#3b2a20" />
    <path d="M74 58 L134 34 L146 46 L86 74 Z" fill="#7b5aa6" />
    <path d="M134 34 L146 46 L140 52 L130 40 Z" fill="#8f6fbd" />
    <ellipse cx="74" cy="106" rx="16" ry="6" fill="#e0a347" />
  </svg>
);

export const Speaker: React.FC<{width?: number}> = ({width = 100}) => (
  <svg viewBox="0 0 90 160" width={width} height={width * 1.78} style={{display: 'block'}}>
    <ellipse cx="45" cy="156" rx="34" ry="5" fill="#2a1a0f" opacity="0.4" />
    <rect x="6" y="14" width="78" height="138" rx="8" fill="#efe3c9" />
    {Array.from({length: 5}).map((_, i) => (
      <rect key={i} x="6" y={14 + i * 28} width="78" height="14" fill="#c04a37" />
    ))}
    <rect x="6" y="14" width="78" height="138" rx="8" fill="none" stroke="#b9a27a" strokeWidth="2" />
  </svg>
);

export const MusicNotes: React.FC<{size?: number; color?: string; style?: React.CSSProperties}> = ({
  size = 34,
  color = '#d0614c',
  style,
}) => (
  <svg viewBox="0 0 40 60" width={size} height={size * 1.5} style={style}>
    <path d="M10 46 L10 8 L34 2 L34 40" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" />
    <ellipse cx="6" cy="47" rx="7" ry="6" fill={color} />
    <ellipse cx="30" cy="41" rx="7" ry="6" fill={color} />
  </svg>
);

/* ------------------------------------ 标签 ------------------------------------ */

export const Tag: React.FC<{
  text: string;
  icon?: React.ReactNode;
  color?: string;
  checked?: boolean;
  width?: number;
  fontSize?: number;
}> = ({text, icon, color = C.teal, checked = false, width = 176, fontSize = 22}) => (
  <div
    style={{
      position: 'relative',
      width,
      background: `linear-gradient(180deg, ${C.paperLight} 0%, ${C.paperShade} 100%)`,
      border: `1px solid rgba(160,140,110,0.55)`,
      borderRadius: 3,
      padding: '10px 12px 12px',
      boxShadow: '0 8px 16px rgba(20,10,2,0.35)',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: FONT_SERIF,
      color: '#2b2117',
      fontSize,
      fontWeight: 600,
      letterSpacing: 0.5,
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 4,
        background: color,
        opacity: 0.85,
      }}
    />
    {icon ? <div style={{display: 'flex', alignItems: 'center'}}>{icon}</div> : null}
    <div style={{whiteSpace: 'nowrap'}}>{text}</div>
    {checked ? (
      <svg viewBox="0 0 30 30" width="26" height="26" style={{marginLeft: 2}}>
        <path d="M5 16 L12 23 L25 7" stroke="#c8422c" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ) : null}
  </div>
);
