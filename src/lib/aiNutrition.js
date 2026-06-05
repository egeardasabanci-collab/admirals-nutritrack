function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = String(reader.result)
      resolve(result.split(',')[1])
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function parseJsonFromText(text) {
  const cleaned = text.replace(/```json|```/g, '').trim()
  const start = cleaned.indexOf('{')
  const end = cleaned.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('AI yanıtı JSON formatında değil.')
  return JSON.parse(cleaned.slice(start, end + 1))
}

function normalizeAiFoodResult(result) {
  return {
    name: result.name || result.food || 'Tespit edilen yemek',
    brand: result.brand || '',
    amount: result.amount || result.portion || 1,
    unit: result.unit || 'porsiyon',
    kcal: Number(result.kcal || result.calories || 0),
    confidence: result.confidence || 'medium',
    notes: result.notes || '',
  }
}

export async function analyzeFoodWithGemini(file) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) throw new Error('VITE_GEMINI_API_KEY .env dosyasında tanımlı değil.')

  const base64 = await fileToBase64(file)
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text:
                  'Bu yemek fotoğrafını analiz et. Sadece JSON döndür: {"name":"", "brand":"", "amount":1, "unit":"porsiyon", "kcal":0, "confidence":"low|medium|high", "notes":""}. Kaloriyi tahmini hesapla.',
              },
              {
                inline_data: {
                  mime_type: file.type || 'image/jpeg',
                  data: base64,
                },
              },
            ],
          },
        ],
      }),
    }
  )

  if (!response.ok) throw new Error('Gemini analizi başarısız oldu.')
  const data = await response.json()
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? ''
  return normalizeAiFoodResult(parseJsonFromText(text))
}

export async function analyzeFoodWithOpenAI(file) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY
  if (!apiKey) throw new Error('VITE_OPENAI_API_KEY .env dosyasında tanımlı değil.')

  const base64 = await fileToBase64(file)
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text:
                'Bu yemek fotoğrafını analiz et. Sadece JSON döndür: {"name":"", "brand":"", "amount":1, "unit":"porsiyon", "kcal":0, "confidence":"low|medium|high", "notes":""}. Kaloriyi tahmini hesapla.',
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:${file.type || 'image/jpeg'};base64,${base64}`,
              },
            },
          ],
        },
      ],
    }),
  })

  if (!response.ok) throw new Error('OpenAI Vision analizi başarısız oldu.')
  const data = await response.json()
  const text = data.choices?.[0]?.message?.content ?? '{}'
  return normalizeAiFoodResult(JSON.parse(text))
}
