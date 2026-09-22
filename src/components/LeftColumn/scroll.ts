const subscribeForwardBtn = document.getElementById('subscribe-forward-btn');
const topicsNavigateBtn = document.getElementById('topics-navigate-btn');

const settings = { behavior: 'smooth' };

subscribeForwardBtn?.addEventListener('click', () =>
  document
    .getElementById('contact')
    ?.scrollIntoView(settings as ScrollIntoViewOptions),
);
topicsNavigateBtn?.addEventListener('click', () =>
  document
    .getElementById('speaking')
    ?.scrollIntoView(settings as ScrollIntoViewOptions),
);
