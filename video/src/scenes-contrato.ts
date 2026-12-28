export type SceneId =
  | "cena1"
  | "cena2"
  | "cena3"
  | "cena4"
  | "cena5"
  | "cena6"
  | "cena7";

export interface SceneConfig {
  id: SceneId;
  audioFile: string;
  durationInFrames: number;
  stampText: string;
}

export const SCENES_CONTRATO: SceneConfig[] = [
  { id: "cena1", audioFile: "audio/cena1.mp3", durationInFrames: 283, stampText: "DONO?" },
  { id: "cena2", audioFile: "audio/cena2.mp3", durationInFrames: 320, stampText: "SÓ CONTRATO" },
  { id: "cena3", audioFile: "audio/cena3.mp3", durationInFrames: 279, stampText: "MATRÍCULA" },
  { id: "cena4", audioFile: "audio/cena4.mp3", durationInFrames: 314, stampText: "VENDIDO" },
  { id: "cena5", audioFile: "audio/cena5.mp3", durationInFrames: 343, stampText: "ANÁLISE" },
  { id: "cena6", audioFile: "audio/cena6.mp3", durationInFrames: 224, stampText: "SEU NOME" },
  { id: "cena7", audioFile: "audio/cena7.mp3", durationInFrames: 229, stampText: "MERITO REGULARIZA" },
];

export const TOTAL_FRAMES = SCENES_CONTRATO.reduce(
  (acc, s) => acc + s.durationInFrames,
  0
);
