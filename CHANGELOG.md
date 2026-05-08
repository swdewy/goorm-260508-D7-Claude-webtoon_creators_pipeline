# Changelog

All notable changes to YouYou Nomad Studio are documented here.

---

## [1.0.0] — 2026-05-08

### Added

#### Core App
- React 18 + Vite + TypeScript 프로젝트 초기 구성
- Tailwind CSS 커스텀 팔레트 (Warm Cream / Dusty Rose / Dark Brown)
- React Router 기반 3페이지 라우팅 (`/`, `/generate`, `/shorts`)
- Zustand 전역 상태 관리 (`useEpisodeStore`)
- Framer Motion 애니메이션 (플로팅 캐릭터, 슬라이드업, 페이드인)

#### AI 에이전트 파이프라인 (GPT-4o)
- `analyzeTopic` — 주제 감정 분석 (Pain Point, emotion, keywords)
- `generatePanelStructure` — 4컷 감정 구조 생성 (기대→혼란→시행착오→희망)
- `generateDialogue` — 컷별 귀여운 반말 대사 생성
- `generateImagePrompts` — Pixar 스타일 영어 이미지 프롬프트 생성
- `convertToShorts` — 4컷 → 30초 쇼츠 대본 자동 변환

#### 페이지
- **Dashboard** — 히어로 캐릭터, 감정 공식 섹션, 기능 소개, 에피소드 목록
- **EpisodeGenerator** — 주제 입력 폼, 실시간 생성 로딩, 4컷 결과 + 쇼츠 탭 전환
- **ShortsStudio** — 에피소드별 30초 대본 타임라인 뷰어

#### 컴포넌트
- `LoadingScreen` — 5단계 진행 표시 + 캐릭터 플로팅 애니메이션
- `PanelCard` — 4컷 카드 (대사 + 이미지 프롬프트 + 메타 태그 + 원클릭 복사)
- `Navigation` — 다크 네비바 (로고 + 라우트 링크 + 활성 상태 필 버튼)
- `StepIndicator` — 3단계 진행 표시기
- `ApiKeyBanner` — 하단 API 키 입력 배너

#### 캐릭터 & 에셋
- `public/youyou_webtoon00.jpeg` — 메인 YouYou Nomad 캐릭터
- `public/youyou_webtoon01.jpeg` — 서브 캐릭터

#### 보안
- `.env` → `.gitignore` 등록으로 API 키 커밋 방지
- `.env.example` 제공으로 온보딩 가이드

### Infrastructure
- GitHub 리포지토리 생성 및 초기 푸시
- `README.md` — 설치 가이드, 파이프라인 다이어그램, 보안 주의사항
