const form = document.getElementById('letter-form');
const topicInput = document.getElementById('topic');
const toneSelect = document.getElementById('tone');
const typeInputs = document.querySelectorAll('input[name="type"]');
const topicError = document.getElementById('topic-error');

const MAX_TOPIC_LENGTH = 2000;

function getSelectedType() {
  for (const input of typeInputs) {
    if (input.checked) {
      return input.value;
    }
  }
  return 'new';
}

function getFormData() {
  return {
    topic: topicInput.value.trim(),
    tone: toneSelect.value,
    type: getSelectedType(),
  };
}

function validateFormData(data) {
  if (!data.topic) {
    topicError.textContent = 'Опишите суть письма';
    topicInput.focus();
    return false;
  }

  if (data.topic.length > MAX_TOPIC_LENGTH) {
    topicError.textContent = `Максимум ${MAX_TOPIC_LENGTH} символов`;
    return false;
  }

  topicError.textContent = '';
  return true;
}

function clearFormError() {
  topicError.textContent = '';
}

export { form, getFormData, validateFormData, clearFormError };
