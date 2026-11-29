document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const setError = (id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim() || '';
    const email = document.getElementById('email')?.value.trim() || '';
    const subject = document.getElementById('subject')?.value.trim() || '';
    const message = document.getElementById('message')?.value.trim() || '';
    const feedback = document.getElementById('form-message');

    setError('name-error', name.length < 2 ? 'Please enter your name.' : '');
    setError('email-error', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email.' : '');
    setError('subject-error', subject.length < 3 ? 'Please enter a subject.' : '');
    setError('message-error', message.length < 10 ? 'Please enter at least 10 characters.' : '');

    const valid = name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && subject.length >= 3 && message.length >= 10;
    if (feedback) {
      feedback.className = 'form-message ' + (valid ? 'success' : 'error');
      feedback.textContent = valid ? 'Thank you! Your message has been validated (demo mode).' : 'Please fix the errors above.';
    }
    if (valid) form.reset();
  });
});
