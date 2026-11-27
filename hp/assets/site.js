// 画面に入ったら1回だけ .in（浮き上がり・ワイプ・ポップ）。番号は .on で塗る。
(function () {
  var hd = document.querySelector('.hd');
  var btn = document.querySelector('.hd__btn');
  function onScroll() { if (hd) hd.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (btn && hd) {
    btn.addEventListener('click', function () {
      var open = hd.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'CLOSE' : 'MENU';
      document.documentElement.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && hd.classList.contains('is-open')) btn.click();
    });
  }

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.js-in').forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('.js-num').forEach(function (el) { el.classList.add('on'); });
    return;
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.js-in').forEach(function (el) { io.observe(el); });
  var io2 = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io2.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -20% 0px' });
  document.querySelectorAll('.js-num').forEach(function (el) { io2.observe(el); });
})();
