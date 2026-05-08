import { create } from 'zustand'
import type { Episode, InputForm, GenerationStep, Panel, ShortsScript, TopicAnalysis } from '../types/episode'

interface EpisodeStore {
  episodes: Episode[]
  currentEpisode: Episode | null
  generationStep: GenerationStep
  error: string | null

  setGenerationStep: (step: GenerationStep) => void
  setError: (error: string | null) => void
  startNewEpisode: (form: InputForm) => string
  updateAnalysis: (id: string, analysis: TopicAnalysis) => void
  updatePanels: (id: string, panels: Panel[]) => void
  updateShortsScript: (id: string, script: ShortsScript) => void
  finalizeEpisode: (id: string) => void
  setCurrentEpisode: (episode: Episode | null) => void
  resetGeneration: () => void
}

export const useEpisodeStore = create<EpisodeStore>((set, get) => ({
  episodes: [],
  currentEpisode: null,
  generationStep: 'idle',
  error: null,

  setGenerationStep: (step) => set({ generationStep: step }),
  setError: (error) => set({ error, generationStep: error ? 'error' : get().generationStep }),

  startNewEpisode: (form) => {
    const id = `episode-${Date.now()}`
    const episode: Episode = {
      id,
      title: form.topic,
      topic: form.topic,
      painPoint: form.painPoint,
      tone: form.tone,
      platform: form.platform,
      analysis: null,
      panels: [],
      shortsScript: null,
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      episodes: [episode, ...state.episodes],
      currentEpisode: episode,
      generationStep: 'analyzing',
      error: null,
    }))
    return id
  },

  updateAnalysis: (id, analysis) =>
    set((state) => {
      const updated = state.episodes.map((e) =>
        e.id === id ? { ...e, analysis } : e
      )
      const current = state.currentEpisode?.id === id
        ? { ...state.currentEpisode, analysis }
        : state.currentEpisode
      return { episodes: updated, currentEpisode: current }
    }),

  updatePanels: (id, panels) =>
    set((state) => {
      const updated = state.episodes.map((e) =>
        e.id === id ? { ...e, panels } : e
      )
      const current = state.currentEpisode?.id === id
        ? { ...state.currentEpisode, panels }
        : state.currentEpisode
      return { episodes: updated, currentEpisode: current }
    }),

  updateShortsScript: (id, script) =>
    set((state) => {
      const updated = state.episodes.map((e) =>
        e.id === id ? { ...e, shortsScript: script } : e
      )
      const current = state.currentEpisode?.id === id
        ? { ...state.currentEpisode, shortsScript: script }
        : state.currentEpisode
      return { episodes: updated, currentEpisode: current }
    }),

  finalizeEpisode: (id) =>
    set((state) => {
      const episode = state.episodes.find((e) => e.id === id)
      const title = episode?.panels[0]?.dialogue?.slice(0, 20) || episode?.topic || '새 에피소드'
      const updated = state.episodes.map((e) =>
        e.id === id ? { ...e, title } : e
      )
      const current = state.currentEpisode?.id === id
        ? { ...state.currentEpisode, title }
        : state.currentEpisode
      return { episodes: updated, currentEpisode: current, generationStep: 'done' }
    }),

  setCurrentEpisode: (episode) => set({ currentEpisode: episode }),

  resetGeneration: () =>
    set({ generationStep: 'idle', error: null }),
}))
