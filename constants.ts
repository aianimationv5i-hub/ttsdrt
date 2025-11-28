import { VoiceName, VoiceOption } from "./types";

export const VOICES: VoiceOption[] = [
  {
    id: VoiceName.Fenrir,
    name: "Fenrir",
    description: "Deep, resonant, and authoritative. Perfect for thrillers and epic sagas.",
    gender: "Male",
    style: "Epic Narrator"
  },
  {
    id: VoiceName.Kore,
    name: "Kore",
    description: "Warm, soothing, and clear. Ideal for non-fiction and romance.",
    gender: "Female",
    style: "Relaxed"
  },
  {
    id: VoiceName.Charon,
    name: "Charon",
    description: "Low, gravelly, and serious. Best for mystery, horror, or noir.",
    gender: "Male",
    style: "Grit"
  },
  {
    id: VoiceName.Zephyr,
    name: "Zephyr",
    description: "Calm, balanced, and professional. Great for articles and modern fiction.",
    gender: "Female",
    style: "Professional"
  },
  {
    id: VoiceName.Puck,
    name: "Puck",
    description: "Energetic, youthful, and expressive. Good for YA and adventure.",
    gender: "Male",
    style: "Energetic"
  }
];

export const SAMPLE_RATE = 24000;
