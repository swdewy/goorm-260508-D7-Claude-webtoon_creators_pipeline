import { Check } from 'lucide-react'

const STEPS = [
  { label: '주제 입력', desc: '토픽 & 감정' },
  { label: '생성 중', desc: 'AI 분석' },
  { label: '결과 확인', desc: '4컷 + 쇼츠' },
]

interface Props {
  current: number
}

export default function StepIndicator({ current }: Props) {
  return (
    <div className="flex items-center gap-0">
      {STEPS.map((step, i) => {
        const done = i < current
        const active = i === current
        return (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  done
                    ? 'bg-rose-dust text-white'
                    : active
                    ? 'bg-brown text-white ring-4 ring-rose-light'
                    : 'bg-cream-dark text-brown-muted'
                }`}
              >
                {done ? <Check size={14} /> : i + 1}
              </div>
              <span
                className={`text-xs mt-1 font-medium ${
                  active ? 'text-brown' : done ? 'text-rose-deeper' : 'text-brown-faint'
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-1 mb-5 transition-all duration-300 ${
                  i < current ? 'bg-rose-dust' : 'bg-cream-dark'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
