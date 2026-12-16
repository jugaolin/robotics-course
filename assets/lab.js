/* lab.js — 三个实验台共用的画布与控件工具 */
(function () {
  var Lab = {};

  // 建立高清画布：CSS 宽 100%，逻辑坐标用 CSS 像素
  Lab.stage = function (canvas, ratio) {
    ratio = ratio || 0.7;
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth || 480;
      h = Math.round(w * ratio);
      canvas.style.height = h + 'px';
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (Lab.onResize) Lab.onResize.forEach(function (f) { f(w, h); });
    }
    resize();
    window.addEventListener('resize', resize);
    return { ctx: ctx, get w() { return w; }, get h() { return h; }, resize: resize };
  };

  // 绑定 slider：更新 <b> 显示并回调
  Lab.range = function (id, fmt, onInput) {
    var el = document.getElementById(id);
    if (!el) return null;
    var out = document.querySelector('[data-out="' + id + '"]');
    function fire() {
      if (out) out.textContent = fmt ? fmt(+el.value) : el.value;
      if (onInput) onInput(+el.value);
    }
    el.addEventListener('input', fire);
    fire();
    return el;
  };

  // 取画布内坐标（支持触摸）
  Lab.pointer = function (canvas, onMove, onDown) {
    var dragging = false;
    function pos(e) {
      var r = canvas.getBoundingClientRect();
      var p = e.touches ? e.touches[0] : e;
      return { x: p.clientX - r.left, y: p.clientY - r.top };
    }
    function down(e) {
      dragging = true;
      if (canvas.setPointerCapture && e.pointerId !== undefined) {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (onDown) onDown(pos(e));
      if (onMove) onMove(pos(e));
      e.preventDefault();
    }
    function move(e) { if (dragging && onMove) { onMove(pos(e)); e.preventDefault(); } }
    function up() { dragging = false; }
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    return { reset: up };
  };

  // 主题色（跟随 CSS 变量）
  Lab.colors = function () {
    var s = getComputedStyle(document.documentElement);
    var g = function (n, f) { return (s.getPropertyValue(n) || f).trim() || f; };
    return {
      ink: g('--ink', '#22262D'), muted: g('--muted', '#5C6572'),
      hair: g('--hair', '#E4DCCC'), surface: g('--surface', '#FEFCF7'),
      paper: g('--paper', '#F5F1E8'), accent: g('--accent', '#CE5326'),
      accentSoft: g('--accent-soft', '#F4E1D5'), teal: g('--teal', '#1E6E7A'),
      tealSoft: g('--teal-soft', '#DBE9EA')
    };
  };

  Lab.D2R = Math.PI / 180;
  Lab.deg = function (r) { return (r / Math.PI) * 180; };
  window.Lab = Lab;
})();
