const buttons = document.querySelectorAll('[data-filter]');
const entries = document.querySelectorAll('.entry');
buttons.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  buttons.forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
  entries.forEach(entry => { entry.hidden = Boolean(selected) && !JSON.parse(entry.dataset.tags).includes(selected); });
  document.querySelectorAll('.month-group').forEach(group => { group.hidden = !group.querySelector('.entry:not([hidden])'); });
  document.querySelectorAll('.year-group').forEach(group => { group.hidden = !group.querySelector('.month-group:not([hidden])'); });
  document.querySelector('#no-results').hidden = Boolean(document.querySelector('.entry:not([hidden])'));
}));
