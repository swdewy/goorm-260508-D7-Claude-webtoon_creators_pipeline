import OpenAI from 'openai'

let _client: OpenAI | null = null

export function getOpenAIClient(): OpenAI {
  if (!_client) {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    if (!apiKey) {
      throw new Error('VITE_OPENAI_API_KEY is not set. .env 파일에 API 키를 입력해주세요.')
    }
    _client = new OpenAI({ apiKey, dangerouslyAllowBrowser: true })
  }
  return _client
}

export async function chatCompletion(
  systemPrompt: string,
  userPrompt: string,
  model = 'gpt-4o'
): Promise<string> {
  const client = getOpenAIClient()
  const response = await client.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.85,
    response_format: { type: 'json_object' },
  })
  return response.choices[0]?.message?.content ?? '{}'
}
