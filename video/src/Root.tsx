import React from 'react';
import { Composition } from 'remotion';
import { VideoExplicativo, VideoUsucapiao } from './Video';
import scenesData from './scenes-data.json';
import scenesUsucapiao from './scenes-usucapiao.json';

const FPS = 30;
const totalFrames = scenesData.reduce(
  (acc, s) => acc + Math.round(s.durationSec * FPS),
  0
);
const totalFramesUsucapiao = scenesUsucapiao.reduce(
  (acc, s) => acc + Math.round(s.durationSec * FPS),
  0
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VideoExplicativo"
        component={VideoExplicativo}
        durationInFrames={totalFrames}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="VideoUsucapiao"
        component={VideoUsucapiao}
        durationInFrames={totalFramesUsucapiao}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
