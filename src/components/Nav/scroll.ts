import { navButtons } from '../../utils/nav/navButtons';

const scrollToIds = [
  { top: 0 },
  ...navButtons.map(navBtn => navBtn.id),
  'contact',
];

const navBtnsIds = [
  'scientist-name',
  ...navButtons.map(navBtn => navBtn.label),
  'book-event',
];

const scrollTo = (id: string | object) => {
  const settings = { behavior: 'smooth' };
  if (typeof id === 'object') {
    window.scrollTo({ ...id, ...settings } as ScrollOptions);
  } else {
    document
      .getElementById(id)
      ?.scrollIntoView(settings as ScrollIntoViewOptions);
  }
};

navBtnsIds.forEach((id, i) => {
  const scrollToId = scrollToIds[i];
  document
    .getElementById(id)
    ?.addEventListener('click', () => scrollTo(scrollToId));
});
