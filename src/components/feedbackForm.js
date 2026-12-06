import { whatsappUrl } from '../data/contact.js';

// Feedback form: no backend, it validates the answers and opens WhatsApp with the message ready to send.

const MIN_MESSAGE = 5;
const MAX_MESSAGE = 600;
const MAX_NAME = 60;

const clean = (value, max) => String(value || '').replace(/\s+/g, ' ').trim().slice(0, max);
const stars = (rating) => '★'.repeat(rating) + '☆'.repeat(5 - rating);

export function buildFeedbackMessage({ who, rating, name, message }) {
  const lines = [
    'Feedback para a NovaTech',
    `Nota: ${stars(rating)} (${rating}/5)`,
    `De: ${name || 'Sem nome'} · ${who}`,
    '',
    message
  ];
  return lines.join('\n');
}

function readForm(form) {
  const data = new FormData(form);
  return {
    who: clean(data.get('who'), 40) || 'Visitante do site',
    rating: Number(data.get('rating')) || 0,
    name: clean(data.get('name'), MAX_NAME),
    // Keep line breaks the visitor typed, only trim the ends.
    message: String(data.get('message') || '').trim().slice(0, MAX_MESSAGE)
  };
}

function validate({ rating, message }) {
  if (rating < 1 || rating > 5) return 'Escolha uma nota de 1 a 5 estrelas.';
  if (message.length < MIN_MESSAGE) return 'Escreva pelo menos algumas palavras no feedback.';
  return '';
}

export function setupFeedbackForm() {
  const form = document.getElementById('feedback-form');
  if (!form) return;
  const status = document.getElementById('feedback-status');
  const count = document.getElementById('feedback-count');
  const textarea = form.elements.message;

  const say = (text, kind) => {
    status.textContent = text;
    status.dataset.kind = kind;
  };

  textarea.addEventListener('input', () => { count.textContent = String(textarea.value.length); });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = readForm(form);
    const error = validate(answers);
    if (error) {
      say(error, 'error');
      (answers.rating ? textarea : form.querySelector('input[name="rating"]')).focus();
      return;
    }
    const url = whatsappUrl(buildFeedbackMessage(answers));
    // window.open returns null with the "noopener" feature, so cut the opener by hand to detect popup blocking.
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = url;
    say('Abrimos o WhatsApp com o seu feedback. É só tocar em enviar. Obrigado!', 'ok');
  });
}
