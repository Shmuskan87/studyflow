import { serve } from 'https://deno.land/std@0.224.0/http/server.ts'

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

type ChatMessage = { role: 'user' | 'model'; content: string }

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' },
  })
}

serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers })

  if (request.method !== 'POST') return json({ error: 'Only POST requests are supported.' }, 405)

  const apiKey = Deno.env.get('GEMINI_API_KEY')
  const model = Deno.env.get('GEMINI_MODEL') || 'gemini-2.5-flash-lite'
  if (!apiKey) return json({ error: 'Gemini is not configured. Add GEMINI_API_KEY to Supabase Edge Function Secrets.' }, 503)

  let payload: { question?: unknown; history?: unknown }
  try {
    payload = await request.json()
  } catch {
    return json({ error: 'Request body must be valid JSON.' }, 400)
  }

  const question = typeof payload.question === 'string' ? payload.question.trim() : ''
  if (!question) return json({ error: 'Ask a question before sending.' }, 400)
  if (question.length > 4000) return json({ error: 'Questions must be 4,000 characters or fewer.' }, 413)

  const history = Array.isArray(payload.history)
    ? payload.history.filter((item): item is ChatMessage => {
        if (!item || typeof item !== 'object') return false
        const candidate = item as Record<string, unknown>
        return (candidate.role === 'user' || candidate.role === 'model') && typeof candidate.content === 'string' && candidate.content.length <= 8000
      }).slice(-12)
    : []

  const contents = [
    ...history.map((message) => ({ role: message.role, parts: [{ text: message.content }] })),
    { role: 'user', parts: [{ text: question }] },
  ]

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: 'You are StudyFlow AI, a patient study coach. Answer the student’s actual question directly, accurately, and in a clear helpful way. Use Markdown when useful. For programming questions, explain the cause and provide safe, runnable examples. For study plans, ask for missing details only when necessary and otherwise make reasonable assumptions.' }] },
      contents,
      generationConfig: { temperature: 0.4, maxOutputTokens: 1200 },
    }),
  })

  const result = await response.json().catch(() => null)
  if (!response.ok) {
    const providerMessage = result?.error?.message || 'Gemini returned an unexpected error.'
    return json({ error: providerMessage }, response.status >= 500 ? 502 : response.status)
  }

  const answer = result?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || '').join('').trim()
  if (!answer) return json({ error: 'Gemini returned an empty response. Please try again.' }, 502)
  return json({ answer, model })
})
