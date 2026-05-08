import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, RefreshCw, AlertCircle, Copy, Check, ChevronDown } from 'lucide-react'
import { useEpisodeStore } from '../store/useEpisodeStore'
import LoadingScreen from '../components/LoadingScreen'
import PanelCard from '../components/PanelCard'
import StepIndicator from '../components/StepIndicator'
import { analyzeTopic } from '../agents/analyzeTopic'
import { generatePanelStructure } from '../agents/generatePanels'
import { generateDialogue } from '../agents/generateDialogue'
import { generateImagePrompts } from '../agents/generatePrompt'
import { convertToShorts } from '../agents/convertShorts'
import type { InputForm, ToneType, PlatformType } from '../types/episode'

const TONES: { value: ToneType; label: string; emoji: string }[] = [
  { value: 'brightCute', label: '밝고 귀여움', emoji: '☀️' },
  { value: 'comedic', label: '개그 유쾌함', emoji: '😂' },
  { value: 'emotional', label: '감성 공감', emoji: '🥹' },
  { value: 'inspirational', label: '희망 감동', emoji: '✨' },
]

const PLATFORMS: { value: PlatformType; label: string }[] = [
  { value: 'instagram', label: '인스타그램' },
  { value: 'threads', label: 'Threads' },
  { value: 'twitter', label: 'X (Twitter)' },
  { value: 'shorts', label: 'YouTube Shorts' },
  { value: 'tiktok', label: 'TikTok' },
]

const TOPIC_EXAMPLES = [
  '새로운 AI 툴이 또 나왔다',
  'AI만 배우면 인생 쉬워지는 줄 알았는데',
  'ChatGPT로 PPT 만들다가 4시간이 지나갔다',
  '바이브 코딩 해봤는데 에러가 너무 많아',
  'Cursor AI 써봤는데 내가 뭘 하는지 모르겠다',
]

