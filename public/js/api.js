const REQUEST_TIMEOUT = 30000;

async function generateLetter(payload) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const data = await response.json();

    if (!response.ok) {
      const message = data.error || 'Не удалось сгенерировать письмо';
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }

    return data.text;
  } catch (err) {
    clearTimeout(timeoutId);

    if (err.name === 'AbortError') {
      throw new Error('Время ожидания истекло. Попробуйте ещё раз.');
    }

    if (err instanceof TypeError) {
      throw new Error('Не удалось подключиться к серверу. Проверьте интернет.');
    }

    throw err;
  }
}

export { generateLetter };
