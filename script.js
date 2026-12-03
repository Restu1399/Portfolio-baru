
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  menuToggle.textContent =
    navMenu.classList.contains('open') ? '✕' : '☰';
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.textContent = '☰';
  });
});

const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('restu-theme');

if (savedTheme === 'light') {
  document.body.classList.add('light');
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');

  localStorage.setItem(
    'restu-theme',
    document.body.classList.contains('light') ? 'light' : 'dark'
  );
});

document.getElementById('year').textContent =
  new Date().getFullYear();
