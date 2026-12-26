/* 沛县苏艺广告有限公司 · 站点脚本 */
(function () {
  'use strict';

  /* ---------- 移动端导航 ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var navList = document.querySelector('.nav-list');
  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      var open = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navList.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (!link) return;
      var li = link.parentNode;
      var drop = li.querySelector ? li.querySelector('.nav-drop') : null;
      if (!drop) return;
      if (window.innerWidth > 760) return;
      if (!drop.classList.contains('open')) {
        e.preventDefault();
        drop.classList.add('open');
      }
    });
  }

  /* ---------- 首页英雄区幻灯 ---------- */
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = [].slice.call(hero.querySelectorAll('.hero-slide'));
    var dots = [].slice.call(hero.querySelectorAll('.hero-idx button'));
    var bar = hero.querySelector('.hero-bar i');
    var countNow = hero.querySelector('.hero-count b');
    var countAll = hero.querySelector('.hero-count span');
    var cur = 0, timer = null, DUR = 6800;

    if (countAll) countAll.textContent = ' / 0' + slides.length;

    function render(i) {
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      dots.forEach(function (d, k) {
        d.classList.toggle('on', k === i);
        d.setAttribute('aria-current', k === i ? 'true' : 'false');
      });
      if (countNow) countNow.textContent = '0' + (i + 1);
      if (bar) {
        bar.classList.remove('run');
        void bar.offsetWidth;
        bar.classList.add('run');
      }
    }

    function go(i) {
      cur = (i + slides.length) % slides.length;
      render(cur);
    }

    function play() {
      stop();
      timer = setInterval(function () { go(cur + 1); }, DUR);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { go(k); play(); });
    });
    var prev = hero.querySelector('.hero-prev');
    var next = hero.querySelector('.hero-next');
    if (prev) prev.addEventListener('click', function () { go(cur - 1); play(); });
    if (next) next.addEventListener('click', function () { go(cur + 1); play(); });

    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { play(); }
    });

    // 键盘左右键切换
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(cur - 1); play(); }
      if (e.key === 'ArrowRight') { go(cur + 1); play(); }
    });

    requestAnimationFrame(function () { render(0); play(); });
  }

  /* ---------- 数字滚动 ---------- */
  var nums = [].slice.call(document.querySelectorAll('[data-num]'));
  if (nums.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var target = parseInt(el.getAttribute('data-num'), 10) || 0;
        var start = null, dur = 1400;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- 返回顶部 ---------- */
  var top = document.querySelector('.to-top');
  if (top) {
    var onScroll = function () {
      top.classList.toggle('on', window.pageYOffset > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 留言表单（静态站：转交邮件客户端） ---------- */
  var form = document.querySelector('.js-leave-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="title"]') || {}).value || '';
      var tel = (form.querySelector('[name="mycall"]') || {}).value || '';
      var mail = (form.querySelector('[name="email"]') || {}).value || '';
      var msg = (form.querySelector('[name="saytext"]') || {}).value || '';
      var box = form.querySelector('.form-msg');
      if (!name.trim() || !tel.trim() || !msg.trim()) {
        if (box) { box.textContent = '请填写称呼、电话号码和留言内容。'; box.classList.add('on'); }
        return;
      }
      var body = '称呼：' + name + '\n电话：' + tel + '\n邮箱：' + mail + '\n留言：' + msg;
      var href = 'mailto:xuzhousuyi@163.com?subject=' + encodeURIComponent('官网留言：' + name) +
        '&body=' + encodeURIComponent(body);
      window.location.href = href;
      if (box) {
        box.innerHTML = '已为你打开邮件客户端；若未自动打开，请直接致电 <a href="tel:051689683355">0516-89683355</a>，或把内容发送到 xuzhousuyi@163.com。';
        box.classList.add('on');
      }
    });
  }
})();
