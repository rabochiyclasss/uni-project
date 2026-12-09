import { api } from '../api.js';

// P10 contact form on info-centre.html: inline validation, then api.post('contact', data).
// The markup is static HTML in info-centre.html; this file only adds behaviour.

const MIN_MESSAGE_LENGTH = 20;
// Simple shape check (something@something.domain); the backend validates again next semester.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBMIT_TEXT = 'Send message';
const SENDING_TEXT = 'Sending…';

// One rule per field, in form order: returns an error message, or '' when the value is valid.
const RULES = {
  name: (value) => (value ? '' : 'Enter your name.'),
  email: (value) => {
    if (!value) return 'Enter your e-mail address.';
    return EMAIL_PATTERN.test(value) ? '' : 'Enter an e-mail address like name@example.com.';
  },
  topic: (value) => (value ? '' : 'Choose a topic.'),
  message: (value) => (value.length >= MIN_MESSAGE_LENGTH
    ? ''
    : `Write at least ${MIN_MESSAGE_LENGTH} characters (now ${value.length}).`),
};

// Trimmed values of all fields, in the shape of the POST contact request (PRD §3.4).
function readData(form) {
  const data = {};
  Object.keys(RULES).forEach((name) => {
    data[name] = form.elements[name].value.trim();
  });
  return data;
}

// Show or clear the inline error of one field; the error id is added to or removed from aria-describedby.
function setFieldError(field, message) {
  const error = document.getElementById(`${field.id}-error`);
  const ids = (field.getAttribute('aria-describedby') || '')
    .split(' ')
    .filter((id) => id && id !== error.id);

  error.textContent = message;
  if (message) {
    ids.push(error.id);
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.removeAttribute('aria-invalid');
  }

  if (ids.length > 0) {
    field.setAttribute('aria-describedby', ids.join(' '));
  } else {
    field.removeAttribute('aria-describedby');
  }
}

// Check one field against its rule and update its error; returns true when valid.
function validateField(form, name) {
  const field = form.elements[name];
  const message = RULES[name](field.value.trim());
  setFieldError(field, message);
  return message === '';
}

// Check every field; returns the first invalid field, or null when the form is valid.
function validateForm(form) {
  let firstInvalid = null;
  Object.keys(RULES).forEach((name) => {
    if (!validateField(form, name) && !firstInvalid) {
      firstInvalid = form.elements[name];
    }
  });
  return firstInvalid;
}

// Clear the success and failure messages before a new attempt.
function clearResults(ui) {
  ui.success.textContent = '';
  ui.failure.replaceChildren();
  ui.failure.classList.remove('state', 'state--error');
}

// Switch the submit button between "Send message" and the disabled "Sending…" state.
function setSending(ui, isSending) {
  ui.button.disabled = isSending;
  ui.button.textContent = isSending ? SENDING_TEXT : SUBMIT_TEXT;
}

// Announce the failure in the alert region; the entered data stays in the form (P10-AC3).
function showFailure(ui, error) {
  const message = document.createElement('p');
  message.className = 'state__message';
  message.textContent = 'Your message was not sent. Please try again in a moment.';
  const detail = document.createElement('p');
  detail.textContent = error instanceof Error ? error.message : 'Unknown error.';
  ui.failure.classList.add('state', 'state--error');
  ui.failure.replaceChildren(message, detail);
}

// Send valid data through api.post(); announce success and reset, or show the error and keep the data.
async function sendForm(form, ui) {
  setSending(ui, true);
  try {
    await api.post('contact', readData(form));
    form.reset();
    delete form.dataset.submitted;
    ui.success.textContent = 'Thank you, your message has been sent. The Tourist info centre will reply by e-mail.';
  } catch (error) {
    showFailure(ui, error);
  } finally {
    setSending(ui, false);
    // A disabled button loses focus in some browsers; bring keyboard users back to it.
    if (!form.contains(document.activeElement)) ui.button.focus();
  }
}

// Submit handler: stop the page reload, validate, focus the first invalid field or send.
async function handleSubmit(event, form, ui) {
  event.preventDefault();
  if (ui.button.disabled) return;

  clearResults(ui);
  form.dataset.submitted = 'true';
  const firstInvalid = validateForm(form);
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }
  await sendForm(form, ui);
}

// After the first submit attempt, re-check a field while the user corrects it.
function handleFieldChange(event, form) {
  const { name } = event.target;
  if (form.dataset.submitted === 'true' && Object.prototype.hasOwnProperty.call(RULES, name)) {
    validateField(form, name);
  }
}

// Find the form and its result regions and attach the listeners.
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const ui = {
    button: document.getElementById('contact-submit'),
    success: document.getElementById('contact-success'),
    failure: document.getElementById('contact-failure'),
  };

  form.addEventListener('submit', (event) => handleSubmit(event, form, ui));
  form.addEventListener('input', (event) => handleFieldChange(event, form));
  form.addEventListener('change', (event) => handleFieldChange(event, form));
}

initContactForm();
