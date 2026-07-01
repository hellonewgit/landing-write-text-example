const loadingEl = document.getElementById('loading');
const errorBanner = document.getElementById('error-banner');
const resultEl = document.getElementById('result');
const resultText = document.getElementById('result-text');
const copyBtn = document.getElementById('copy-btn');
const submitBtn = document.getElementById('submit-btn');

function showLoading() {
  loadingEl.classList.add('loading--visible');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Генерация…';
}

function hideLoading() {
  loadingEl.classList.remove('loading--visible');
  submitBtn.disabled = false;
  submitBtn.textContent = 'Собрать письмо';
}

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.classList.add('error-banner--visible');
}

function hideError() {
  errorBanner.classList.remove('error-banner--visible');
  errorBanner.textContent = '';
}

function showResult(text) {
  resultText.textContent = text;
  resultEl.classList.add('result--visible');
}

function hideResult() {
  resultEl.classList.remove('result--visible');
  resultText.textContent = '';
}

function resetCopyBtn() {
  copyBtn.textContent = 'Скопировать';
  copyBtn.classList.remove('result__copy--copied');
}

copyBtn.addEventListener('click', async () => {
  const text = resultText.textContent;
  if (!text) {
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = 'Скопировано!';
    copyBtn.classList.add('result__copy--copied');
    setTimeout(resetCopyBtn, 2000);
  } catch {
    copyBtn.textContent = 'Не удалось скопировать';
    setTimeout(resetCopyBtn, 2000);
  }
});

export {
  showLoading,
  hideLoading,
  showError,
  hideError,
  showResult,
  hideResult,
  resetCopyBtn,
};
