const navBar = document.getElementById('nav-bar');

let scrolled = {
  scrolled: false,
  setScrolled(value: boolean) {
    this.scrolled = value;
  },
};

const onScroll = () => {
  scrolled.setScrolled(window.scrollY > 50);
  scrolled.scrolled
    ? navBar?.classList.add('scrolled')
    : navBar?.classList.remove('scrolled');
};

window.addEventListener('scroll', onScroll, { passive: true });
