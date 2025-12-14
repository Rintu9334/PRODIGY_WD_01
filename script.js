// Navbar scroll effect
const navbar = document.querySelector('.navbar');
const body = document.body;

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    body.classList.add('scrolled-page');
  } else {
    navbar.classList.remove('scrolled');
    body.classList.remove('scrolled-page');
  }
});
