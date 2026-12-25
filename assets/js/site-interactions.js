(() => {
  // Play a Short on the page; YouTube loads only after a click.
  for (const card of document.querySelectorAll('[data-short]')) {
    card.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(card.dataset.short) + '?autoplay=1&playsinline=1&rel=0';
      frame.title = card.querySelector('.short-title').textContent;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      const box = document.createElement('div');
      box.className = card.className;
      card.querySelector('.short-frame').replaceChildren(frame);
      box.append(...card.childNodes);
      card.replaceWith(box);
    });
  }

  const root = document.documentElement;
  const display = document.querySelector('.site-display');
  const theme = document.querySelector('#theme-toggle');
  const motion = document.querySelector('#motion-toggle');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function saved(key, fallback) {
    try { return localStorage.getItem(key) ?? fallback; }
    catch { return fallback; }
  }

  function save(key, value) {
    try { localStorage.setItem(key, value); }
    catch { /* The current page still works when storage is unavailable. */ }
  }

  function applyTheme(value) {
    root.dataset.theme = value;
    theme.setAttribute('aria-pressed', String(value === 'light'));
  }

  const pageIcons = { '/roadmap/': 'roadmap', '/blog/': 'trends', '/hire/': 'hire', '/speaking/': 'talks', '/newsletter/': 'newsletter' };
  const sectionHeadings = [...document.querySelectorAll('main .band h2, main .page-title, footer .tag')];
  const pageHeading = document.querySelector('main h1');
  if (pageHeading && pageIcons[location.pathname] && !sectionHeadings.includes(pageHeading)) {
    sectionHeadings.unshift(pageHeading);
  }
  for (const heading of sectionHeadings) {
    const section = heading.closest('section, footer');
    const key = section?.id || (heading === pageHeading ? pageIcons[location.pathname] : undefined);
    const icon = key && document.querySelector('[data-section-icon="' + key + '"] .tab-icon');
    if (!icon) continue;
    const badge = document.createElement('span');
    badge.className = 'section-icon';
    badge.setAttribute('aria-hidden', 'true');
    badge.append(icon.cloneNode(true));
    heading.prepend(badge);
    heading.classList.add('section-icon-heading');
  }

  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('has-entered');
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.12 })
    : null;
  const animated = [...sectionHeadings, ...document.querySelectorAll('.editorial-intro, #projects .card, #talks .stage-grid, .game-tile, .journey-card')];

  function applyMotion(value) {
    const enabled = value === 'on' && !prefersReduced.matches;
    root.dataset.motion = enabled ? 'on' : 'off';
    motion.setAttribute('aria-pressed', String(enabled));
    motion.disabled = prefersReduced.matches;
    motion.textContent = prefersReduced.matches ? 'Reduced motion' : 'Motion';
    if (!observer) return;
    for (const element of animated) {
      if (enabled && !element.classList.contains('has-entered')) observer.observe(element);
      else observer.unobserve(element);
    }
  }

  applyTheme(saved('shecodes-theme', 'dark'));
  applyMotion(saved('shecodes-motion', 'on'));
  display.hidden = false;
  theme.addEventListener('click', () => {
    const value = root.dataset.theme === 'light' ? 'dark' : 'light';
    save('shecodes-theme', value);
    applyTheme(value);
  });
  motion.addEventListener('click', () => {
    const value = root.dataset.motion === 'on' ? 'off' : 'on';
    save('shecodes-motion', value);
    applyMotion(value);
  });
  prefersReduced.addEventListener('change', () => applyMotion(saved('shecodes-motion', 'on')));

  const introAudio = document.querySelector('#portrait-introduction');
  if (introAudio) {
    const controls = introAudio.closest('.portrait-audio');
    const button = controls.querySelector('button');
    const status = controls.querySelector('[role="status"]');
    controls.hidden = false;
    const update = () => {
      button.textContent = introAudio.paused ? 'Play introduction' : 'Pause introduction';
    };
    for (const event of ['play', 'pause', 'ended']) introAudio.addEventListener(event, update);
    update();
    const character = controls.closest('figure').querySelector('.cartoon-character');
    let hasStarted = false;
    introAudio.addEventListener('playing', () => {
      if (!character || hasStarted) return;
      hasStarted = true;
      character.classList.add('cartoon-reset');
      requestAnimationFrame(() => requestAnimationFrame(() => character.classList.remove('cartoon-reset')));
    });
    introAudio.addEventListener('ended', () => { hasStarted = false; });
    button.addEventListener('click', async () => {
      status.textContent = '';
      if (!introAudio.paused) {
        introAudio.pause();
        return;
      }
      try { await introAudio.play(); }
      catch { status.textContent = 'The introduction could not play. Please try again.'; }
    });
  }

  const leadDemo = document.querySelector('#lead-demo');
  if (leadDemo) {
    const run = leadDemo.querySelector('#lead-run');
    const stages = [...leadDemo.querySelectorAll('.lead-stages li')];
    const status = leadDemo.querySelector('#lead-status');
    const result = leadDemo.querySelector('#lead-result');
    run.hidden = false;
    status.hidden = false;
    run.addEventListener('click', async () => {
      run.setAttribute('aria-disabled', 'true');
      run.disabled = true;
      result.hidden = true;
      stages.forEach(stage => stage.removeAttribute('data-state'));
      status.textContent = 'Processing the sample enquiry.';
      for (const stage of stages) {
        stage.dataset.state = 'running';
        if (root.dataset.motion === 'on') await new Promise(resolve => setTimeout(resolve, 490));
        stage.dataset.state = 'done';
      }
      result.hidden = false;
      status.textContent = 'Sample complete. The draft reply is ready.';
      run.textContent = 'Run again';
      run.disabled = false;
      run.removeAttribute('aria-disabled');
    });
  }

  const tablist = document.querySelector('.work-tabs');
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('button')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  tablist.setAttribute('role', 'tablist');
  tablist.hidden = false;

  function select(index, moveFocus = false) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (moveFocus) tabs[index].focus();
  }

  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const targets = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      select(targets[event.key], true);
    });
  });
  select(0);
})();
