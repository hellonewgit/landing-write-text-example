import { validateInput } from './lib/validate.js';
import { buildPrompt } from './lib/prompt.js';
import { generateText } from './lib/ai-client.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Метод не поддерживается' });
  }

  let body;

  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ ok: false, error: 'Неверный формат JSON' });
  }

  const { valid, errors } = validateInput(body);

  if (!valid) {
    return res.status(400).json({ ok: false, error: errors.join('. ') });
  }

  try {
    const prompt = buildPrompt(body);
    const text = await generateText(prompt);
    return res.status(200).json({ ok: true, text });
  } catch (err) {
    if (err.message?.includes('Ключ API не настроен')) {
      return res.status(500).json({ ok: false, error: 'Сервер не настроен. Обратитесь к администратору.' });
    }

    if (err.status === 429) {
      return res.status(429).json({ ok: false, error: 'Слишком много запросов. Попробуйте позже.' });
    }

    return res.status(502).json({ ok: false, error: 'Не удалось связаться с моделью. Попробуйте позже.' });
  }
}