export default function EpisodeGenerator() {
  const { generationStep, currentEpisode, error, startNewEpisode, updateAnalysis, updatePanels, updateShortsScript, finalizeEpisode, setGenerationStep, setError, resetGeneration } = useEpisodeStore()

  const [form, setForm] = useState<InputForm>({
    topic: '',
    painPoint: '',
    tone: 'brightCute',
    platform: 'instagram',
    character: 'YouYou Nomad',
  })
  const [showExamples, setShowExamples] = useState(false)
  const [activeTab, setActiveTab] = useState<'panels' | 'shorts'>('panels')
  const [copied, setCopied] = useState(false)

  const isGenerating = ['analyzing', 'structuring', 'dialogue', 'prompts', 'shorts'].includes(generationStep)
  const isDone = generationStep === 'done'
  const isIdle = generationStep === 'idle'

  const uiStep = isIdle ? 0 : isGenerating ? 1 : 2

  const handleGenerate = async () => {
    if (!form.topic.trim()) return

    const id = startNewEpisode(form)

    try {
      // Step 1: Analyze
      setGenerationStep('analyzing')
      const analysis = await analyzeTopic(form)
      updateAnalysis(id, analysis)

      // Step 2: Structure
      setGenerationStep('structuring')
      const structure = await generatePanelStructure(form.topic, analysis)

      // Step 3: Dialogue
      setGenerationStep('dialogue')
      const dialogues = await generateDialogue(form.topic, analysis, structure)

      // Step 4: Image prompts
      setGenerationStep('prompts')
      const panels = await generateImagePrompts(form.topic, structure, dialogues)
      updatePanels(id, panels)

      // Step 5: Shorts
      setGenerationStep('shorts')
      const shortsScript = await convertToShorts(form.topic, panels)
      updateShortsScript(id, shortsScript)

      finalizeEpisode(id)
    } catch (err) {
      const msg = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다'
      setError(msg)
    }
  }

  const copyAll = async () => {
    if (!currentEpisode) return
    const text = currentEpisode.panels.map((p) => `[${p.panelNumber}컷 - ${p.role}]\n대사: ${p.dialogue}\n\n프롬프트:\n${p.imagePrompt}`).join('\n\n---\n\n')
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (isGenerating) {
    return <LoadingScreen step={generationStep} />
  }

  return (
    <div className="min-h-screen bg-cream pt-11">
      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Step indicator */}
        <div className="flex justify-center mb-10">
          <StepIndicator current={uiStep} />
        </div>

        <AnimatePresence mode="wait">
          {/* ── INPUT FORM ── */}
          {(isIdle || generationStep === 'error') && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Header */}
              <div className="text-center mb-8">
                <img src="/youyou_webtoon00.jpeg" alt="" className="w-20 h-20 object-contain mx-auto mb-4" />
                <h1 className="font-display font-semibold text-brown text-3xl tracking-tight mb-2">
                  4컷 만화 생성하기
                </h1>
                <p className="text-brown-light">
                  주제와 감정만 입력하면 AI가 전부 만들어드려요
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
                  <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-700 text-sm font-medium">생성 오류</p>
                    <p className="text-red-600 text-xs mt-0.5">{error}</p>
                  </div>
                  <button onClick={() => resetGeneration()} className="ml-auto text-red-400 hover:text-red-600">
                    <RefreshCw size={14} />
                  </button>
                </div>
              )}

              {/* Form card */}
              <div className="bg-cream-light rounded-3xl border border-cream-dark shadow-card p-6 md:p-8 space-y-6">
                {/* Topic */}
                <div>
                  <label className="text-sm font-semibold text-brown mb-2 block">
                    주제 <span className="text-rose-dust">*</span>
                  </label>
                  <div className="relative">
                    <textarea
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      placeholder="예: 새로운 AI 툴이 또 나왔다"
                      rows={2}
                      className="w-full bg-white border border-cream-dark rounded-2xl px-4 py-3 text-brown placeholder-brown-faint text-sm outline-none focus:ring-2 ring-rose-dust/40 resize-none transition-shadow"
                    />
                    <button
                      onClick={() => setShowExamples(!showExamples)}
                      className="absolute bottom-3 right-3 text-xs text-rose-dust flex items-center gap-1 hover:text-rose-dark"
                    >
                      예시 <ChevronDown size={12} className={`transition-transform ${showExamples ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {/* Examples */}
                  <AnimatePresence>
                    {showExamples && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-wrap gap-2 mt-2">
                          {TOPIC_EXAMPLES.map((ex) => (
                            <button
                              key={ex}
                              onClick={() => { setForm({ ...form, topic: ex }); setShowExamples(false) }}
                              className="text-xs bg-rose-light/60 text-rose-deeper px-3 py-1.5 rounded-full hover:bg-rose-light transition-colors"
                            >
                              {ex}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Pain Point */}
                <div>
                  <label className="text-sm font-semibold text-brown mb-2 block">
                    추가 Pain Point
                    <span className="text-brown-muted font-normal ml-1">(선택)</span>
                  </label>
                  <input
                    value={form.painPoint}
                    onChange={(e) => setForm({ ...form, painPoint: e.target.value })}
                    placeholder="예: 업데이트 피로, 비교 불안"
                    className="w-full bg-white border border-cream-dark rounded-2xl px-4 py-3 text-brown placeholder-brown-faint text-sm outline-none focus:ring-2 ring-rose-dust/40 transition-shadow"
                  />
                </div>

                {/* Tone */}
                <div>
                  <label className="text-sm font-semibold text-brown mb-3 block">분위기</label>
                  <div className="grid grid-cols-2 gap-2">
                    {TONES.map((t) => (
                      <button
                        key={t.value}
                        onClick={() => setForm({ ...form, tone: t.value })}
                        className={`flex items-center gap-2 px-4 py-3 rounded-2xl border text-sm font-medium transition-all duration-200 ${
                          form.tone === t.value
                            ? 'border-rose-dust bg-rose-light/50 text-rose-deeper shadow-sm'
                            : 'border-cream-dark bg-white text-brown-light hover:border-rose-dust/40'
                        }`}
                      >
                        <span>{t.emoji}</span>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Platform */}
                <div>
                  <label className="text-sm font-semibold text-brown mb-3 block">플랫폼</label>
                  <div className="flex flex-wrap gap-2">
                    {PLATFORMS.map((p) => (
                      <button
                        key={p.value}
                        onClick={() => setForm({ ...form, platform: p.value })}
                        className={`text-xs px-4 py-2 rounded-full border transition-all duration-200 ${
                          form.platform === p.value
                            ? 'border-rose-dust bg-rose-dust text-white font-semibold'
                            : 'border-cream-dark bg-white text-brown-light hover:border-rose-dust/40'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button
                  onClick={handleGenerate}
                  disabled={!form.topic.trim()}
                  className="w-full bg-rose-dust text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-rose-dark active:scale-[0.98] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed shadow-rose text-base"
                >
                  <Sparkles size={18} />
                  4컷 만화 자동 생성
                </button>
              </div>
            </motion.div>
          )}

          {/* ── RESULTS ── */}
          {isDone && currentEpisode && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Result header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-semibold text-brown text-2xl tracking-tight">
                    생성 완료! 🎉
                  </h2>
                  <p className="text-brown-light text-sm mt-0.5">
                    "{currentEpisode.topic}"
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={copyAll}
                    className="flex items-center gap-1.5 text-sm border border-cream-dark bg-cream-light px-4 py-2 rounded-full hover:border-rose-dust/40 transition-all"
                  >
                    {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                    {copied ? '복사됨' : '전체 복사'}
                  </button>
                  <button
                    onClick={() => resetGeneration()}
                    className="flex items-center gap-1.5 text-sm bg-rose-dust text-white px-4 py-2 rounded-full hover:bg-rose-dark transition-all"
                  >
                    <RefreshCw size={14} />
                    새로 만들기
                  </button>
                </div>
              </div>

              {/* Analysis badge */}
              {currentEpisode.analysis && (
                <div className="bg-brown/5 rounded-2xl px-5 py-3 mb-6 flex flex-wrap gap-3 items-center">
                  <span className="text-xs text-brown-muted">분석 결과</span>
                  <span className="text-xs bg-rose-light text-rose-deeper px-3 py-1 rounded-full font-medium">
                    {currentEpisode.analysis.emotion}
                  </span>
                  <span className="text-xs bg-cream-dark text-brown-light px-3 py-1 rounded-full">
                    {currentEpisode.analysis.painPoint}
                  </span>
                  {currentEpisode.analysis.keywords.map((k) => (
                    <span key={k} className="text-xs text-brown-muted">#{k}</span>
                  ))}
                </div>
              )}

              {/* Tab switch */}
              <div className="flex gap-1 bg-cream-dark rounded-2xl p-1 mb-6">
                {(['panels', 'shorts'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      activeTab === tab
                        ? 'bg-white text-brown shadow-sm'
                        : 'text-brown-light hover:text-brown'
                    }`}
                  >
                    {tab === 'panels' ? '📖 4컷 만화' : '🎬 쇼츠 대본'}
                  </button>
                ))}
              </div>

              {/* Panels */}
              {activeTab === 'panels' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentEpisode.panels.map((panel, i) => (
                    <PanelCard key={panel.id} panel={panel} index={i} />
                  ))}
                </div>
              )}

              {/* Shorts script */}
              {activeTab === 'shorts' && currentEpisode.shortsScript && (
                <ShortsView script={currentEpisode.shortsScript} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function ShortsView({ script }: { script: NonNullable<ReturnType<typeof useEpisodeStore.getState>['currentEpisode']>['shortsScript'] }) {
  if (!script) return null
  const [copied, setCopied] = useState(false)

  const fullScript = `[Hook - 0~3초]\n${script.hook}\n\n[갈등 - 3~10초]\n${script.conflict}\n\n[감정 심화 - 10~25초]\n${script.climax}\n\n[결론 - 25~30초]\n${script.resolution}\n\n[전체 내레이션]\n${script.narration}\n\n[자막]\n${script.subtitle}\n\n[BGM 무드]\n${script.bgmMood}\n\n[해시태그]\n${script.hashtags.join(' ')}`

  const copy = async () => {
    await navigator.clipboard.writeText(fullScript)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const sections = [
    { time: '0~3초', label: 'Hook', content: script.hook, color: 'bg-rose-light/60', textColor: 'text-rose-deeper' },
    { time: '3~10초', label: '갈등', content: script.conflict, color: 'bg-cream-dark', textColor: 'text-brown-light' },
    { time: '10~25초', label: '감정 심화', content: script.climax, color: 'bg-brown/5', textColor: 'text-brown' },
    { time: '25~30초', label: '결론', content: script.resolution, color: 'bg-rose-light/30', textColor: 'text-rose-deeper' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      {/* Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sections.map((s, i) => (
          <div key={i} className={`${s.color} rounded-2xl p-4`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-brown bg-white/70 px-2 py-0.5 rounded-full">
                {s.time}
              </span>
              <span className={`text-xs font-semibold ${s.textColor}`}>{s.label}</span>
            </div>
            <p className="text-brown text-sm leading-relaxed">{s.content}</p>
          </div>
        ))}
      </div>

      {/* Narration */}
      <div className="bg-cream-light rounded-2xl border border-cream-dark p-5">
        <p className="text-xs font-semibold text-brown-muted mb-3 uppercase tracking-wider">전체 내레이션</p>
        <p className="text-brown text-sm leading-relaxed">{script.narration}</p>
      </div>

      {/* Subtitle + BGM */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-cream-light rounded-2xl border border-cream-dark p-4">
          <p className="text-xs font-semibold text-brown-muted mb-2">자막</p>
          <p className="text-brown font-semibold text-sm">{script.subtitle}</p>
        </div>
        <div className="bg-cream-light rounded-2xl border border-cream-dark p-4">
          <p className="text-xs font-semibold text-brown-muted mb-2">BGM 무드</p>
          <p className="text-brown-light text-sm">{script.bgmMood}</p>
        </div>
      </div>

      {/* Hashtags */}
      <div className="bg-cream-light rounded-2xl border border-cream-dark p-4">
        <p className="text-xs font-semibold text-brown-muted mb-3">해시태그</p>
        <div className="flex flex-wrap gap-2">
          {script.hashtags.map((tag) => (
            <span key={tag} className="text-xs bg-rose-light text-rose-deeper px-3 py-1 rounded-full font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Copy all */}
      <button
        onClick={copy}
        className="w-full flex items-center justify-center gap-2 bg-brown text-white py-3.5 rounded-2xl text-sm font-medium hover:bg-brown/80 active:scale-[0.98] transition-all"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? '복사됨!' : '쇼츠 대본 전체 복사'}
      </button>
    </motion.div>
  )
}
