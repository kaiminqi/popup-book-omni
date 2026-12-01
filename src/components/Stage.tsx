import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, HEIGHT, WIDTH} from '../theme';

export const NOISE_URI = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="200" height="200" filter="url(#n)" opacity="0.6"/></svg>`,
)}`;

export type Camera = {
  /** 0 = eye level with the standing page, 90 = straight down on the table */
  elevation: number;
  zoom: number;
  /** screen position of the world origin (the book crease) */
  x: number;
  y: number;
  perspective?: number;
};

export const WoodBackdrop: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(168deg, #1a0d05 0%, #4a2b17 34%, #7a4d2a 52%, #3a2312 78%, #120a04 100%)`,
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage: `repeating-linear-gradient(179.4deg, rgba(10,5,1,0.45) 0px, rgba(10,5,1,0.45) 1px, rgba(255,255,255,0) 1px, rgba(255,255,255,0) 9px),
                          repeating-linear-gradient(180.6deg, rgba(120,76,38,0.22) 0px, rgba(120,76,38,0.22) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 17px)`,
        opacity: 0.35,
        mixBlendMode: 'multiply',
      }}
    />
    <AbsoluteFill
      style={{
        background: `radial-gradient(62% 50% at 48% 40%, rgba(224,158,88,0.5) 0%, rgba(160,100,48,0.24) 36%, rgba(0,0,0,0) 66%)`,
        mixBlendMode: 'screen',
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage: `url(${NOISE_URI})`,
        opacity: 0.16,
        mixBlendMode: 'overlay',
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(74% 70% at 50% 44%, rgba(0,0,0,0) 34%, rgba(0,0,0,0.55) 74%, rgba(0,0,0,0.86) 100%)',
      }}
    />
  </AbsoluteFill>
);

/** Warm key light + vignette that sits on top of the whole diorama. */
export const LightGrade: React.FC<{dim?: number}> = ({dim = 0}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(58% 44% at 50% 42%, rgba(255,206,138,0.16) 0%, rgba(255,180,90,0.05) 45%, rgba(0,0,0,0) 72%)`,
        mixBlendMode: 'screen',
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(82% 78% at 50% 42%, rgba(0,0,0,0) 46%, rgba(0,0,0,0.38) 80%, rgba(0,0,0,0.72) 100%)',
        opacity: 0.88 + dim * 0.12,
      }}
    />
  </AbsoluteFill>
);

export const Stage: React.FC<{camera: Camera; children: React.ReactNode}> = ({
  camera,
  children,
}) => {
  const {elevation, zoom, x, y, perspective = 3200} = camera;
  return (
    <AbsoluteFill style={{backgroundColor: C.woodShadow, overflow: 'hidden'}}>
      <WoodBackdrop />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective,
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: 0,
            height: 0,
            transformStyle: 'preserve-3d',
            transform: `translateZ(0px) rotateX(${-elevation}deg) scale(${zoom})`,
          }}
        >
          {children}
        </div>
      </div>
      <LightGrade />
    </AbsoluteFill>
  );
};

/** A flat surface lying on the table (a book page, a cover, the table itself). */
export const Panel: React.FC<{
  x?: number;
  z?: number;
  y?: number;
  width: number;
  depth: number;
  rotate?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({x = 0, z = 0, y = 0, width, depth, rotate = 0, style, children}) => (
  <div
    style={{
      position: 'absolute',
      left: -width / 2,
      top: y,
      width,
      height: depth,
      transformStyle: 'preserve-3d',
      transformOrigin: '50% 0%',
      transform: `translate3d(${x}px, 0px, ${z}px) rotateX(90deg) rotateZ(${rotate}deg)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** A standing cut-out / page rising from the table. */
export const Stand: React.FC<{
  x?: number;
  z?: number;
  width: number;
  height: number;
  y?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({x = 0, z = 0, width, height, y = 0, style, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x - width / 2,
      top: y - height,
      width,
      height,
      transformStyle: 'preserve-3d',
      transform: `translate3d(0px, 0px, ${z}px)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Soft light-reddish shadow projected on the table. */
export const FloorShadow: React.FC<{
  x: number;
  z: number;
  width: number;
  depth: number;
  opacity?: number;
  rotate?: number;
  blur?: number;
}> = ({x, z, width, depth, opacity = 0.5, rotate = 0, blur = 18}) => (
  <Panel x={x} z={z} y={2} width={width} depth={depth} rotate={rotate}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(50% 50% at 50% 50%, rgba(24,10,2,0.95) 0%, rgba(31,14,4,0.7) 45%, rgba(0,0,0,0) 72%)',
        opacity,
        filter: `blur(${blur}px)`,
      }}
    />
  </Panel>
);

export const PAPER_BG = `linear-gradient(178deg, #fdf7e6 0%, #f6ebd2 45%, #eddfc0 100%)`;

/** Soft contact shadow sitting on the table under an object. */
export const ContactShadow: React.FC<{
  x: number;
  z: number;
  y?: number;
  width: number;
  height?: number;
  opacity?: number;
  skew?: number;
}> = ({x, z, y = 2, width, height = 92, opacity = 0.5, skew = -14}) => (
  <div
    style={{
      position: 'absolute',
      left: x - width / 2,
      top: y - height / 2,
      width,
      height,
      transform: `translate3d(0px, 0px, ${z}px) skewX(${skew}deg)`,
      background:
        'radial-gradient(50% 50% at 50% 50%, rgba(16,7,2,0.92) 0%, rgba(20,9,3,0.6) 42%, rgba(0,0,0,0) 74%)',
      filter: 'blur(12px)',
      opacity,
      pointerEvents: 'none',
    }}
  />
);

export const PaperTexture: React.FC<{opacity?: number}> = ({opacity = 0.1}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(${NOISE_URI})`,
      opacity,
      mixBlendMode: 'multiply',
      pointerEvents: 'none',
    }}
  />
);

export const grain = (opacity = 0.12): React.CSSProperties => ({
  backgroundImage: `url(${NOISE_URI})`,
  opacity,
  mixBlendMode: 'multiply',
});

export const CENTER = {w: WIDTH / 2, h: HEIGHT / 2};
