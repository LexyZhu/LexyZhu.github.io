(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  var savedTheme = localStorage.getItem('lexy-theme');
  var preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (!toggle) return;
    var isDark = theme === 'dark';
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.innerHTML = '<i class="fas fa-' + (isDark ? 'sun' : 'moon') + '" aria-hidden="true"></i>';
  }

  setTheme(savedTheme || preferredTheme);

  if (toggle) {
    toggle.addEventListener('click', function () {
      var nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem('lexy-theme', nextTheme);
      setTheme(nextTheme);
    });
  }
}());
