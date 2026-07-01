import { form, getFormData, validateFormData, clearFormError } from './form.js';
import {
  showLoading,
  hideLoading,
  showError,
  hideError,
  showResult,
  hideResult,
  resetCopyBtn,
} from './ui.js';
import { generateLetter } from './api.js';

function getErrorMessage(err) {
  if (err.status === 429) {
    return 'Слишком много запросов. Подождите немного и попробуйте снова.';
  }
  if (err.status === 500 || err.status === 502) {
    return 'Сервер временно недоступен. Попробуйте позже.';
  }
  return err.message || 'Произошла ошибка. Попробуйте ещё раз.';
}

async function handleSubmit(event) {
  event.preventDefault();

  hideError();
  hideResult();
  resetCopyBtn();

  const data = getFormData();

  if (!validateFormData(data)) {
    return;
  }

  showLoading();

  try {
    const text = await generateLetter(data);
    showResult(text);
  } catch (err) {
    showError(getErrorMessage(err));
  } finally {
    hideLoading();
  }
}

form.addEventListener('submit', handleSubmit);
form.addEventListener('input', clearFormError);
