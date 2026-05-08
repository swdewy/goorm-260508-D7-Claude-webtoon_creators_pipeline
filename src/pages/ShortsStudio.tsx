import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Video, Sparkles, ArrowRight, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { useEpisodeStore } from '../store/useEpisodeStore'

export default function ShortsStudio() {
  const episodes = useEpisodeStore((s) => s.episodes).filter((e) => e.shortsScript)
  const [selected, setSelected] = useState(episodes[0]?.id ?? null)
  const [copied, setCopied] = useState<string | null>(null)

  const episode = episodes.find((e) => e.id === selected)
  const script = episode?.shortsScript

  const copy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  if (episodes.length === 0) {
    return (
      <div className="min-h-screen bg-cream pt-11 flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <img src="/youyou_webtoon00.jpeg" alt="" className="w-32 h-32 object-contain mx-auto mb-6 opacity-70" />
        </motion.div>
        <h1 className="font-display font-semibold text-brown text-2xl tracking-tight mb-3">
          아직 생성된 쇼츠가 없어요
        </h1>
        <p className="text-brown-light mb-8">
          먼저 4컷 만화를 생성하면 쇼츠 대본이 자동으로 만들어져요
        </p>
        <Link
          to="/generate"
          className="inline-flex items-center gap-2 bg-rose-dust text-white px-6 py-3 rounded-full font-medium hover:bg-rose-dark transition-all"
        >
          <Sparkles size={16} />
          4컷 만화 생성하기
          <ArrowRight size={16} />
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream pt-11">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-rose-light rounded-xl flex items-center justify-center">
            <Video size={20} className="text-rose-deeper" />
          </div>
          <div>
            <h1 className="font-display font-semibold text-brown text-2xl tracking-tight">
              쇼츠 스튜디오
            </h1>
            <p className="text-brown-light text-sm">생성된 에피소드의 쇼츠 대본을 확인하고 복사해요</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Episode list */}
          <div className="lg:col-span-1">
            <p className="text-xs font-semibold text-brown-muted uppercase tracking-wider mb-3">
              에피소드 목록
            </p>
            <div className="space-y-2">
              {episodes.map((ep) => (
                <button
                  key={ep.id}
                  onClick={() => setSelected(ep.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
                    selected === ep.id
                      ? 'border-rose-dust bg-rose-light/30 shadow-sm'
                      : 'border-cream-dark bg-cream-light hover:border-rose-dust/30'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <img src="/youyou_webtoon00.jpeg" alt="" className="w-8 h-8 object-contain flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-brown truncate">{ep.topic}</p>
                      <p className="text-xs text-brown-muted mt-0.5">
                        {ep.panels.length}컷 · {ep.platform}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Script viewer */}
          <div className="lg:col-span-2">
            {script && episode ? (
              <motion.div
                key={selected}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                {/* Vertical timeline */}
                <div className="bg-cream-light rounded-3xl border border-cream-dark overflow-hidden shadow-card">
                  {/* Header */}
                  <div className="bg-brown px-6 py-4 flex items-center gap-3">
                    <Video size={18} className="text-rose-dust" />
                    <div>
                      <p className="text-white font-semibold text-sm">{episode.topic}</p>
                      <p className="text-white/50 text-xs">30초 쇼츠 대본</p>
                    </div>
                    <button
                      onClick={() => copy(
                        `${script.hook}\n${script.conflict}\n${script.climax}\n${script.resolution}`,
                        'all'
                      )}
                      className="ml-auto flex items-center gap-1 text-white/60 hover:text-white text-xs transition-colors"
                    >
                      {copied === 'all' ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
                      전체 복사
                    </button>
                  </div>

                  {/* Timeline segments */}
                  {[
                    { time: '0~3초', label: '🎣 Hook', content: script.hook, key: 'hook' },
                    { time: '3~10초', label: '⚡️ 갈등', content: script.conflict, key: 'conflict' },
                    { time: '10~25초', label: '💫 감정 심화', content: script.climax, key: 'climax' },
                    { time: '25~30초', label: '✨ 결론', content: script.resolution, key: 'resolution' },
                  ].map((seg, i) => (
                    <div
                      key={seg.key}
                      className={`px-6 py-4 ${i < 3 ? 'border-b border-cream-dark' : ''} group`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white bg-brown px-2 py-0.5 rounded-full">
                            {seg.time}
                          </span>
                          <span className="text-xs font-semibold text-brown">{seg.label}</span>
                        </div>
                        <button
                          onClick={() => copy(seg.content, seg.key)}
                          className="opacity-0 group-hover:opacity-100 text-brown-muted hover:text-rose-dust transition-all"
                        >
                          {copied === seg.key ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
                        </button>
                      </div>
                      <p className="text-brown text-sm leading-relaxed">{seg.content}</p>
                    </div>
                  ))}
                </div>

                {/* Narration card */}
                <div className="bg-cream-light rounded-2xl border border-cream-dark p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-brown-muted uppercase tracking-wider">전체 내레이션</p>
                    <button
                      onClick={() => copy(script.narration, 'narration')}
                      className="text-brown-muted hover:text-rose-dust transition-colors"
                    >
                      {copied === 'narration' ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
                    </button>
                  </div>
                  <p className="text-brown text-sm leading-relaxed">{script.narration}</p>
                </div>

                {/* Bottom cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-cream-light rounded-2xl border border-cream-dark p-4 col-span-2">
                    <p className="text-xs font-semibold text-brown-muted mb-2">자막</p>
                    <p className="text-brown font-semibold text-sm">{script.subtitle}</p>
                  </div>
                  <div className="bg-cream-light rounded-2xl border border-cream-dark p-4">
                    <p className="text-xs font-semibold text-brown-muted mb-2">BGM</p>
                    <p className="text-brown-light text-xs">{script.bgmMood}</p>
                  </div>
                </div>

                {/* Hashtags */}
                <div className="bg-cream-light rounded-2xl border border-cream-dark p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-brown-muted uppercase tracking-wider">해시태그</p>
                    <button
                      onClick={() => copy(script.hashtags.join(' '), 'hashtags')}
                      className="text-brown-muted hover:text-rose-dust transition-colors"
                    >
                      {copied === 'hashtags' ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {script.hashtags.map((tag) => (
                      <span key={tag} className="text-xs bg-rose-light text-rose-deeper px-3 py-1 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
