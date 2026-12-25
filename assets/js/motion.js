/* SheCodesAI motion layer: hero neural network, headline reveal, scroll effects,
   tilt cards, magnetic buttons and a back-to-top rocket.
   Runs only while html[data-motion="on"] and the device does not ask for reduced motion. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(pointer: fine)');
  function motionOn() { return root.dataset.motion !== 'off' && !reduced.matches; }

  /* ---------- Scroll progress bar + back-to-top ---------- */
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  var top = document.createElement('button');
  top.type = 'button';
  top.className = 'to-top';
  top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<svg viewBox="0 0 52 52" width="52" height="52" aria-hidden="true"><circle class="track" cx="26" cy="26" r="24"/><circle class="bar" cx="26" cy="26" r="24"/></svg><b aria-hidden="true">↑</b>';
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: motionOn() ? 'smooth' : 'auto' });
  });
  document.body.appendChild(top);

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.setProperty('--progress', p.toFixed(4));
      top.style.setProperty('--progress', p.toFixed(4));
      top.classList.toggle('is-shown', window.scrollY > 600);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Cursor spotlight ---------- */
  if (finePointer.matches) {
    var glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);
    window.addEventListener('pointermove', function (e) {
      if (!motionOn()) return;
      glow.style.setProperty('--gx', e.clientX + 'px');
      glow.style.setProperty('--gy', e.clientY + 'px');
      glow.classList.add('is-live');
    }, { passive: true });
    document.addEventListener('pointerleave', function () { glow.classList.remove('is-live'); });
  }

  /* ---------- Hero extras ---------- */
  var hero = document.querySelector('.editorial-hero');
  if (hero) {
    var aurora = document.createElement('div');
    aurora.className = 'hero-aurora';
    aurora.setAttribute('aria-hidden', 'true');
    aurora.innerHTML = '<i></i><i></i><i></i>';
    hero.prepend(aurora);

    // Split the headline into words that rise in one by one
    var title = document.getElementById('home-title');
    if (title) {
      var n = 0;
      (function split(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
          if (child.nodeType === 3) {
            var frag = document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              var s = document.createElement('span');
              s.className = 'split-word';
              s.style.setProperty('--w', n++);
              s.textContent = part;
              frag.appendChild(s);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1 && child.tagName !== 'BR') {
            split(child);
          }
        });
      })(title);
      var caret = document.createElement('span');
      caret.className = 'hero-caret';
      caret.setAttribute('aria-hidden', 'true');
      title.appendChild(caret);
    }

    // Floating code chips around the portrait
    var stage = hero.querySelector('.cartoon-portrait');
    if (stage) {
      var glyphs = document.createElement('div');
      glyphs.className = 'code-glyphs';
      glyphs.setAttribute('aria-hidden', 'true');
      ['</>', 'model.fit()', '{ AI }', 'print("hi")'].forEach(function (t) {
        var s = document.createElement('span');
        s.textContent = t;
        glyphs.appendChild(s);
      });
      stage.appendChild(glyphs);
    }

    // Neural-network constellation that reacts to the cursor
    var canvas = document.createElement('canvas');
    canvas.className = 'hero-net';
    canvas.setAttribute('aria-hidden', 'true');
    hero.prepend(canvas);
    var ctx = canvas.getContext('2d');
    var nodes = [], W = 0, H = 0, dpr = 1, mouse = { x: -9999, y: -9999 }, raf = 0, visible = true;

    function colour(name, fallback) {
      var v = getComputedStyle(root).getPropertyValue(name).trim();
      return v || fallback;
    }
    function resize() {
      var r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(24, Math.min(80, Math.round(W * H / 16000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
          r: 1.2 + Math.random() * 2, pulse: Math.random() * Math.PI * 2
        });
      }
    }
    function hexToRgb(h) {
      var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h);
      return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [88, 232, 204];
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      var a = hexToRgb(colour('--teal', '#58e8cc')), g = hexToRgb(colour('--gold', '#ffd166'));
      var link = 130, i, j, p, q, dx, dy, d;
      for (i = 0; i < nodes.length; i++) {
        p = nodes[i];
        if (motionOn()) {
          p.x += p.vx; p.y += p.vy;
          dx = p.x - mouse.x; dy = p.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140 && d > 0) { p.x += dx / d * .9; p.y += dy / d * .9; }
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
      }
      for (i = 0; i < nodes.length; i++) {
        p = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          q = nodes[j]; dx = p.x - q.x; dy = p.y - q.y; d = dx * dx + dy * dy;
          if (d < link * link) {
            var o = (1 - Math.sqrt(d) / link) * .35;
            ctx.strokeStyle = 'rgba(' + a[0] + ',' + a[1] + ',' + a[2] + ',' + o.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        // lines to the cursor, like neurons firing
        dx = p.x - mouse.x; dy = p.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 180) {
          ctx.strokeStyle = 'rgba(' + g[0] + ',' + g[1] + ',' + g[2] + ',' + ((1 - d / 180) * .55).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        var pr = p.r + (motionOn() ? Math.sin(t / 600 + p.pulse) * .6 : 0);
        ctx.fillStyle = 'rgba(' + a[0] + ',' + a[1] + ',' + a[2] + ',.9)';
        ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(.6, pr), 0, Math.PI * 2); ctx.fill();
      }
      if (motionOn() && visible) raf = requestAnimationFrame(draw);
      else raf = 0;
    }
    function start() { if (!raf) raf = requestAnimationFrame(draw); }

    resize();
    canvas.classList.add('is-ready');
    draw(0);
    start();
    window.addEventListener('resize', function () { resize(); if (!raf) draw(0); });
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      if (!raf) draw(0);
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
      }).observe(hero);
    }
    // restart when the visitor turns motion back on
    new MutationObserver(function () { if (motionOn()) start(); })
      .observe(root, { attributes: true, attributeFilter: ['data-motion'] });

    // Skills ticker right under the hero
    var skills = ['Python', 'Machine Learning', 'Deep Learning', 'NumPy', 'scikit-learn', 'n8n automation',
      'AI agents', 'RAG', 'Data Science', 'Conformal prediction', 'Teaching', 'Research'];
    var ticker = document.createElement('div');
    ticker.className = 'skill-ticker';
    ticker.setAttribute('aria-hidden', 'true');
    var ul = document.createElement('ul');
    skills.concat(skills).forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      ul.appendChild(li);
    });
    ticker.appendChild(ul);
    hero.insertAdjacentElement('afterend', ticker);
  }

  /* ---------- Staggered reveals on scroll ---------- */
  var revealSel = [
    'main .kicker', 'main h2', '.card', '.journey-card', '.post-row', '.vid', '.game-tile',
    '.work-explorer', '.lead-demo', '.speaking-feature', '.rm-teaser .wrap > *', '.pub', 'article.card'
  ].join(',');
  var targets = Array.prototype.slice.call(document.querySelectorAll(revealSel))
    .filter(function (el) { return !el.closest('.editorial-hero'); });
  if ('IntersectionObserver' in window && targets.length) {
    var groups = new Map();
    targets.forEach(function (el) {
      var parent = el.parentElement;
      var idx = groups.get(parent) || 0;
      el.style.setProperty('--i', Math.min(idx, 6));
      groups.set(parent, idx + 1);
      el.classList.add('reveal');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    targets.forEach(function (el) { io.observe(el); });
    // never leave content hidden if something goes wrong
    setTimeout(function () { targets.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add('is-in');
    }); }, 2500);
  }

  /* ---------- 3D tilt cards ---------- */
  if (finePointer.matches) {
    document.querySelectorAll('.card, .journey-card, .game-tile, .vid, .lead-demo').forEach(function (el) {
      el.classList.add('tilt');
      el.addEventListener('pointermove', function (e) {
        if (!motionOn()) return;
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = 'perspective(900px) rotateX(' + ((.5 - py) * 7).toFixed(2) + 'deg) rotateY(' +
          ((px - .5) * 9).toFixed(2) + 'deg) translateY(-4px)';
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        el.classList.add('is-tilting');
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
        el.classList.remove('is-tilting');
      });
    });

    /* ---------- Magnetic buttons ---------- */
    document.querySelectorAll('.btn').forEach(function (b) {
      b.classList.add('magnetic');
      b.addEventListener('pointermove', function (e) {
        if (!motionOn()) return;
        var r = b.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        b.style.transform = 'translate(' + (x * .25).toFixed(1) + 'px,' + (y * .35).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }
})();
