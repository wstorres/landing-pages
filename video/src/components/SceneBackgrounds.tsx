import React from "react";
import { SceneId } from "../scenes-contrato";

export const SceneBackground: React.FC<{ sceneId: SceneId }> = ({ sceneId }) => {
  switch (sceneId) {
    case "cena1":
      // Terreno cercado em bairro de São Paulo com céu azul, nuvens e casas ao fundo
      return (
        <g>
          <defs>
            <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
          </defs>
          <rect width="1080" height="1920" fill="url(#sky1)" />
          {/* Sol */}
          <circle cx="880" cy="240" r="85" fill="#FDE047" />
          {/* Nuvens */}
          <g fill="#FFFFFF" opacity="0.9">
            <ellipse cx="230" cy="260" rx="110" ry="42" />
            <ellipse cx="290" cy="240" rx="80" ry="48" />
            <ellipse cx="660" cy="360" rx="95" ry="36" />
          </g>
          {/* Prédios distantes de SP */}
          <rect x="60" y="680" width="140" height="360" fill="#94A3B8" />
          <rect x="230" y="590" width="160" height="450" fill="#CBD5E1" />
          <rect x="740" y="620" width="150" height="420" fill="#94A3B8" />
          <rect x="910" y="700" width="120" height="340" fill="#CBD5E1" />
          {/* Chão / Grama do terreno */}
          <rect x="0" y="1020" width="1080" height="900" fill="#4ADE80" />
          <rect x="0" y="1480" width="1080" height="440" fill="#64748B" />
          <rect x="0" y="1480" width="1080" height="26" fill="#CBD5E1" />
          {/* Cerca de madeira do terreno */}
          <rect x="40" y="1080" width="1000" height="22" fill="#92400E" />
          <rect x="40" y="1170" width="1000" height="22" fill="#92400E" />
          {[90, 260, 430, 600, 770, 940].map((px) => (
            <rect key={px} x={px} y="1010" width="32" height="240" rx="6" fill="#78350F" />
          ))}
        </g>
      );

    case "cena2":
      // Frente de casa construída com telhado, muro e calçada
      return (
        <g>
          <rect width="1080" height="1920" fill="#7DD3FC" />
          <circle cx="180" cy="220" r="75" fill="#FACC15" />
          {/* Gramado e calçada */}
          <rect x="0" y="1100" width="1080" height="420" fill="#86EFAC" />
          <rect x="0" y="1520" width="1080" height="400" fill="#94A3B8" />
          {/* Casa */}
          <rect x="190" y="720" width="700" height="500" fill="#FEF3C7" stroke="#D97706" strokeWidth="6" />
          <polygon points="140,730 540,460 940,730" fill="#DC2626" />
          {/* Porta e janelas */}
          <rect x="470" y="920" width="140" height="300" rx="8" fill="#78350F" />
          <circle cx="590" cy="1080" r="10" fill="#FBBF24" />
          <rect x="250" y="840" width="140" height="140" rx="8" fill="#BAE6FD" stroke="#78350F" strokeWidth="10" />
          <rect x="690" y="840" width="140" height="140" rx="8" fill="#BAE6FD" stroke="#78350F" strokeWidth="10" />
          {/* Arbustos */}
          <circle cx="140" cy="1180" r="70" fill="#16A34A" />
          <circle cx="940" cy="1180" r="70" fill="#16A34A" />
        </g>
      );

    case "cena3":
      // Fachada de Cartório de Registro de Imóveis
      return (
        <g>
          <rect width="1080" height="1920" fill="#E0F2FE" />
          <rect x="0" y="1420" width="1080" height="500" fill="#475569" />
          <rect x="0" y="1380" width="1080" height="45" fill="#CBD5E1" />
          {/* Prédio do Cartório */}
          <rect x="120" y="560" width="840" height="820" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="6" />
          <polygon points="80,560 540,360 1000,560" fill="#1E3A8A" />
          {/* Colunas */}
          {[180, 360, 660, 840].map((cx) => (
            <rect key={cx} x={cx} y="620" width="60" height="720" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="4" />
          ))}
          {/* Porta central */}
          <rect x="460" y="960" width="160" height="420" fill="#1E293B" />
          {/* Placa do Cartório */}
          <rect x="260" y="610" width="560" height="110" rx="14" fill="#1E3A8A" />
          <text x="540" y="680" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="bold" fontFamily="sans-serif">
            CARTÓRIO DE IMÓVEIS
          </text>
        </g>
      );

    case "cena4":
      // Terreno ao entardecer com clima de alerta
      return (
        <g>
          <defs>
            <linearGradient id="sky4" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C2D12" />
              <stop offset="100%" stopColor="#FDBA74" />
            </linearGradient>
          </defs>
          <rect width="1080" height="1920" fill="url(#sky4)" />
          <rect x="0" y="1060" width="1080" height="860" fill="#3F6212" />
          <rect x="0" y="1500" width="1080" height="420" fill="#334155" />
          {/* Cerca */}
          <rect x="60" y="1120" width="960" height="20" fill="#78350F" />
          {[120, 330, 540, 750, 960].map((px) => (
            <rect key={px} x={px} y="1040" width="28" height="220" fill="#451A03" />
          ))}
        </g>
      );

    case "cena5":
      // Sala de atendimento iluminada
      return (
        <g>
          <rect width="1080" height="1920" fill="#FEF9C3" />
          {/* Parede e rodapé */}
          <rect x="0" y="0" width="1080" height="1280" fill="#FEF3C7" />
          <rect x="0" y="1280" width="1080" height="640" fill="#D97706" opacity="0.25" />
          {/* Janela */}
          <rect x="640" y="280" width="320" height="420" rx="12" fill="#BAE6FD" stroke="#92400E" strokeWidth="14" />
          <line x1="800" y1="280" x2="800" y2="700" stroke="#92400E" strokeWidth="10" />
          <line x1="640" y1="490" x2="960" y2="490" stroke="#92400E" strokeWidth="10" />
          {/* Planta */}
          <rect x="120" y="1060" width="90" height="120" rx="10" fill="#B45309" />
          <circle cx="165" cy="990" r="65" fill="#16A34A" />
          <circle cx="130" cy="1020" r="45" fill="#22C55E" />
          {/* Mesa de atendimento */}
          <rect x="140" y="1320" width="800" height="45" rx="10" fill="#78350F" />
          <rect x="190" y="1365" width="40" height="320" fill="#451A03" />
          <rect x="850" y="1365" width="40" height="320" fill="#451A03" />
        </g>
      );

    case "cena6":
      // Casa valorizada com quintal verde e céu limpo
      return (
        <g>
          <rect width="1080" height="1920" fill="#38BDF8" />
          <circle cx="880" cy="220" r="80" fill="#FDE047" />
          <rect x="0" y="1140" width="1080" height="780" fill="#22C55E" />
          {/* Casa moderna */}
          <rect x="200" y="720" width="680" height="480" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="6" />
          <polygon points="150,730 540,480 930,730" fill="#0F172A" />
          <rect x="470" y="920" width="140" height="280" rx="8" fill="#0284C7" />
          <rect x="260" y="840" width="140" height="140" rx="8" fill="#BAE6FD" />
          <rect x="680" y="840" width="140" height="140" rx="8" fill="#BAE6FD" />
        </g>
      );

    case "cena7":
      // Horizonte urbano de São Paulo
      return (
        <g>
          <defs>
            <linearGradient id="sky7" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect width="1080" height="1920" fill="url(#sky7)" />
          {/* Prédios de SP */}
          <rect x="60" y="650" width="170" height="800" fill="#1E293B" />
          <rect x="260" y="500" width="200" height="950" fill="#334155" />
          <rect x="500" y="600" width="180" height="850" fill="#1E293B" />
          <rect x="720" y="450" width="220" height="1000" fill="#334155" />
          <rect x="960" y="700" width="120" height="750" fill="#1E293B" />
          {/* Avenida */}
          <rect x="0" y="1440" width="1080" height="480" fill="#0F172A" />
          <rect x="0" y="1440" width="1080" height="20" fill="#475569" />
        </g>
      );
  }
};
