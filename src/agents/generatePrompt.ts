import { chatCompletion } from '../services/openai'
import { IMAGE_PROMPT_SYSTEM, CHARACTER_BASE_PROMPT } from '../prompts/comicPrompt'
import type { PanelStructure, Panel } from '../types/episode'

interface DialogueSet {
  panel1: string
  panel2: string
  panel3: string
  panel4: string
}

const PANEL_SCENES = [
  { emotion: 'excited and hopeful', camera: 'medium close-up', lighting: 'warm golden sunlight', scene: 'cozy Starbucks café daytime' },
  { emotion: 'shocked and panicked', camera: 'close-up dramatic', lighting: 'screen glow on face', scene: 'Starbucks table chaos' },
  { emotion: 'exhausted but determined', camera: 'wide shot', lighting: 'late-night warm café light', scene: 'cluttered desk with empty cups' },
  { emotion: 'tired but curious tiny smile', camera: 'medium shot golden hour', lighting: 'soft morning sunlight', scene: 'Starbucks morning window' },
]

export async function generateImagePrompts(
  topic: string,
  structure: PanelStructure[],
  dialogues: DialogueSet
): Promise<Panel[]> {
  const dialogueList = [dialogues.panel1, dialogues.panel2, dialogues.panel3, dialogues.panel4]

  const userPrompt = `
주제: ${topic}

4컷 구조와 대사:
${structure.map((s, i) => `${i + 1}컷(${s.role}): "${dialogueList[i]}"`).join('\n')}

각 컷의 Pixar 스타일 3D 이미지 프롬프트를 영어로 생성해줘.
캐릭터: YouYou Nomad (흰 토끼, 핑크 볼캡, 둥근 안경, 크림 후디, 스타벅스 컵)

아래 JSON 형식으로 반환해:
{
  "panels": [
    {
      "panelNumber": 1,
      "scene": "영어 배경 묘사",
      "emotion": "영어 감정 묘사",
      "camera": "카메라 구도",
      "lighting": "조명 묘사",
      "imagePrompt": "전체 이미지 프롬프트 (영어, 2~3문장)"
    }
  ]
}
`
  const raw = await chatCompletion(IMAGE_PROMPT_SYSTEM, userPrompt)
  const parsed = JSON.parse(raw)
  const promptPanels = parsed.panels || []

  return structure.map((s, i) => {
    const p = promptPanels[i] || {}
    const defaults = PANEL_SCENES[i]
    const basePrompt = CHARACTER_BASE_PROMPT
    const scenePrompt = p.imagePrompt || buildDefaultPrompt(s.role, defaults)

    return {
      id: `panel-${i + 1}`,
      panelNumber: i + 1,
      role: s.role,
      dialogue: dialogueList[i],
      imagePrompt: `${basePrompt}\n\n${scenePrompt}`,
      emotion: p.emotion || defaults.emotion,
      scene: p.scene || defaults.scene,
      camera: p.camera || defaults.camera,
      lighting: p.lighting || defaults.lighting,
    }
  })
}

function buildDefaultPrompt(role: string, defaults: typeof PANEL_SCENES[0]): string {
  return `Panel scene: YouYou Nomad inside a ${defaults.scene}. Character shows ${defaults.emotion} expression. ${defaults.camera} shot with ${defaults.lighting}. Pixar-like emotional 3D rendering, cinematic quality.`
}
