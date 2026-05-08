import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { useState } from 'react'
import type { Panel } from '../types/episode'

const PANEL_EMOJI = ['😊', '😱', '😤', '✨']
const PANEL_COLORS = [
  'from-rose-light/60 to-cream-light',
  'from-cream-dark to-rose-light/40',
  'from-brown/5 to-cream-dark',
  'from-rose-light/40 to-cream-light',
]

interface Props {
  panel: Panel
  index: number
}

export default function PanelCard({ panel, index }: Props) {
  const [copied, setCopied] = useState<'dialogue' | 'prompt' | null>(null)

  const copy = async (text: string, type: 'dialogue' | 'prompt') => {
    await navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.5 }}
      className="bg-cream-light rounded-2xl border border-cream-dark overflow-hidden shadow-card"
    >
      {/* Panel header */}
      <div className={`bg-gradient-to-br ${PANEL_COLORS[index]} px-5 pt-5 pb-4`}>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-sm font-bold text-brown shadow-sm">
            {panel.panelNumber}
          </span>
          <span className="text-xs font-semibold text-rose-deeper bg-white/70 px-2.5 py-0.5 rounded-full">
            {panel.role}
          </span>
          <span className="ml-auto text-lg">{PANEL_EMOJI[index]}</span>
        </div>

        {/* Dialogue */}
        <div className="relative">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 min-h-[80px] flex items-center">
            <p className="font-display font-semibold text-brown text-lg leading-snug tracking-tight whitespace-pre-line">
              {panel.dialogue}
            </p>
          </div>
          <button
            onClick={() => copy(panel.dialogue, 'dialogue')}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-brown-muted hover:text-rose-dust transition-colors"
            title="대사 복사"
          >
            {copied === 'dialogue' ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
          </button>
        </div>
      </div>

      {/* Image prompt section */}
      <div className="px-5 py-4 border-t border-cream-dark">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-brown-muted uppercase tracking-wider">
            이미지 프롬프트
          </span>
          <button
            onClick={() => copy(panel.imagePrompt, 'prompt')}
            className="flex items-center gap-1 text-xs text-rose-dust hover:text-rose-dark transition-colors"
          >
            {copied === 'prompt' ? (
              <>
                <Check size={11} className="text-green-500" />
                <span className="text-green-500">복사됨</span>
              </>
            ) : (
              <>
                <Copy size={11} />
                <span>복사</span>
              </>
            )}
          </button>
        </div>
        <p className="text-xs text-brown-light leading-relaxed line-clamp-4 font-mono bg-cream rounded-lg p-3">
          {panel.imagePrompt}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap gap-2 mt-3">
          {[panel.emotion, panel.camera, panel.lighting].map((tag, i) => (
            <span key={i} className="text-xs bg-cream-dark text-brown-light px-2.5 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
