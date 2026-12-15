// The waitlist form. No third-party code.
{
  // Waitlist: posts to the list service once it's set up; until then, explain.
  document.querySelectorAll('[data-signup]').forEach(form => {
    form.addEventListener('submit', e => {
      if (!form.action.includes('PLACEHOLDER')) return;
      e.preventDefault();
      form.querySelector('.form-status').textContent = 'Prototype: the waitlist isn’t connected yet, so nothing was sent.';
    });
  });
}
