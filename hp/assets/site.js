// スマホのメニューの開け閉め（2026-11-30 neon案。動きの演出はなし）
(function () {
  var hd = document.querySelector('.hd');
  var btn = document.querySelector('.hd__menu-btn');
  var menu = document.getElementById('sp-menu');
  if (!hd || !btn || !menu) return;

  function setOpen(open) {
    hd.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? '閉じる' : 'メニュー';
  }

  btn.addEventListener('click', function () {
    setOpen(!hd.classList.contains('is-open'));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && hd.classList.contains('is-open')) setOpen(false);
  });
})();
