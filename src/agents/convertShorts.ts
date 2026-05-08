import { chatCompletion } from '../services/openai'
import { SHORTS_SYSTEM_PROMPT } from '../prompts/shortsPrompt'
import type { Panel, ShortsScript } from '../types/episode'

export async function convertToShorts(
  topic: string,
  panels: Panel[]
): Promise<ShortsScript> {
  const panelText = panels
    .map((p) => `${p.panelNumber}컷(${p.role}): "${p.dialogue}"`)
    .join('\n')

  const userPrompt = `
주제: ${topic}

4컷 만화:
${panelText}

이 4컷 만화를 30초 쇼츠 대본으로 변환해줘.
아래 JSON 형식으로 반환해:
{
  "hook": "0~3초 Hook 문장 (강렬하게 시작)",
  "conflict": "3~10초 갈등 내레이션",
  "climax": "10~25초 감정 심화 내레이션",
  "resolution": "25~30초 결론 내레이션",
  "narration": "전체 내레이션 (한 문단)",
  "subtitle": "임팩트 있는 자막 한 줄",
  "bgmMood": "추천 BGM 무드 (영어)",
  "hashtags": ["해시태그1", "해시태그2", "해시태그3", "해시태그4", "해시태그5"]
}
`
  const raw = await chatCompletion(SHORTS_SYSTEM_PROMPT, userPrompt)
  const parsed = JSON.parse(raw)

  return {
    hook: parsed.hook || '이거 공감되면 좋아요 눌러줘',
    conflict: parsed.conflict || '갈등이 시작됩니다',
    climax: parsed.climax || '감정이 깊어집니다',
    resolution: parsed.resolution || '작은 희망을 찾았어요',
    narration: parsed.narration || panelText,
    subtitle: parsed.subtitle || topic,
    bgmMood: parsed.bgmMood || 'cute energetic',
    hashtags: parsed.hashtags || ['#유유노마드', '#AI일상', '#4컷만화', '#공감', '#귀여운'],
  }
}
