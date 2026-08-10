const header = document.getElementById('site-header');
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

const handleScroll = () => {
  if (window.scrollY > 35) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};

const toggleMenu = () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
};

navToggle.addEventListener('click', toggleMenu);
window.addEventListener('scroll', handleScroll);

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
    }
  });
});
