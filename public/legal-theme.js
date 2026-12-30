(function () {
  var STORAGE_KEY = 'sthiti-theme';

  function getStoredTheme() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      if (value === 'light' || value === 'dark') {
        return value;
      }
    } catch (e) {
      // Ignore storage access errors in private browsing modes.
    }
    return 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    var schemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (schemeMeta) {
      schemeMeta.setAttribute(
        'content',
        theme === 'light' ? 'light dark' : 'dark light',
      );
    }
    var themeColorMetas = document.querySelectorAll('meta[name="theme-color"]');
    var bgHex = theme === 'light' ? '#F7F7F5' : '#070709';
    for (var i = 0; i < themeColorMetas.length; i += 1) {
      themeColorMetas[i].setAttribute('content', bgHex);
    }

    var button = document.getElementById('legal-theme-toggle');
    if (button) {
      var nextLabel = theme === 'dark' ? 'Paper' : 'Obsidian';
      button.textContent = nextLabel;
      button.setAttribute('aria-label', 'Switch to ' + nextLabel + ' theme');
      button.hidden = false;
    }
  }

  applyTheme(getStoredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getStoredTheme());
    var button = document.getElementById('legal-theme-toggle');
    if (!button) return;

    button.addEventListener('click', function () {
      var current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        // Ignore storage write errors.
      }
    });
  });

  window.addEventListener('storage', function (event) {
    if (
      event.key === STORAGE_KEY &&
      (event.newValue === 'light' || event.newValue === 'dark')
    ) {
      applyTheme(event.newValue);
    }
  });
})();
