import { chatCompletion } from '../services/openai'
import { DIALOGUE_SYSTEM_PROMPT } from '../prompts/emotionPrompt'
import type { PanelStructure, TopicAnalysis } from '../types/episode'

interface DialogueResult {
  panel1: string
  panel2: string
  panel3: string
  panel4: string
}

export async function generateDialogue(
  topic: string,
  analysis: TopicAnalysis,
  structure: PanelStructure[]
): Promise<DialogueResult> {
  const structureText = structure
    .map((p) => `${p.panel}컷(${p.role}): ${p.mood}`)
    .join('\n')

  const userPrompt = `
주제: ${topic}
감정: ${analysis.emotion}
Pain Point: ${analysis.painPoint}

4컷 구조:
${structureText}

각 컷의 대사를 짧고 귀엽게 만들어줘 (반말, 밈 감성, 1~2줄).
아래 JSON 형식으로 반환해:
{
  "panel1": "1컷 대사",
  "panel2": "2컷 대사",
  "panel3": "3컷 대사",
  "panel4": "4컷 대사"
}
`
  const raw = await chatCompletion(DIALOGUE_SYSTEM_PROMPT, userPrompt)
  const parsed = JSON.parse(raw)
  return {
    panel1: parsed.panel1 || '오??',
    panel2: parsed.panel2 || '잠깐만…',
    panel3: parsed.panel3 || '왜 안 되는데에에…',
    panel4: parsed.panel4 || '근데 조금 재밌을지도?',
  }
}
