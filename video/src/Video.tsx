import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import scenesData from './scenes-data.json';
import scenesUsucapiao from './scenes-usucapiao.json';
import { SceneArtwork } from './SceneArtwork';

interface CaptionWord {
  text: string;
  startMs: number;
  endMs: number;
}

interface SceneItem {
  id: string;
  text: string;
  keywords: string[];
  audioFile: string;
  durationSec: number;
  captions: CaptionWord[];
}

const SceneView: React.FC<{ scene: SceneItem }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Zoom lento de aproximação em toda cena
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.06], {
    extrapolateRight: 'clamp',
  });

  const currentMs = (frame / fps) * 1000;

  // Agrupa palavras em blocos de até 5 palavras para legenda limpa e grande
  const words = scene.captions;
  let activePhrase = '';
  for (let i = 0; i < words.length; i += 5) {
    const chunk = words.slice(i, i + 5);
    const start = chunk[0]?.startMs ?? 0;
    const end = chunk[chunk.length - 1]?.endMs ?? 0;
    if (currentMs >= start && currentMs <= end + 350) {
      activePhrase = chunk.map((w) => w.text).join(' ');
      break;
    }
  }
  if (!activePhrase && words.length > 0 && currentMs < words[0].startMs) {
    activePhrase = words.slice(0, 5).map((w) => w.text).join(' ');
  }

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #0B2D4D 0%, #133E68 55%, #0F172A 100%)',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      }}
    >
      <Audio src={staticFile(scene.audioFile)} />

      {/* Fundo com silhueta urbana sutil */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, opacity: 0.14 }}
      >
        <rect x="40" y="1380" width="160" height="540" fill="#FFFFFF" />
        <rect x="230" y="1260" width="190" height="660" fill="#FFFFFF" />
        <rect x="450" y="1420" width="170" height="500" fill="#FFFFFF" />
        <rect x="650" y="1300" width="200" height="620" fill="#FFFFFF" />
        <rect x="880" y="1400" width="160" height="520" fill="#FFFFFF" />
      </svg>

      {/* Conteúdo animado com zoom lento */}
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 60,
          paddingRight: 60,
        }}
      >
        {/* Palavras-chave no topo */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 18,
            marginBottom: 60,
          }}
        >
          {scene.keywords.map((kw, idx) => {
            const s = spring({
              frame: Math.max(0, frame - idx * 10),
              fps,
              config: { damping: 12, stiffness: 130 },
            });
            return (
              <div
                key={kw}
                style={{
                  transform: `scale(${s})`,
                  backgroundColor: '#2E9E6B',
                  color: '#FFFFFF',
                  fontSize: 44,
                  fontWeight: 900,
                  padding: '18px 34px',
                  borderRadius: 18,
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
                  textAlign: 'center',
                }}
              >
                {kw}
              </div>
            );
          })}
        </div>

        {/* Ilustração SVG 2D */}
        <div>
          <SceneArtwork sceneId={scene.id} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const VideoExplicativo: React.FC = () => {
  const { fps } = useVideoConfig();
  let offset = 0;

  return (
    <AbsoluteFill>
      {(scenesData as SceneItem[]).map((scene) => {
        const durFrames = Math.round(scene.durationSec * fps);
        const from = offset;
        offset += durFrames;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={durFrames}>
            <SceneView scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const VideoUsucapiao: React.FC = () => {
  const { fps } = useVideoConfig();
  let offset = 0;

  return (
    <AbsoluteFill>
      {(scenesUsucapiao as SceneItem[]).map((scene) => {
        const durFrames = Math.round(scene.durationSec * fps);
        const from = offset;
        offset += durFrames;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={durFrames}>
            <SceneView scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
