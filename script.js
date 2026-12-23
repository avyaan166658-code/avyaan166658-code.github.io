// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    themeToggle.textContent = '🌙 Dark Mode';
  }
});

// Font Size Controls
const bookText = document.getElementById('book-text');
const increaseBtn = document.getElementById('font-increase');
const decreaseBtn = document.getElementById('font-decrease');
let currentSize = 18;

increaseBtn.addEventListener('click', () => {
  if (currentSize < 28) {
    currentSize += 2;
    bookText.style.fontSize = currentSize + 'px';
  }
});

decreaseBtn.addEventListener('click', () => {
  if (currentSize > 14) {
    currentSize -= 2;
    bookText.style.fontSize = currentSize + 'px';
  }
});
