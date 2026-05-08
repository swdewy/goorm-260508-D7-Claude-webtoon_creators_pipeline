import { motion } from 'framer-motion'
import type { GenerationStep } from '../types/episode'

const STEP_LABELS: Record<GenerationStep, string> = {
  idle: '',
  analyzing: '주제 감정 분석 중…',
  structuring: '4컷 감정 구조 설계 중…',
  dialogue: '귀여운 대사 생성 중…',
  prompts: '이미지 프롬프트 작성 중…',
  shorts: '쇼츠 대본 변환 중…',
  done: '완성!',
  error: '오류가 발생했어요',
}

const STEPS: GenerationStep[] = ['analyzing', 'structuring', 'dialogue', 'prompts', 'shorts', 'done']

interface Props {
  step: GenerationStep
}

export default function LoadingScreen({ step }: Props) {
  const currentIndex = STEPS.indexOf(step)

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream">
      {/* Character */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-8"
      >
        <img
          src="/youyou_webtoon00.jpeg"
          alt="YouYou Nomad"
          className="w-44 h-44 object-contain drop-shadow-xl"
        />
      </motion.div>

      {/* Status text */}
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <p className="text-brown font-display font-semibold text-xl tracking-tight mb-1">
          {STEP_LABELS[step]}
        </p>
        <p className="text-brown-muted text-sm">AI 에이전트가 콘텐츠를 생성하고 있어요</p>
      </motion.div>

      {/* Progress dots */}
      <div className="flex gap-3 mb-6">
        {STEPS.slice(0, -1).map((s, i) => (
          <motion.div
            key={s}
            animate={
              i < currentIndex
                ? { scale: 1, backgroundColor: '#D4A3A3' }
                : i === currentIndex
                ? { scale: [1, 1.3, 1], backgroundColor: '#D4A3A3' }
                : { scale: 1, backgroundColor: '#EDE8E2' }
            }
            transition={i === currentIndex ? { duration: 0.8, repeat: Infinity } : { duration: 0.3 }}
            className="w-2.5 h-2.5 rounded-full"
          />
        ))}
      </div>

      {/* Step labels */}
      <div className="flex gap-4 flex-wrap justify-center max-w-sm">
        {STEPS.slice(0, -1).map((s, i) => (
          <span
            key={s}
            className={`text-xs px-3 py-1 rounded-full transition-all duration-300 ${
              i < currentIndex
                ? 'bg-rose-light text-rose-deeper font-medium'
                : i === currentIndex
                ? 'bg-rose-dust text-white font-semibold'
                : 'bg-cream-dark text-brown-muted'
            }`}
          >
            {STEP_LABELS[s]}
          </span>
        ))}
      </div>
    </div>
  )
}
