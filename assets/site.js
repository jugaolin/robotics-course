/* site.js — 学习进度(localStorage)，无后端 */
(function () {
  var KEY = 'robotics-course-progress';
  var TOTAL = 10;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
  }
  function save(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }

  var state = load();
  function doneCount() {
    var n = 0;
    for (var i = 1; i <= TOTAL; i++) if (state['l' + i]) n++;
    return n;
  }
  function render() {
    var n = doneCount();
    var pct = Math.round((n / TOTAL) * 100);
    document.querySelectorAll('[data-prog-bar]').forEach(function (el) {
      el.style.width = pct + '%';
    });
    document.querySelectorAll('[data-prog-text]').forEach(function (el) {
      el.textContent = n + ' / ' + TOTAL;
    });
    document.querySelectorAll('[data-prog-card]').forEach(function (el) {
      var k = 'l' + el.getAttribute('data-prog-card');
      el.classList.toggle('is-done', !!state[k]);
    });
    document.querySelectorAll('[data-done-btn]').forEach(function (b) {
      var k = 'l' + b.getAttribute('data-done-btn');
      b.setAttribute('aria-pressed', state[k] ? 'true' : 'false');
      b.textContent = state[k] ? '已读完(再点取消)' : '标记为读完';
    });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-done-btn]');
    if (!b) return;
    var k = 'l' + b.getAttribute('data-done-btn');
    state[k] = !state[k];
    save(state);
    render();
  });
  document.addEventListener('DOMContentLoaded', render);
  if (document.readyState !== 'loading') render();
})();
