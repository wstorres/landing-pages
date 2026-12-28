import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { TOTAL_FRAMES } from "./scenes-contrato";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="VideoExplicativo"
      component={Video}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
