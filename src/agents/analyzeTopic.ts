import { chatCompletion } from '../services/openai'
import { EMOTION_SYSTEM_PROMPT } from '../prompts/emotionPrompt'
import type { InputForm, TopicAnalysis } from '../types/episode'

export async function analyzeTopic(form: InputForm): Promise<TopicAnalysis> {
  const userPrompt = `
주제: ${form.topic}
추가 Pain Point: ${form.painPoint || '없음'}
분위기: ${form.tone}

위 주제를 분석해서 아래 JSON 형식으로 반환해줘:
{
  "painPoint": "핵심 Pain Point (한 문장)",
  "emotion": "핵심 감정 키워드 (예: 업데이트 피로, 비교 불안, 설렘과 혼란)",
  "tone": "${form.tone}",
  "keywords": ["감정키워드1", "감정키워드2", "감정키워드3"]
}
`
  const raw = await chatCompletion(EMOTION_SYSTEM_PROMPT, userPrompt)
  const parsed = JSON.parse(raw)
  return {
    painPoint: parsed.painPoint || form.painPoint || form.topic,
    emotion: parsed.emotion || '혼란',
    tone: form.tone,
    keywords: parsed.keywords || [],
  }
}
