const MAX_TOPIC_LENGTH = 2000;
const VALID_TONES = ['formal', 'friendly', 'neutral'];
const VALID_TYPES = ['new', 'reply'];

function validateInput(data) {
  const errors = [];

  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['Неверный формат запроса'] };
  }

  const { topic, tone, type } = data;

  if (!topic || typeof topic !== 'string' || !topic.trim()) {
    errors.push('Опишите суть письма');
  } else if (topic.length > MAX_TOPIC_LENGTH) {
    errors.push(`Суть письма не должна превышать ${MAX_TOPIC_LENGTH} символов`);
  }

  if (!tone || !VALID_TONES.includes(tone)) {
    errors.push('Выберите корректный тон письма');
  }

  if (!type || !VALID_TYPES.includes(type)) {
    errors.push('Выберите корректный тип письма');
  }

  return { valid: errors.length === 0, errors };
}

export { validateInput, MAX_TOPIC_LENGTH, VALID_TONES, VALID_TYPES };
