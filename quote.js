const form = document.querySelector('#quote-form');
const confirmation = document.querySelector('#confirmation');
const service = form.elements.service;
const requestedService = new URLSearchParams(location.search).get('service');
if (Array.from(service.options).some(option => option.value === requestedService)) {
  service.value = requestedService;
}

const rules = [
  [form.elements.name, input => input.value.trim() ? '' : 'Enter your name.'],
  [form.elements.email, input => input.value.trim() && input.validity.valid ? '' : 'Enter a valid email address, such as alex@example.com.'],
  [service, input => input.value ? '' : 'Choose a cleaning service.'],
  [form.elements.size, input => input.value ? '' : 'Choose a home size.'],
];

function validate(input, rule) {
  const message = rule(input);
  const error = document.getElementById(input.getAttribute('aria-describedby'));
  error.textContent = message;
  error.hidden = !message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
  return !message;
}

for (const [input, rule] of rules) {
  input.addEventListener('input', () => {
    if (input.hasAttribute('aria-invalid')) validate(input, rule);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = rules.filter(([input, rule]) => !validate(input, rule));
  if (invalid.length) {
    invalid[0][0].focus();
    return;
  }

  const size = form.elements.size.value;
  document.querySelector('#summary').textContent = `${service.selectedOptions[0].text} · ${size}`;
  form.reset();
  form.hidden = true;
  confirmation.hidden = false;
  document.querySelector('#confirmation-title').focus();
});

document.querySelector('#restart').addEventListener('click', () => {
  confirmation.hidden = true;
  form.hidden = false;
  form.elements.name.focus();
});
