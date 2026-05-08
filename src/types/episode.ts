export type ToneType = 'brightCute' | 'emotional' | 'comedic' | 'inspirational'
export type PlatformType = 'instagram' | 'threads' | 'twitter' | 'shorts' | 'tiktok'

export interface InputForm {
  topic: string
  painPoint: string
  tone: ToneType
  platform: PlatformType
  character: string
}

export interface TopicAnalysis {
  painPoint: string
  emotion: string
  tone: ToneType
  keywords: string[]
}

export interface PanelStructure {
  panel: number
  role: string        // e.g. '기대', '혼란', '시행착오', '희망'
  mood: string
}

export interface Panel {
  id: string
  panelNumber: number
  role: string
  dialogue: string
  imagePrompt: string
  emotion: string
  scene: string
  camera: string
  lighting: string
}

export interface ShortsScript {
  hook: string
  conflict: string
  climax: string
  resolution: string
  narration: string
  subtitle: string
  bgmMood: string
  hashtags: string[]
}

export interface Episode {
  id: string
  title: string
  topic: string
  painPoint: string
  tone: ToneType
  platform: PlatformType
  analysis: TopicAnalysis | null
  panels: Panel[]
  shortsScript: ShortsScript | null
  createdAt: string
}

export type GenerationStep =
  | 'idle'
  | 'analyzing'
  | 'structuring'
  | 'dialogue'
  | 'prompts'
  | 'shorts'
  | 'done'
  | 'error'
