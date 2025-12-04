document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const trackButtons = document.querySelectorAll('.track-btn');
  const accordions = document.querySelectorAll('.accordion');

  body.classList.add('mode-fast');

  trackButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const track = button.dataset.track;

      body.classList.remove('mode-fast', 'mode-quality');
      body.classList.add(`mode-${track}`);

      trackButtons.forEach((btn) => btn.classList.remove('track-btn--active'));
      button.classList.add('track-btn--active');
    });
  });

  accordions.forEach((accordion) => {
    const toggle = accordion.querySelector('.accordion__toggle');
    const panel = accordion.querySelector('.accordion__panel');

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

      toggle.setAttribute('aria-expanded', String(!isExpanded));
      panel.classList.toggle('open');
    });
  });
});
