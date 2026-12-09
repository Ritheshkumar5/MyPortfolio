var myNumber = '919962050587'; // Replace with your real WhatsApp number (country code + number, no + or spaces)

(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Sticky nav blur + back to top ---------- */
  var nav = document.getElementById('nav');
  var backToTop = document.getElementById('backToTop');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('scrolled', y > 30);
    backToTop.classList.toggle('show', y > 600);

    var sections = document.querySelectorAll('main section[id]');
    var current = '';
    sections.forEach(function (s) {
      if (y >= s.offsetTop - 140) current = s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current && !a.classList.contains('nav-cta'));
    });

    if (!reduce) {
      document.querySelectorAll('[data-parallax]').forEach(function (el) {
        var speed = parseFloat(el.dataset.parallax);
        var rect = el.getBoundingClientRect();
        var offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
        el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Marquee: duplicate content for seamless loop ---------- */
  document.querySelectorAll('[data-marquee]').forEach(function (track) {
    track.innerHTML += track.innerHTML;
  });

  /* ---------- Scroll reveal (with stagger inside groups) ---------- */
  document.querySelectorAll('.skill-grid, .stats-grid, .info-grid').forEach(function (group) {
    group.querySelectorAll('.reveal, :scope > *').forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.setProperty('--rd', (i * 0.09) + 's');
    });
  });
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Animated counters ---------- */
  function runCounter(el) {
    var target = parseInt(el.dataset.count, 10);
    var suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = target + suffix; return; }
    var dur = 1800, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Cursor glow ---------- */
  var glow = document.getElementById('cursorGlow');
  if (fine && !reduce) {
    var gx = 0, gy = 0, cx = 0, cy = 0, glowOn = false;
    window.addEventListener('mousemove', function (e) {
      gx = e.clientX; gy = e.clientY;
      if (!glowOn) { glow.classList.add('on'); glowOn = true; cx = gx; cy = gy; }
    });
    document.addEventListener('mouseleave', function () { glow.classList.remove('on'); glowOn = false; });
    (function loop() {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      glow.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Magnetic buttons ---------- */
  if (fine && !reduce) {
    document.querySelectorAll('.magnetic, .btn').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * 0.28;
        var y = (e.clientY - (r.top + r.height / 2)) * 0.28;
        btn.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- Card tilt ---------- */
  if (fine && !reduce) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transition = 'transform .08s linear';
        card.style.transform = 'perspective(1000px) rotateY(' + (px * 6).toFixed(2) + 'deg) rotateX(' + (-py * 6).toFixed(2) + 'deg) translateZ(0)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transition = 'transform .6s cubic-bezier(.2,.7,.2,1)';
        card.style.transform = '';
      });
    });
  }

  /* ---------- Contact form -> WhatsApp ---------- */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  var fields = [
    { input: document.getElementById('name'), err: document.getElementById('nameError') },
    { input: document.getElementById('email'), err: document.getElementById('emailError') },
    { input: document.getElementById('subject'), err: document.getElementById('subjectError') },
    { input: document.getElementById('message'), err: document.getElementById('messageError') }
  ];
  function setError(f, msg) { f.input.classList.add('error'); f.err.textContent = msg; }
  function clearError(f) { f.input.classList.remove('error'); f.err.textContent = ''; }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    fields.forEach(function (f, i) {
      var v = f.input.value.trim();
      if (!v) { setError(f, 'This field is mandatory'); ok = false; }
      else if (i === 1 && !validEmail(v)) { setError(f, 'Please enter a valid email'); ok = false; }
      else clearError(f);
    });
    if (ok) {
      var text =
        'Hi Rithesh! you received a new message from portfolio:\n' +
        'Name: ' + fields[0].input.value.trim() + '\n' +
        'Email: ' + fields[1].input.value.trim() + '\n' +
        'Subject: ' + fields[2].input.value.trim() + '\n' +
        'Message: ' + fields[3].input.value.trim();
      var url = 'https://wa.me/' + myNumber + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
      status.textContent = 'Opening WhatsApp...';
      form.reset();
      setTimeout(function () { status.textContent = ''; }, 4000);
    } else {
      status.textContent = '';
    }
  });
  fields.forEach(function (f) {
    f.input.addEventListener('input', function () {
      if (f.input.value.trim()) clearError(f);
    });
  });

  /* ---------- Back to top ---------- */
  backToTop.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
})();