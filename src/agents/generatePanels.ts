import { chatCompletion } from '../services/openai'
import { STRUCTURE_SYSTEM_PROMPT } from '../prompts/emotionPrompt'
import type { TopicAnalysis, PanelStructure } from '../types/episode'

export async function generatePanelStructure(
  topic: string,
  analysis: TopicAnalysis
): Promise<PanelStructure[]> {
  const userPrompt = `
주제: ${topic}
감정 분석: ${analysis.emotion}
Pain Point: ${analysis.painPoint}

유유노마드 감정 문법(기대→혼란→시행착오→희망)에 맞게 4컷 구조를 만들어줘.
아래 JSON 형식으로 반환해:
{
  "panels": [
    { "panel": 1, "role": "기대", "mood": "설레는 기대감" },
    { "panel": 2, "role": "혼란", "mood": "당황과 충격" },
    { "panel": 3, "role": "시행착오", "mood": "지침과 집착" },
    { "panel": 4, "role": "희망", "mood": "체념 속 작은 호기심" }
  ]
}
`
  const raw = await chatCompletion(STRUCTURE_SYSTEM_PROMPT, userPrompt)
  const parsed = JSON.parse(raw)
  return parsed.panels || defaultStructure()
}

function defaultStructure(): PanelStructure[] {
  return [
    { panel: 1, role: '기대', mood: '설레는 시작' },
    { panel: 2, role: '혼란', mood: '현실 충격' },
    { panel: 3, role: '시행착오', mood: '버티는 중' },
    { panel: 4, role: '희망', mood: '작은 호기심' },
  ]
}
