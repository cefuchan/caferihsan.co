import { submitContact } from '../lib/contact';

document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach(form => {
  if (form.dataset.ready !== 'true') return;
  const fields = form.querySelector<HTMLFieldSetElement>('[data-form-fields]');
  const feedback = form.querySelector<HTMLElement>('[data-form-feedback]');
  const message = form.querySelector<HTMLElement>('[data-form-message]');
  let pending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    pending = true;
    const body = new FormData(form);
    if (fields) fields.disabled = true;
    form.setAttribute('aria-busy', 'true');
    if (feedback) feedback.hidden = true;
    try {
      const result = await submitContact(form.action, body);
      if (result.ok) form.reset();
      if (message) message.textContent = result.message;
      if (feedback) {
        feedback.dataset.state = result.ok ? 'success' : 'error';
        feedback.setAttribute('role', result.ok ? 'status' : 'alert');
        feedback.setAttribute('aria-live', result.ok ? 'polite' : 'assertive');
        feedback.hidden = false;
      }
    } finally {
      pending = false;
      if (fields) fields.disabled = false;
      form.setAttribute('aria-busy', 'false');
      feedback?.focus({ preventScroll: true });
    }
  });
});
