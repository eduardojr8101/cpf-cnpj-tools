
const themeToggle = document.querySelector('.theme-toggle');

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-theme');

    const isLight = document.documentElement.classList.contains('light-theme');

    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});
