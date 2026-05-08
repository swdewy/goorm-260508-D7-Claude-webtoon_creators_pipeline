import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles, Zap, Video, Share2, ArrowRight } from 'lucide-react'
import { useEpisodeStore } from '../store/useEpisodeStore'

const FEATURES = [
  {
    icon: Sparkles,
    title: '감정 서사 생성',
    desc: 'AI가 시대 Pain Point를 분석해 공감 가득한 4컷 감정 흐름을 자동 설계해요',
  },
  {
    icon: Zap,
    title: '대사 + 프롬프트 자동화',
    desc: '귀여운 반말 대사와 Pixar 스타일 이미지 프롬프트를 한 번에 생성해요',
  },
  {
    icon: Video,
    title: '쇼츠 변환',
    desc: '4컷 만화를 30초 쇼츠 대본으로 자동 변환. Hook부터 결론까지 완성해요',
  },
  {
    icon: Share2,
    title: 'SNS 포맷 출력',
    desc: '인스타 캐러셀, Threads, X, 쇼츠까지 플랫폼별 최적화 포맷으로 바로 사용',
  },
]

const FORMULA_STEPS = [
  { emoji: '😖', text: '시대 Pain Point' },
  { emoji: '😊', text: '4컷 감정 서사' },
  { emoji: '😤', text: '캐릭터 리액션' },
  { emoji: '🤣', text: '유쾌한 시행착오' },
  { emoji: '✨', text: '작은 희망 엔딩' },
]

export default function Dashboard() {
  const episodes = useEpisodeStore((s) => s.episodes)

  return (
    <div className="min-h-screen bg-cream pt-11">
      {/* Hero tile */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
        {/* Soft background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-rose-light/30 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cream-dark/60 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Character */}
          <motion.img
            src="/youyou_webtoon00.jpeg"
            alt="YouYou Nomad"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-52 h-52 object-contain drop-shadow-2xl mb-8"
          />

          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 bg-rose-light text-rose-deeper text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
            <Sparkles size={12} />
            AI 감정형 4컷 콘텐츠 자동 생성 플랫폼
          </span>

          {/* Headline */}
          <h1 className="font-display font-semibold text-brown text-5xl md:text-6xl leading-none tracking-tight mb-5 max-w-2xl">
            YouYou Nomad
            <br />
            <span className="text-rose-dust">Studio</span>
          </h1>

          <p className="text-brown-light text-lg md:text-xl leading-relaxed max-w-lg mb-10 font-light">
            AI 시대 감정을 귀엽고 유쾌하게 기록하는
            <br />
            <span className="font-medium text-brown">4컷 콘텐츠 자동 생성 엔진</span>
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/generate"
              className="inline-flex items-center gap-2 bg-rose-dust text-white font-medium px-7 py-3.5 rounded-full hover:bg-rose-dark active:scale-95 transition-all duration-200 shadow-rose"
            >
              <Sparkles size={16} />
              4컷 만화 생성하기
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/shorts"
              className="inline-flex items-center gap-2 border border-brown/20 text-brown font-medium px-7 py-3.5 rounded-full hover:bg-cream-dark active:scale-95 transition-all duration-200"
            >
              <Video size={16} />
              쇼츠 스튜디오
            </Link>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brown-faint"
        >
          <div className="w-5 h-8 rounded-full border-2 border-brown-faint flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-brown-faint rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Formula section — dark tile */}
      <section className="bg-brown py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-rose-dust text-sm font-semibold tracking-widest uppercase mb-3">
              유유노마드 자동 생성 공식
            </p>
            <h2 className="font-display font-semibold text-white text-4xl tracking-tight mb-10">
              감정이 콘텐츠가 된다
            </h2>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {FORMULA_STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center">
                  <div className="text-2xl mb-1">{step.emoji}</div>
                  <p className="text-white text-sm font-medium">{step.text}</p>
                </div>
                {i < FORMULA_STEPS.length - 1 && (
                  <span className="text-rose-dust text-xl font-light">↓</span>
                )}
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-white/60 text-sm mt-10"
          >
            = "AI 시대 생존기를 자동 생성하는 감정형 4컷 콘텐츠 플랫폼"
          </motion.p>
        </div>
      </section>

      {/* Features — light tile */}
      <section className="bg-cream-light py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display font-semibold text-brown text-4xl tracking-tight mb-3">
              핵심 기능
            </h2>
            <p className="text-brown-light text-lg">
              주제만 입력하면 AI가 전부 만들어드려요
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FEATURES.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-cream-dark shadow-card hover:shadow-product transition-shadow duration-300"
              >
                <div className="w-10 h-10 bg-rose-light rounded-xl flex items-center justify-center mb-4">
                  <feat.icon size={20} className="text-rose-deeper" />
                </div>
                <h3 className="font-semibold text-brown text-lg mb-2 tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-brown-light text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent episodes — parchment tile */}
      {episodes.length > 0 && (
        <section className="bg-cream py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-semibold text-brown text-3xl tracking-tight mb-8">
              최근 에피소드
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {episodes.slice(0, 4).map((ep, i) => (
                <motion.div
                  key={ep.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-cream-light rounded-2xl p-5 border border-cream-dark cursor-pointer hover:border-rose-dust/40 hover:shadow-card transition-all"
                >
                  <div className="flex items-start gap-3">
                    <img src="/youyou_webtoon00.jpeg" alt="" className="w-10 h-10 object-contain flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-brown text-sm truncate">{ep.topic}</p>
                      <p className="text-brown-muted text-xs mt-0.5">{ep.panels.length}컷 생성됨</p>
                      <div className="flex gap-1.5 mt-2 flex-wrap">
                        <span className="text-xs bg-rose-light text-rose-deeper px-2 py-0.5 rounded-full">
                          {ep.tone}
                        </span>
                        <span className="text-xs bg-cream-dark text-brown-light px-2 py-0.5 rounded-full">
                          {ep.platform}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA section — dark */}
      <section className="bg-brown py-24 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <img
            src="/youyou_webtoon00.jpeg"
            alt="YouYou Nomad"
            className="w-24 h-24 object-contain mx-auto mb-6 opacity-90"
          />
          <h2 className="font-display font-semibold text-white text-4xl tracking-tight mb-4">
            지금 바로 시작해봐요
          </h2>
          <p className="text-white/60 text-lg mb-8">
            주제 하나로 4컷 만화 + 쇼츠 대본이 완성돼요
          </p>
          <Link
            to="/generate"
            className="inline-flex items-center gap-2 bg-rose-dust text-white font-medium px-8 py-4 rounded-full hover:bg-rose-dark active:scale-95 transition-all duration-200 shadow-rose text-lg"
          >
            <Sparkles size={18} />
            무료로 시작하기
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-cream-dark py-10 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/youyou_webtoon00.jpeg" alt="" className="w-6 h-6 object-contain" />
            <span className="text-brown-light text-sm font-medium">YouYou Nomad Studio</span>
          </div>
          <p className="text-brown-faint text-xs">
            AI 시대 감정을 귀엽고 유쾌하게 기록하는 4컷 콘텐츠 엔진
          </p>
        </div>
      </footer>
    </div>
  )
}
