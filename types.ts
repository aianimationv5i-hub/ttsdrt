export enum VoiceName {
  Kore = 'Kore',
  Fenrir = 'Fenrir',
  Puck = 'Puck',
  Charon = 'Charon',
  Zephyr = 'Zephyr',
}

export interface VoiceOption {
  id: VoiceName;
  name: string;
  description: string;
  gender: 'Male' | 'Female';
  style: string;
}

export interface AudioState {
  isGenerating: boolean;
  isPlaying: boolean;
  progress: number;
  duration: number;
  audioBuffer: AudioBuffer | null;
  error: string | null;
}

export interface ScriptState {
  text: string;
  fileName: string | null;
  isProcessingPdf: boolean;
}
