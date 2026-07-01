import OpenAI from 'openai';

const apiKey = process.env.DEEPSEEK_API_KEY;
const baseURL = process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com';
const MODEL = 'deepseek-chat';
const MAX_TOKENS = 1500;
const TEMPERATURE = 0.7;

let client = null;

function getClient() {
  if (!apiKey) {
    throw new Error('Ключ API не настроен на сервере');
  }

  if (!client) {
    client = new OpenAI({ apiKey, baseURL });
  }

  return client;
}

async function generateText({ system, user }) {
  const openai = getClient();

  const response = await openai.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    max_tokens: MAX_TOKENS,
    temperature: TEMPERATURE,
  });

  const text = response.choices?.[0]?.message?.content;

  if (!text) {
    throw new Error('Модель вернула пустый ответ');
  }

  return text.trim();
}

export { generateText };
