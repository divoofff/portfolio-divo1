const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
// Dark mode toggle
const darkToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Simpan preferensi di localStorage
if (localStorage.getItem('darkMode') === 'enabled') {
  body.classList.add('dark');
  darkToggle.textContent = '☀️';
}

darkToggle.addEventListener('click', () => {
  body.classList.toggle('dark');

  if (body.classList.contains('dark')) {
    localStorage.setItem('darkMode', 'enabled');
    darkToggle.textContent = '☀️';
  } else {
    localStorage.setItem('darkMode', 'disabled');
    darkToggle.textContent = '🌙';
  }
});

