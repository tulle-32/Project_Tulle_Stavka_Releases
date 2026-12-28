/* Тема сайта «Ставка»: ставит сохранённую тему до отрисовки страницы и строит переключатель (три кружка) в каждом элементе .themes.
   Выбор запоминается в localStorage этого сайта и общий для страницы «Скачать» и справки; если хранилище недоступно — просто работает тёмная.
   Новая тема: блок в theme.css + строка в THEMES. */
(function () {
  var THEMES = [['dark', 'Тёмная'], ['light', 'Светлая'], ['pink', 'Розовая']];
  var KEY = 'stavka-theme';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* хранилище закрыто — остаёмся на тёмной */ }
  var current = THEMES.some(function (t) { return t[0] === saved; }) ? saved : 'dark';
  // Цвет строки состояния браузера и схема форм следуют теме (иначе в светлой теме остаётся тёмная полоса).
  var BARS = { dark: ['#06080d', 'dark'], light: ['#f6f8fc', 'light'], pink: ['#fff4f8', 'light'] };
  function apply() {
    document.documentElement.setAttribute('data-theme', current);
    var tc = document.querySelector('meta[name="theme-color"]'), cs = document.querySelector('meta[name="color-scheme"]');
    if (tc) { tc.setAttribute('content', BARS[current][0]); }
    if (cs) { cs.setAttribute('content', BARS[current][1]); }
  }
  document.documentElement.setAttribute('data-theme', current);

  function next() {
    return THEMES[(THEMES.findIndex(function (t) { return t[0] === current; }) + 1) % THEMES.length];
  }
  function choose(theme) {
    current = theme;
    apply();
    try { localStorage.setItem(KEY, current); } catch (e) { /* только на этой странице */ }
    mark();
  }
  function mark() {
    document.querySelectorAll('.themes .cycle').forEach(function (b) {
      b.className = 'cycle sw-' + next()[0];
      b.title = 'Сменить тему · ' + next()[1];
      b.setAttribute('aria-label', b.title);
    });
    document.querySelectorAll('.themes .sw').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme-set') === current ? 'true' : 'false');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.themes').forEach(function (box) {
      var cycle = document.createElement('button');
      cycle.type = 'button';
      cycle.className = 'cycle';
      cycle.addEventListener('click', function () { choose(next()[0]); });
      box.appendChild(cycle);
      THEMES.forEach(function (t) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'sw sw-' + t[0];
        b.setAttribute('data-theme-set', t[0]);
        b.title = t[1] + ' тема';
        b.setAttribute('aria-label', t[1] + ' тема');
        b.addEventListener('click', function () {
          choose(t[0]);
        });
        box.appendChild(b);
      });
    });
    apply();
    mark();
  });
})();
