import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const SceneArtwork: React.FC<{ sceneId: string }> = ({ sceneId }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = (delayFrames = 8) =>
    spring({
      frame: Math.max(0, frame - delayFrames),
      fps,
      config: { damping: 12, stiffness: 120 },
    });

  if (sceneId === 'cena1' || sceneId === 'u1') {
    const s1 = pop(5);
    const s2 = pop(18);
    return (
      <svg width="680" height="520" viewBox="0 0 680 520">
        {/* Terreno / Lote */}
        <g transform={`translate(340, 290) scale(${0.85 + 0.15 * s1}) translate(-340, -290)`} opacity={s1}>
          <polygon points="120,340 340,230 560,340 340,450" fill="#BBF7D0" stroke="#16A34A" strokeWidth="6" />
          <rect x="260" y="210" width="160" height="110" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="6" />
          <polygon points="240,215 340,145 440,215" fill="#F97316" stroke="#0F172A" strokeWidth="6" />
        </g>
        {/* Contrato de papel com ponto de interrogação */}
        <g transform={`translate(480, 170) scale(${s2}) translate(-480, -170)`}>
          <rect x="410" y="80" width="140" height="180" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="6" />
          <line x1="435" y1="120" x2="525" y2="120" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
          <line x1="435" y1="150" x2="510" y2="150" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
          <line x1="435" y1="180" x2="525" y2="180" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
          <circle cx="535" cy="95" r="34" fill="#EF4444" stroke="#0F172A" strokeWidth="5" />
          <text x="535" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900">?</text>
        </g>
      </svg>
    );
  }

  if (sceneId === 'cena2') {
    const doc = pop(4);
    const xMark = pop(22);
    return (
      <svg width="680" height="520" viewBox="0 0 680 520">
        <g transform={`translate(340, 260) scale(${doc}) translate(-340, -260)`}>
          <rect x="200" y="90" width="280" height="340" rx="20" fill="#FFFFFF" stroke="#0F172A" strokeWidth="8" />
          <text x="340" y="160" textAnchor="middle" fill="#0F172A" fontSize="34" fontWeight="900">CONTRATO</text>
          <line x1="245" y1="200" x2="435" y2="200" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
          <line x1="245" y1="240" x2="435" y2="240" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
          <line x1="245" y1="280" x2="395" y2="280" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
          <rect x="245" y="330" width="190" height="55" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" />
          <text x="340" y="366" textAnchor="middle" fill="#B45309" fontSize="24" fontWeight="800">SEM REGISTRO</text>
        </g>
        {/* X Vermelho */}
        <g transform={`translate(340, 260) scale(${xMark}) translate(-340, -260)`} opacity={xMark}>
          <line x1="210" y1="130" x2="470" y2="390" stroke="#DC2626" strokeWidth="26" strokeLinecap="round" />
          <line x1="470" y1="130" x2="210" y2="390" stroke="#DC2626" strokeWidth="26" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (sceneId === 'cena3') {
    const bank = pop(5);
    const lock = pop(20);
    return (
      <svg width="680" height="520" viewBox="0 0 680 520">
        <g transform={`translate(340, 260) scale(${bank}) translate(-340, -260)`}>
          <polygon points="140,180 340,80 540,180" fill="#E2E8F0" stroke="#0F172A" strokeWidth="8" />
          <rect x="160" y="180" width="360" height="220" fill="#FFFFFF" stroke="#0F172A" strokeWidth="8" />
          <rect x="200" y="210" width="40" height="160" fill="#CBD5E1" stroke="#0F172A" strokeWidth="5" />
          <rect x="320" y="210" width="40" height="160" fill="#CBD5E1" stroke="#0F172A" strokeWidth="5" />
          <rect x="440" y="210" width="40" height="160" fill="#CBD5E1" stroke="#0F172A" strokeWidth="5" />
          <rect x="130" y="400" width="420" height="30" rx="6" fill="#0F172A" />
        </g>
        <g transform={`translate(340, 290) scale(${lock}) translate(-340, -290)`}>
          <circle cx="340" cy="290" r="85" fill="#DC2626" stroke="#FFFFFF" strokeWidth="8" />
          <line x1="295" y1="245" x2="385" y2="335" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
          <line x1="385" y1="245" x2="295" y2="335" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (sceneId === 'cena4') {
    const warn = pop(6);
    const cadeado = pop(20);
    return (
      <svg width="680" height="520" viewBox="0 0 680 520">
        <g transform={`translate(240, 260) scale(${warn}) translate(-240, -260)`}>
          <polygon points="240,110 380,360 100,360" fill="#FACC15" stroke="#0F172A" strokeWidth="8" strokeLinejoin="round" />
          <text x="240" y="320" textAnchor="middle" fill="#0F172A" fontSize="130" fontWeight="900">!</text>
        </g>
        <g transform={`translate(460, 270) scale(${cadeado}) translate(-460, -270)`}>
          <path d="M410,220 V170 C410,135 510,135 510,170 V220" fill="none" stroke="#0F172A" strokeWidth="18" strokeLinecap="round" />
          <rect x="380" y="220" width="160" height="140" rx="20" fill="#EF4444" stroke="#0F172A" strokeWidth="8" />
          <circle cx="460" cy="285" r="18" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (sceneId === 'cena5' || sceneId === 'u2' || sceneId === 'u4') {
    const c1 = pop(5);
    const c2 = pop(16);
    const c3 = pop(28);
    return (
      <svg width="680" height="520" viewBox="0 0 680 520">
        {[
          { y: 110, label: 'ESCRITURA DEFINITIVA', s: c1 },
          { y: 230, label: 'ADJUDICAÇÃO COMPULSÓRIA', s: c2 },
          { y: 350, label: 'USUCAPIÃO', s: c3 },
        ].map((item) => (
          <g key={item.label} transform={`translate(340, ${item.y + 45}) scale(${item.s}) translate(-340, -${item.y + 45})`}>
            <rect x="80" y={item.y} width="520" height="90" rx="18" fill="#FFFFFF" stroke="#16A34A" strokeWidth="6" />
            <circle cx="135" cy={item.y + 45} r="24" fill="#16A34A" />
            <path d={`M123,${item.y + 45} L132,${item.y + 54} L148,${item.y + 36}`} fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <text x="180" y={item.y + 54} fill="#0F172A" fontSize="24" fontWeight="900">{item.label}</text>
          </g>
        ))}
      </svg>
    );
  }

  if (sceneId === 'cena6' || sceneId === 'u3' || sceneId === 'u5' || sceneId === 'u6') {
    const folder = pop(6);
    const glass = pop(20);
    return (
      <svg width="680" height="520" viewBox="0 0 680 520">
        <g transform={`translate(320, 260) scale(${folder}) translate(-320, -260)`}>
          <path d="M140,140 H280 L310,180 H520 V390 H140 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="8" strokeLinejoin="round" />
          <rect x="170" y="210" width="320" height="150" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="5" />
          <line x1="200" y1="250" x2="450" y2="250" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
          <line x1="200" y1="290" x2="410" y2="290" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
        </g>
        <g transform={`translate(470, 320) scale(${glass}) translate(-470, -320)`}>
          <circle cx="450" cy="300" r="65" fill="#E0F2FE" fillOpacity="0.85" stroke="#0F172A" strokeWidth="12" />
          <line x1="498" y1="348" x2="560" y2="410" stroke="#0F172A" strokeWidth="18" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // cena7
  const cta = pop(6);
  return (
    <svg width="680" height="520" viewBox="0 0 680 520">
      <g transform={`translate(340, 260) scale(${cta}) translate(-340, -260)`}>
        <circle cx="340" cy="240" r="140" fill="#16A34A" stroke="#FFFFFF" strokeWidth="10" />
        <path
          d="M295,195 C295,195 315,195 325,215 L312,232 C322,250 338,266 356,276 L373,263 C393,273 393,293 393,293 C393,305 375,315 358,312 C315,305 275,265 268,222 C265,205 275,195 295,195 Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
};
