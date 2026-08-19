const CONTACT_FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbw1OVZeBj3Q5y6_tC0s7ti18ZjgPIS1at2Ms3lFnmxEg0F3cqZcRyBLnAbqA9f_e7kKqg/exec';

async function sendMail() {
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const message = document.getElementById('cf-message').value.trim();
  const errorEl = document.getElementById('form-error');
  const submitButton = document.querySelector('#contact-form button');
  if (!name || !email || !subject || !message) {
    errorEl.textContent = 'Please fill in all fields before sending.';
    errorEl.style.display = 'block';
    return;
  }
  if (CONTACT_FORM_ENDPOINT.includes('PASTE_YOUR_')) {
    errorEl.textContent = 'The contact form is not configured yet. Add the Google Apps Script URL in script.js.';
    errorEl.style.display = 'block';
    return;
  }

  errorEl.style.display = 'none';
  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';

  try {
    const response = await fetch(CONTACT_FORM_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: new URLSearchParams({ name, email, subject, message })
    });
    document.getElementById('contact-form').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
  } catch (error) {
    errorEl.textContent = 'Something went wrong while sending. Please try again or email me directly.';
    errorEl.style.display = 'block';
    submitButton.disabled = false;
    submitButton.textContent = 'Send Message ✉️';
  }
}

function openCompose() {
  document.getElementById('compose-overlay').style.display = 'flex';
}

function closeCompose() {
  document.getElementById('compose-overlay').style.display = 'none';
  resetCompose();
}

function resetCompose() {
  document.getElementById('co-to').value = '';
  document.getElementById('co-subject').value = '';
  document.getElementById('co-message').value = '';
  document.getElementById('compose-error').style.display = 'none';
  document.getElementById('compose-form').style.display = 'block';
  document.getElementById('compose-success').style.display = 'none';
}

function sendCompose() {
  const to = document.getElementById('co-to').value.trim();
  const subject = document.getElementById('co-subject').value.trim();
  const message = document.getElementById('co-message').value.trim();
  const errEl = document.getElementById('compose-error');
  if (!to || !subject || !message) { errEl.style.display = 'block'; return; }
  errEl.style.display = 'none';
  window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  document.getElementById('compose-form').style.display = 'none';
  document.getElementById('compose-success').style.display = 'block';
}

document.getElementById('compose-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeCompose();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

