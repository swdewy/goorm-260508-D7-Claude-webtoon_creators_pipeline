import { KeyRound, X } from 'lucide-react'
import { useState } from 'react'

export default function ApiKeyBanner() {
  const [key, setKey] = useState('')
  const [saved, setSaved] = useState(!!import.meta.env.VITE_OPENAI_API_KEY)
  const [open, setOpen] = useState(!import.meta.env.VITE_OPENAI_API_KEY)

  if (!open) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4">
      <div className="bg-brown text-white rounded-2xl p-4 shadow-product flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <KeyRound size={16} className="text-rose-dust flex-shrink-0" />
          <p className="text-sm font-medium flex-1">
            OpenAI API 키가 필요해요
          </p>
          <button onClick={() => setOpen(false)} className="text-white/50 hover:text-white">
            <X size={16} />
          </button>
        </div>
        <p className="text-xs text-white/60">
          .env 파일에 <code className="text-rose-light font-mono">VITE_OPENAI_API_KEY=sk-…</code> 를 추가하거나, 아래에 임시로 입력하세요. (새로고침 시 초기화)
        </p>
        <div className="flex gap-2">
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="sk-…"
            className="flex-1 bg-white/10 text-white placeholder-white/30 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 ring-rose-dust"
          />
          <button
            onClick={() => {
              if (key.startsWith('sk-')) {
                ;(window as any).__OPENAI_KEY__ = key
                setSaved(true)
                setOpen(false)
              }
            }}
            className="bg-rose-dust text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-rose-dark transition-colors"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  )
}
