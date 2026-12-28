import React from "react";

export type CharacterMood = "doubt" | "happy" | "pointing" | "shocked" | "calm" | "waving";

interface Character2DProps {
  mood: CharacterMood;
  frame: number;
  x?: number;
  y?: number;
  scale?: number;
  shirtColor?: string;
  hairColor?: string;
  skinColor?: string;
  holdingDoc?: boolean;
  holdingKey?: boolean;
}

export const Character2D: React.FC<Character2DProps> = ({
  mood,
  frame,
  x = 540,
  y = 1220,
  scale = 1,
  shirtColor = "#2563EB",
  hairColor = "#1E293B",
  skinColor = "#F3C6A5",
  holdingDoc = false,
  holdingKey = false,
}) => {
  const bob = Math.sin(frame * 0.12) * 5;
  const waveAngle = mood === "waving" ? Math.sin(frame * 0.25) * 18 - 35 : 0;
  const pointAngle = mood === "pointing" ? -42 + Math.sin(frame * 0.15) * 4 : 0;

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale})`}>
      {/* Sombra no chão */}
      <ellipse cx="0" cy="280" rx="95" ry="20" fill="rgba(15, 23, 42, 0.22)" />

      {/* Pernas */}
      <rect x="-48" y="130" width="36" height="135" rx="16" fill="#1E293B" />
      <rect x="12" y="130" width="36" height="135" rx="16" fill="#1E293B" />

      {/* Sapatos */}
      <ellipse cx="-30" cy="268" rx="28" ry="13" fill="#0F172A" />
      <ellipse cx="30" cy="268" rx="28" ry="13" fill="#0F172A" />

      {/* Tronco / Camisa */}
      <rect x="-66" y="-45" width="132" height="185" rx="34" fill={shirtColor} />
      {/* Gola */}
      <path d="M -24 -45 L 0 -18 L 24 -45 Z" fill="#FFFFFF" opacity="0.9" />

      {/* Braço esquerdo */}
      {mood === "shocked" ? (
        <g transform="translate(-62, -25) rotate(-135)">
          <rect x="-15" y="0" width="30" height="125" rx="15" fill={shirtColor} />
          <circle cx="0" cy="130" r="18" fill={skinColor} />
        </g>
      ) : (
        <g transform={`translate(-64, -25) rotate(${holdingDoc ? -22 : 12})`}>
          <rect x="-15" y="0" width="30" height="125" rx="15" fill={shirtColor} />
          <circle cx="0" cy="130" r="18" fill={skinColor} />
          {holdingDoc && (
            <g transform="translate(-38, 95) rotate(-10)">
              <rect x="0" y="0" width="72" height="92" rx="6" fill="#FFFFFF" stroke="#334155" strokeWidth="4" />
              <line x1="12" y1="22" x2="60" y2="22" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
              <line x1="12" y1="40" x2="54" y2="40" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
              <line x1="12" y1="58" x2="44" y2="58" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {/* Braço direito */}
      {mood === "shocked" ? (
        <g transform="translate(62, -25) rotate(135)">
          <rect x="-15" y="0" width="30" height="125" rx="15" fill={shirtColor} />
          <circle cx="0" cy="130" r="18" fill={skinColor} />
        </g>
      ) : mood === "waving" ? (
        <g transform={`translate(64, -25) rotate(${waveAngle - 110})`}>
          <rect x="-15" y="0" width="30" height="125" rx="15" fill={shirtColor} />
          <circle cx="0" cy="130" r="18" fill={skinColor} />
        </g>
      ) : mood === "pointing" ? (
        <g transform={`translate(64, -25) rotate(${pointAngle - 65})`}>
          <rect x="-15" y="0" width="30" height="125" rx="15" fill={shirtColor} />
          <circle cx="0" cy="130" r="18" fill={skinColor} />
        </g>
      ) : (
        <g transform={`translate(64, -25) rotate(${holdingKey ? -28 : -12})`}>
          <rect x="-15" y="0" width="30" height="125" rx="15" fill={shirtColor} />
          <circle cx="0" cy="130" r="18" fill={skinColor} />
          {holdingKey && (
            <g transform="translate(8, 122) rotate(35)">
              <circle cx="0" cy="0" r="14" fill="none" stroke="#F59E0B" strokeWidth="7" />
              <rect x="12" y="-4" width="34" height="8" rx="3" fill="#F59E0B" />
              <rect x="34" y="4" width="7" height="10" fill="#F59E0B" />
            </g>
          )}
        </g>
      )}

      {/* Pescoço */}
      <rect x="-18" y="-72" width="36" height="32" rx="10" fill={skinColor} />

      {/* Cabeça */}
      <circle cx="0" cy="-130" r="68" fill={skinColor} />

      {/* Cabelo */}
      <path
        d="M -68 -140 C -68 -205, 68 -205, 68 -140 C 55 -165, 25 -172, 0 -170 C -30 -172, -55 -162, -68 -140 Z"
        fill={hairColor}
      />

      {/* Orelhas */}
      <circle cx="-68" cy="-126" r="12" fill={skinColor} />
      <circle cx="68" cy="-126" r="12" fill={skinColor} />

      {/* Olhos */}
      <circle cx="-24" cy="-132" r={mood === "shocked" ? 9 : 7} fill="#0F172A" />
      <circle cx="24" cy="-132" r={mood === "shocked" ? 9 : 7} fill="#0F172A" />
      <circle cx="-22" cy="-134" r="2.5" fill="#FFFFFF" />
      <circle cx="26" cy="-134" r="2.5" fill="#FFFFFF" />

      {/* Sobrancelhas */}
      {mood === "doubt" && (
        <>
          <path d="M -38 -152 Q -24 -160 -10 -150" stroke={hairColor} strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 10 -146 Q 24 -152 38 -146" stroke={hairColor} strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      )}
      {mood === "shocked" && (
        <>
          <path d="M -38 -156 Q -24 -166 -10 -156" stroke={hairColor} strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 10 -156 Q 24 -166 38 -156" stroke={hairColor} strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      )}
      {(mood === "happy" || mood === "calm" || mood === "waving" || mood === "pointing") && (
        <>
          <path d="M -36 -150 Q -24 -156 -12 -150" stroke={hairColor} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M 12 -150 Q 24 -156 36 -150" stroke={hairColor} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Boca estática (sem sincronização) */}
      {mood === "happy" || mood === "waving" ? (
        <path d="M -20 -102 Q 0 -86 20 -102" stroke="#7C2D12" strokeWidth="5" fill="none" strokeLinecap="round" />
      ) : mood === "shocked" ? (
        <ellipse cx="0" cy="-98" rx="11" ry="14" fill="#7C2D12" />
      ) : mood === "doubt" ? (
        <path d="M -16 -98 Q 0 -104 16 -96" stroke="#7C2D12" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M -16 -100 Q 0 -92 16 -100" stroke="#7C2D12" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
