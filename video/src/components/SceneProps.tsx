import React from "react";
import { spring, useVideoConfig } from "remotion";

interface StampProps {
  text: string;
  frame: number;
  x: number;
  y: number;
  color?: string;
  bgColor?: string;
  rotate?: number;
  delay?: number;
}

export const StampBadge: React.FC<StampProps> = ({
  text,
  frame,
  x,
  y,
  color = "#FFFFFF",
  bgColor = "#DC2626",
  rotate = -6,
  delay = 12,
}) => {
  const { fps } = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${s})`}>
      <rect
        x="-220"
        y="-62"
        width="440"
        height="124"
        rx="22"
        fill={bgColor}
        stroke="#FFFFFF"
        strokeWidth="8"
      />
      <text
        x="0"
        y="18"
        textAnchor="middle"
        fill={color}
        fontSize="48"
        fontWeight="900"
        fontFamily="sans-serif"
      >
        {text}
      </text>
    </g>
  );
};

export const RedCross: React.FC<{ frame: number; x: number; y: number; delay?: number }> = ({
  frame,
  x,
  y,
  delay = 25,
}) => {
  const { fps } = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 10, stiffness: 200 },
  });

  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <line x1="-90" y1="-90" x2="90" y2="90" stroke="#DC2626" strokeWidth="32" strokeLinecap="round" />
      <line x1="90" y1="-90" x2="-90" y2="90" stroke="#DC2626" strokeWidth="32" strokeLinecap="round" />
    </g>
  );
};
