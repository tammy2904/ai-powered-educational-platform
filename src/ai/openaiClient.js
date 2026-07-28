const DEFAULT_MODEL = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini'

export async function chatCompletion({ system, user, temperature = 0.4 }) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey) {
    return { ok: false, error: 'VITE_OPENAI_API_KEY is not set' }
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        temperature,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      return { ok: false, error: errText || response.statusText }
    }

    const data = await response.json()
    const text = data.choices?.[0]?.message?.content?.trim() || ''
    return { ok: true, text }
  } catch (error) {
    return { ok: false, error: String(error) }
  }
}
