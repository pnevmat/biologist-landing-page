import { navButtons } from '../utils/nav/navButtons';

const navBar = document.getElementById('nav-bar');
const scientistName = document.getElementById('scientist-name');
const navBtnElements = navButtons.map(btn => document.getElementById(btn.id));

let scrolled = {
  scrolled: false,
  setScrolled(value: boolean) {
    this.scrolled = value;
  },
};

const onScroll = () => {
  scrolled.setScrolled(window.scrollY > 50);
  console.log('Scrolled: ', scrolled.scrolled);
  scrolled.scrolled
    ? navBar?.classList.add('scrolled')
    : navBar?.classList.remove('scrolled');
  scrolled.scrolled
    ? scientistName?.classList.add('scrolled')
    : scientistName?.classList.remove('scrolled');
  navBtnElements.forEach(elem =>
    (elem as HTMLButtonElement).classList[scrolled.scrolled ? 'add' : 'remove'](
      'scrolled',
    ),
  );
};

window.addEventListener('scroll', onScroll, { passive: true });
