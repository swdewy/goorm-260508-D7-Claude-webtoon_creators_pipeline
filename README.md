# YouYou Nomad Studio

> AI 시대 감정을 귀엽고 유쾌하게 기록하는 **4컷 콘텐츠 자동 생성 플랫폼**

![YouYou Nomad Studio](public/character.png)

---

## 개요

**YouYou Nomad Studio**는 GPT-4o 기반 AI 에이전트가 주제·감정·분위기만 입력받아  
4컷 만화 스토리 → 대사 → 이미지 프롬프트 → 쇼츠 대본까지 자동으로 생성해주는 웹앱입니다.

```
시대 Pain Point
     ↓
4컷 감정 서사 (기대 → 혼란 → 시행착오 → 희망)
     ↓
캐릭터 리액션 + 귀여운 대사
     ↓
Pixar 스타일 이미지 프롬프트
     ↓
30초 쇼츠 대본 + SNS 해시태그
```

---

## 주요 기능

| 기능 | 설명 |
|------|------|
| 🎭 감정 서사 생성 | AI가 시대 Pain Point를 분석해 공감 가득한 4컷 감정 구조 자동 설계 |
| 💬 대사 자동 생성 | 짧고 귀여운 반말 대사, 밈 감성, 과장된 리액션 |
| 🖼 이미지 프롬프트 | Pixar 스타일 3D 캐릭터 렌더링을 위한 영어 프롬프트 자동 생성 |
| 🎬 쇼츠 변환 | 4컷 → 30초 쇼츠 대본 (Hook / 갈등 / 감정 심화 / 결론) |
| 📋 원클릭 복사 | 대사, 프롬프트, 쇼츠 대본 개별/전체 복사 |

---

## 스택

**프론트엔드**

| 역할 | 기술 |
|------|------|
| Framework | React 18 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand |
| Animation | Framer Motion |

**AI / LLM**

| 역할 | 모델 |
|------|------|
| 전체 파이프라인 | GPT-4o (OpenAI) |
| 이미지 프롬프트 스타일 | Pixar / Gemini 참조 |

---

## 시작하기

### 1. 클론

```bash
git clone https://github.com/swdewy/goorm-260508-D7-Claude-webtoon_creators_pipeline.git
cd goorm-260508-D7-Claude-webtoon_creators_pipeline
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경변수 설정

```bash
cp .env.example .env
```

`.env` 파일을 열고 OpenAI API 키를 입력합니다.

```env
VITE_OPENAI_API_KEY=sk-...
```

> API 키 발급: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

---

## 폴더 구조

```
src/
├── agents/             # AI 에이전트 파이프라인
│   ├── analyzeTopic.ts     # AGENT-01: 주제 감정 분석
│   ├── generatePanels.ts   # AGENT-02: 4컷 감정 구조 생성
│   ├── generateDialogue.ts # AGENT-03: 컷별 대사 생성
│   ├── generatePrompt.ts   # AGENT-04: 이미지 프롬프트 생성
│   └── convertShorts.ts    # AGENT-05: 쇼츠 대본 변환
├── prompts/            # 시스템 프롬프트 템플릿
├── services/           # OpenAI 클라이언트
├── store/              # Zustand 상태 관리
├── types/              # TypeScript 타입 정의
├── components/         # 공통 UI 컴포넌트
└── pages/              # 라우팅 페이지
    ├── Dashboard.tsx       # 랜딩 홈
    ├── EpisodeGenerator.tsx # 4컷 생성 메인
    └── ShortsStudio.tsx    # 쇼츠 대본 뷰어
```

---

## AI 에이전트 파이프라인

```
사용자 입력 (주제 / Pain Point / 분위기 / 플랫폼)
         ↓
AGENT-01  주제 분석       → emotion, painPoint, keywords
         ↓
AGENT-02  4컷 구조 설계   → 기대 / 혼란 / 시행착오 / 희망
         ↓
AGENT-03  대사 생성       → panel1~4 dialogue
         ↓
AGENT-04  이미지 프롬프트 → Pixar 3D scene prompt × 4
         ↓
AGENT-05  쇼츠 변환      → Hook / 갈등 / 심화 / 결론 / 해시태그
```

---

## 디자인 팔레트

| 역할 | 색상 |
|------|------|
| 배경 | `#F4F1ED` Warm Cream |
| 강조 | `#D4A3A3` Dusty Rose |
| 텍스트 | `#3E322C` Dark Brown |

Apple 디자인 시스템 기반 — 타일 교차, 네거티브 자간, 필 버튼, Framer Motion 애니메이션.

---

## 캐릭터

**YouYou Nomad** — 흰 토끼 · 핑크 볼캡 · 둥근 안경 · 크림 후디 · 스타벅스 아이스 아메리카노 · MacBook

AI 시대를 살아가는 노마드 크리에이터의 감정을 대변하는 마스코트입니다.

---

## 보안 주의사항

- `.env` 파일은 `.gitignore`에 포함되어 **절대 커밋되지 않습니다**
- API 키는 로컬 `.env` 파일에만 보관하세요
- 프로덕션 배포 시 환경변수를 서버 사이드에서 관리하는 방식으로 전환하세요

---

## 라이선스

MIT
