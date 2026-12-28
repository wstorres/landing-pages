import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SCENES_CONTRATO, SceneConfig } from "./scenes-contrato";
import { SceneBackground } from "./components/SceneBackgrounds";
import { Character2D } from "./components/Character2D";
import { RedCross, StampBadge } from "./components/SceneProps";

const SceneView: React.FC<{ scene: SceneConfig }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, scene.durationInFrames], [1, 1.08], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0F172A" }}>
      <Audio src={staticFile(scene.audioFile)} />
      <svg
        viewBox="0 0 1080 1920"
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoom})`,
          transformOrigin: "center center",
        }}
      >
        <SceneBackground sceneId={scene.id} />

        {scene.id === "cena1" && (
          <>
            <Character2D mood="doubt" frame={frame} x={540} y={1320} scale={1.15} holdingDoc />
            <StampBadge text={scene.stampText} frame={frame} x={540} y={420} bgColor="#D97706" />
          </>
        )}

        {scene.id === "cena2" && (
          <>
            <Character2D
              mood="happy"
              frame={frame}
              x={540}
              y={1340}
              scale={1.15}
              shirtColor="#16A34A"
              holdingDoc
              holdingKey
            />
            <StampBadge text={scene.stampText} frame={frame} x={540} y={360} bgColor="#DC2626" />
          </>
        )}

        {scene.id === "cena3" && (
          <>
            <Character2D
              mood="pointing"
              frame={frame}
              x={380}
              y={1340}
              scale={1.12}
              shirtColor="#1D4ED8"
            />
            <StampBadge text={scene.stampText} frame={frame} x={680} y={420} bgColor="#1E3A8A" rotate={4} />
          </>
        )}

        {scene.id === "cena4" && (
          <>
            <Character2D
              mood="shocked"
              frame={frame}
              x={540}
              y={1340}
              scale={1.15}
              shirtColor="#B91C1C"
            />
            <StampBadge text={scene.stampText} frame={frame} x={540} y={430} bgColor="#DC2626" />
            <RedCross frame={frame} x={540} y={760} delay={30} />
          </>
        )}

        {scene.id === "cena5" && (
          <>
            <Character2D
              mood="calm"
              frame={frame}
              x={340}
              y={1220}
              scale={1.05}
              shirtColor="#0F766E"
              holdingDoc
            />
            <Character2D
              mood="pointing"
              frame={frame}
              x={740}
              y={1220}
              scale={1.05}
              shirtColor="#1E40AF"
              hairColor="#451A03"
            />
            <StampBadge text={scene.stampText} frame={frame} x={540} y={360} bgColor="#0F766E" rotate={-3} />
          </>
        )}

        {scene.id === "cena6" && (
          <>
            <Character2D
              mood="happy"
              frame={frame}
              x={540}
              y={1340}
              scale={1.15}
              shirtColor="#0284C7"
              holdingDoc
            />
            <StampBadge text={scene.stampText} frame={frame} x={540} y={360} bgColor="#16A34A" rotate={3} />
          </>
        )}

        {scene.id === "cena7" && (
          <>
            <Character2D
              mood="waving"
              frame={frame}
              x={540}
              y={1350}
              scale={1.18}
              shirtColor="#2563EB"
            />
            <StampBadge
              text={scene.stampText}
              frame={frame}
              x={540}
              y={380}
              bgColor="#1E40AF"
              rotate={0}
              delay={8}
            />
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  let offset = 0;
  return (
    <AbsoluteFill>
      {SCENES_CONTRATO.map((scene) => {
        const from = offset;
        offset += scene.durationInFrames;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={scene.durationInFrames}>
            <SceneView scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
