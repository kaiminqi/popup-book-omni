import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Subtitles} from './components/Subtitle';
import {BoxScene} from './scenes/BoxScene';
import {TableScene} from './scenes/TableScene';
import {BookScene} from './scenes/BookScene';
import {ContrastScene} from './scenes/ContrastScene';
import {TopScene, FinaleScene} from './scenes/TopScene';
import {C} from './theme';

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.woodShadow}}>
      <Sequence from={0} durationInFrames={120} name="01-box">
        <BoxScene />
      </Sequence>
      <Sequence from={120} durationInFrames={132} name="02-cover">
        <TableScene />
      </Sequence>
      <Sequence from={252} durationInFrames={528} name="03-popup-book">
        <BookScene />
      </Sequence>
      <Sequence from={780} durationInFrames={180} name="04-contrast">
        <ContrastScene />
      </Sequence>
      <Sequence from={960} durationInFrames={150} name="05-overhead">
        <TopScene />
      </Sequence>
      <Sequence from={1110} durationInFrames={36} name="06-finale">
        <FinaleScene />
      </Sequence>
      <Subtitles frame={frame} />
    </AbsoluteFill>
  );
};
