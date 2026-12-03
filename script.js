(function () {
  'use strict';

  var EMAIL = 'najminusi@gmail.com';
  var RESUME_URL = 'resources/MUHAMMAD%20NAJMI%20BIN%20MOHD%20SANUSI.pdf';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Theme Controller */
  var themeButtons = document.querySelectorAll('[data-theme-toggle]');

  function syncThemeState() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  function toggleTheme() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      try { localStorage.setItem('namix-theme', 'light'); } catch (e) {}
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      try { localStorage.setItem('namix-theme', 'dark'); } catch (e) {}
    }
    syncThemeState();
  }

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', toggleTheme);
  });
  syncThemeState();

  /* 2. Live Kuala Lumpur Clock */
  var klClockEl = document.getElementById('kl-clock');
  function updateClock() {
    if (!klClockEl) return;
    try {
      var fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kuala_Lumpur',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      klClockEl.textContent = fmt.format(new Date());
    } catch (e) {
      klClockEl.textContent = '';
    }
  }
  updateClock();
  if (klClockEl) {
    window.setInterval(updateClock, 15000);
  }

  /* 3. Hero Dock -> Floating Navbar Morph */
  var floatingNav = document.getElementById('floating-nav');
  var heroDock = document.getElementById('hero-dock');

  function updateFloatingNav() {
    if (!floatingNav || !heroDock) return;
    var scrolledPast = heroDock.getBoundingClientRect().bottom < 16;
    floatingNav.classList.toggle('is-visible', scrolledPast);
    heroDock.classList.toggle('is-docked', scrolledPast);
  }

  if (floatingNav && heroDock) {
    updateFloatingNav();
    window.addEventListener('scroll', updateFloatingNav, { passive: true });
    window.addEventListener('resize', updateFloatingNav, { passive: true });
  }

  /* Active section indicator inside floating nav */
  var navLinks = document.querySelectorAll('.fnav-link[data-nav]');
  var trackedSections = ['work', 'experience', 'stack', 'about']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if (navLinks.length && trackedSections.length && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    trackedSections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }

  /* 4. Hero Workbench Specimen Tabs & Calm BLE Readout */
  var specTabs = document.querySelectorAll('.specimen-tab[data-spec]');
  var specViews = {
    ble: document.getElementById('spec-ble'),
    pcb: document.getElementById('spec-pcb'),
    edge: document.getElementById('spec-edge')
  };

  function activateSpec(key) {
    specTabs.forEach(function (tab) {
      var active = tab.getAttribute('data-spec') === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Object.keys(specViews).forEach(function (name) {
      var panel = specViews[name];
      if (!panel) return;
      var active = name === key;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  }

  specTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateSpec(tab.getAttribute('data-spec'));
    });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var list = Array.prototype.slice.call(specTabs);
      var idx = list.indexOf(tab);
      var next = e.key === 'ArrowRight'
        ? list[(idx + 1) % list.length]
        : list[(idx - 1 + list.length) % list.length];
      next.focus();
      activateSpec(next.getAttribute('data-spec'));
    });
  });

  var bleRssiEl = document.getElementById('ble-rssi');
  var bleUuidEl = document.getElementById('ble-uuid');
  var specimenPanel = document.querySelector('.specimen-panel');
  var bleFrames = [
    { rssi: '-58 dBm', uuid: '0x4A9F · 5m' },
    { rssi: '-61 dBm', uuid: '0x4A9F · 5m' },
    { rssi: '-63 dBm', uuid: '0x8C21 · 5m' },
    { rssi: '-59 dBm', uuid: '0x8C21 · 5m' }
  ];
  var bleTick = 0;
  var specimenVisible = true;

  if (specimenPanel && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      specimenVisible = entries[0].isIntersecting;
    }).observe(specimenPanel);
  }

  if (bleRssiEl && bleUuidEl && !reducedMotion) {
    window.setInterval(function () {
      if (!specimenVisible || (specViews.ble && specViews.ble.hidden)) return;
      bleTick = (bleTick + 1) % bleFrames.length;
      bleRssiEl.textContent = bleFrames[bleTick].rssi;
      bleUuidEl.textContent = bleFrames[bleTick].uuid;
    }, 2400);
  }

  /* 5. Project Category Filtering */
  var filterTabs = document.querySelectorAll('.filter-tab[data-filter]');
  var workItems = document.querySelectorAll('.work-item[data-category]');

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-filter');
      filterTabs.forEach(function (btn) {
        var active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      workItems.forEach(function (item) {
        var cats = (item.getAttribute('data-category') || '').split(/\s+/);
        var match = filter === 'all' || cats.indexOf(filter) !== -1;
        item.hidden = !match;
        if (match) item.classList.add('is-visible');
      });
    });
  });

  /* 6. Case Study Data & Accessible Modals */
  var PROJECTS = {
    'msr-attendance': {
      meta: 'Hardware & Full-Stack · MSRSB · 2026',
      title: 'MSRSB App-Less Smart Attendance',
      summary: 'An indoor presence system that removes the need for a dedicated mobile app by pairing ESP32 dual-mode scanners with iOS Identity Resolving Key (IRK) matching and custom nRF52832 smart nametag beacons.',
      points: [
        'Implemented ESP32 dual-mode BLE + Classic Bluetooth scanner firmware (feature/gatt-irk-extraction) to resolve randomized iOS 16+ MAC addresses via GATT IRK pairing.',
        'Built a Dockerized Python MQTT ingestion worker using QoS 2 delivery into MySQL so presence events survive transient Wi-Fi drops without duplicate check-ins.',
        'Designed custom KiCad smart nametag PCBs (SmartNameTag) around the Nordic nRF52832 SoC alongside a React + Three.js PCB preview studio.'
      ],
      stack: ['ESP-IDF', 'NimBLE', 'nRF52832 / KiCad', 'Python MQTT QoS 2', 'Docker', 'Laravel / MySQL']
    },
    'beats': {
      meta: 'Full-Stack & IoT · Final Year Project · 2026',
      title: 'BEATS — BLE Smart Attendance Ecosystem',
      summary: 'Led a three-student engineering team at UniKL MIIT to build an attendance ecosystem combining rotating classroom ESP32 beacons, an Android check-in client, dynamic QR fallback, and gamified student analytics.',
      points: [
        'Programmed ESP32 C++ firmware (ESP-IDF / NimBLE) broadcasting iBeacon payloads with UUIDs rotating every 5 minutes and encrypted hardware heartbeats to block proxy check-ins.',
        'Applied RSSI signal filtering on the Android client and implemented a dynamic QR fallback for physical and online classes.',
        'Built the VILT web portal (Laravel 13, Vue.js 3, Inertia.js, Tailwind CSS, MySQL) with Laravel Sanctum tokens, Pest test suites, and automated GitHub Actions deployment to a Linux VPS.'
      ],
      stack: ['Laravel 13', 'Vue.js 3', 'Inertia.js', 'ESP32 / NimBLE', 'Android', 'GitHub Actions'],
      links: [
        { label: 'Live domain (beats.namix.my)', url: 'https://beats.namix.my' }
      ]
    },
    'oddlabs': {
      meta: 'Startup Studio · Co-Founder & Tech Lead · 2026',
      title: 'OddLabs PLT — MatOS & OddBooth',
      summary: 'Product and engineering studio co-founded with Muiz in Kuala Lumpur, building software platforms and custom electromechanical hardware.',
      points: [
        'MatOS: Taekwondo tournament management and live scoring platform grounded in years of real tournament officiating experience.',
        'OddBooth: Automated smart photobooth kiosk engineered around ESP32-S3 microcontrollers, NEMA17 stepper motors, TMC2209 silent drivers, and studio lighting control.',
        'Delivered bespoke client web builds including Apostrophe Production (apstp.com) on Next.js, TypeScript, and Tailwind CSS.'
      ],
      stack: ['Next.js', 'TypeScript', 'ESP32-S3', 'NEMA17 / TMC2209', 'Cloudflare Pages'],
      links: [
        { label: 'Visit oddlabs.my', url: 'https://oddlabs.my' }
      ]
    },
    'trackyou': {
      meta: 'Embedded R&D · MSRSB · 2026',
      title: 'TrackYou 4G/GNSS Tracker & Embedded Audio',
      summary: 'Hardware and firmware R&D at Media Smart Resources spanning miniature cellular GPS tracking and multi-channel embedded Linux audio capture.',
      points: [
        'Wrote custom QuecPython firmware for the Quectel EC800N-CN LTE/GNSS module alongside a 14-suite PC Hardware Simulator Studio for rapid regression testing.',
        'Iterated 4-layer PCB layouts in EasyEDA and KiCad from V1 down to the compact 35 × 35 mm V4-MINI footprint.',
        'Configured Embedded Linux (RK3308B / RK3506B / Luckfox Lyra) device tree overlays and ALSA pipelines for a 5-channel PDM + bone-conduction VPU voice and vibration recorder.'
      ],
      stack: ['QuecPython', 'EC800N-CN', 'KiCad / EasyEDA 4-Layer', 'Embedded Linux', 'ALSA / DTS']
    },
    'edge-ai': {
      meta: 'AI, Edge Workers & Automation · 2025–2026',
      title: 'Edge AI, MCP Servers & Commerce Tooling',
      summary: 'Practical automation systems connecting LLM classification, Malaysian procurement intelligence, and API-driven fulfillment.',
      points: [
        'llm-email-routing-cloudflare: Serverless Cloudflare Email Worker routing and drafting replies with Gemini Flash and Resend (send.oddlabs.my).',
        'mcp-myprocurement: Python MCP server indexing Malaysian ePerolehan and MyProcurement tender opportunities and ICT Kod Bidang metadata.',
        'Built Shopee OpenAPI + Discord SDK instant fulfillment automation, plus Vanguard — an Android telematics collector paired with an LSTM rider-behavior model.'
      ],
      stack: ['Cloudflare Workers', 'Gemini API', 'Python MCP', 'Shopee OpenAPI', 'PyTorch / LSTM', 'Android']
    }
  };

  var projectModal = document.getElementById('project-modal');
  var contactModal = document.getElementById('contact-modal');
  var modalMeta = document.getElementById('modal-meta');
  var modalTitle = document.getElementById('modal-title');
  var modalBody = document.getElementById('modal-body');
  var activeModal = null;
  var lastFocused = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocused = document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.focus();
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.hidden = true;
    document.body.style.overflow = '';
    activeModal = null;
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function openProjectModal(id) {
    var data = PROJECTS[id];
    if (!data || !projectModal) return;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;

    modalBody.innerHTML = '';

    var overview = document.createElement('div');
    overview.className = 'modal-section';
    var oh = document.createElement('h4');
    oh.textContent = 'Overview';
    var op = document.createElement('p');
    op.textContent = data.summary;
    overview.appendChild(oh);
    overview.appendChild(op);
    modalBody.appendChild(overview);

    var eng = document.createElement('div');
    eng.className = 'modal-section';
    var eh = document.createElement('h4');
    eh.textContent = 'Engineering notes';
    var ul = document.createElement('ul');
    data.points.forEach(function (pt) {
      var li = document.createElement('li');
      li.textContent = pt;
      ul.appendChild(li);
    });
    eng.appendChild(eh);
    eng.appendChild(ul);
    modalBody.appendChild(eng);

    var stackSec = document.createElement('div');
    stackSec.className = 'modal-section';
    var sh = document.createElement('h4');
    sh.textContent = 'Stack';
    var tagsWrap = document.createElement('div');
    tagsWrap.className = 'work-tags';
    data.stack.forEach(function (t) {
      var span = document.createElement('span');
      span.textContent = t;
      tagsWrap.appendChild(span);
    });
    stackSec.appendChild(sh);
    stackSec.appendChild(tagsWrap);
    modalBody.appendChild(stackSec);

    if (data.links && data.links.length) {
      var linksWrap = document.createElement('div');
      linksWrap.className = 'modal-links';
      data.links.forEach(function (lnk) {
        var a = document.createElement('a');
        a.href = lnk.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'btn-tactile btn-outline btn-xs';
        a.textContent = lnk.label;
        linksWrap.appendChild(a);
      });
      modalBody.appendChild(linksWrap);
    }

    openModal(projectModal);
  }

  document.querySelectorAll('[data-project]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openProjectModal(btn.getAttribute('data-project'));
    });
  });

  document.querySelectorAll('[data-open-contact]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(contactModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  [projectModal, contactModal].forEach(function (backdrop) {
    if (!backdrop) return;
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
  });

  /* 7. Copy Email + Toast */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2200);
  }

  function copyEmail() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(function () {
        showToast('Copied ' + EMAIL);
      }, fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function fallbackCopy() {
    var ta = document.createElement('textarea');
    ta.value = EMAIL;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Copied ' + EMAIL);
    } catch (e) {
      showToast(EMAIL);
    }
    document.body.removeChild(ta);
  }

  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', copyEmail);
  });

  /* 8. Keyboard Shortcuts */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && activeModal) {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (activeModal) return;

    var key = e.key.toLowerCase();
    if (key === 'c') {
      copyEmail();
    } else if (key === 't') {
      toggleTheme();
    } else if (key === 'r') {
      window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
    }
  });

  /* 9. Subtle Entrance Reveal */
  var revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length && !reducedMotion && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      var batch = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var delay = Math.min(batch, 4) * 40;
        batch += 1;
        entry.target.style.transitionDelay = delay + 'ms';
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* 10. Optional Expand Toggle for kaksaba.html preview */
  var expandPreviewBtn = document.getElementById('toggle-preview-height');
  var previewFrame = document.getElementById('kaksaba-preview-frame');
  if (expandPreviewBtn && previewFrame) {
    expandPreviewBtn.addEventListener('click', function () {
      var expanded = previewFrame.classList.toggle('is-expanded');
      expandPreviewBtn.textContent = expanded ? 'Collapse preview' : 'Expand full page';
      expandPreviewBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }
})();
