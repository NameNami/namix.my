(function () {
  'use strict';

  var EMAIL = 'najminusi@gmail.com';
  var RESUME_URL = 'resources/MUHAMMAD%20NAJMI%20BIN%20MOHD%20SANUSI.pdf';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Live Kuala Lumpur Clock */
  var klClockEl = document.getElementById('kl-clock');
  function updateClock() {
    if (!klClockEl) return;
    try {
      klClockEl.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kuala_Lumpur',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
    } catch (e) {
      klClockEl.textContent = '';
    }
  }
  updateClock();
  if (klClockEl) window.setInterval(updateClock, 15000);

  /* 2. Authentic Typewriter */
  var phrases = [
    'Full-stack software & embedded hardware',
    'System Developer at MSRSB',
    'Co-Founder & Tech Lead at OddLabs PLT',
    '4-layer PCBs, ESP32 NimBLE & Cloudflare edge'
  ];
  var typewriterEl = document.querySelector('.typewriter');
  var phraseIdx = 0;
  var charIdx = 0;
  var isDeleting = false;

  function tickTypewriter() {
    if (!typewriterEl) return;
    if (reducedMotion) {
      typewriterEl.textContent = phrases[0];
      return;
    }

    var current = phrases[phraseIdx];
    if (isDeleting) {
      charIdx -= 1;
    } else {
      charIdx += 1;
    }
    typewriterEl.textContent = current.substring(0, charIdx);

    var speed = isDeleting ? 34 : 62 + Math.random() * 26;
    if (!isDeleting && charIdx === current.length) {
      speed = 2100;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      speed = 380;
    }
    window.setTimeout(tickTypewriter, speed);
  }

  if (typewriterEl) {
    window.setTimeout(tickTypewriter, 500);
  }

  /* 3. Hero Dock -> Floating Morphing Navbar + Sliding Pill + Scroll Progress */
  var floatingNav = document.getElementById('floating-nav');
  var heroDock = document.getElementById('hero-dock');
  var navLinksWrap = document.getElementById('fnav-links');
  var navIndicator = document.getElementById('fnav-indicator');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.fnav-link[data-nav]'));
  var scrollProgressEl = document.getElementById('scroll-progress');
  var activeNavEl = navLinks[0] || null;

  function moveIndicator(targetEl) {
    if (!navIndicator || !navLinksWrap || !targetEl || targetEl.offsetParent === null) {
      if (navIndicator) navIndicator.style.opacity = '0';
      return;
    }
    navIndicator.style.opacity = '1';
    navIndicator.style.width = targetEl.offsetWidth + 'px';
    navIndicator.style.transform = 'translate3d(' + targetEl.offsetLeft + 'px, 0, 0)';
  }

  navLinks.forEach(function (link) {
    link.addEventListener('mouseenter', function () {
      moveIndicator(link);
    });
    link.addEventListener('focus', function () {
      moveIndicator(link);
    });
  });

  if (navLinksWrap) {
    navLinksWrap.addEventListener('mouseleave', function () {
      moveIndicator(activeNavEl);
    });
  }

  function updateFloatingNav() {
    if (!floatingNav || !heroDock) return;
    var scrolledPast = heroDock.getBoundingClientRect().bottom < 20;
    floatingNav.classList.toggle('is-visible', scrolledPast);
    heroDock.classList.toggle('is-docked', scrolledPast);
    if (scrolledPast && activeNavEl) {
      moveIndicator(activeNavEl);
    }
  }

  function updateScrollProgress() {
    if (!scrollProgressEl) return;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
    scrollProgressEl.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
  }

  /* Active section tracking */
  var trackedSections = ['skills', 'projects', 'experience', 'about-me']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if (navLinks.length && trackedSections.length && 'IntersectionObserver' in window) {
    var secObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (link) {
          var match = link.getAttribute('data-nav') === id;
          link.classList.toggle('is-active', match);
          if (match) activeNavEl = link;
        });
        moveIndicator(activeNavEl);
      });
    }, { rootMargin: '-32% 0px -56% 0px', threshold: 0 });

    trackedSections.forEach(function (sec) {
      secObserver.observe(sec);
    });
  }

  /* 4. Preserved Binary Divider Scroll Decode (rAF throttled) */
  var binaryDivider = document.getElementById('binary-divider');
  var binaryTrack = document.getElementById('binary-track');
  var binaryData = null;

  if (binaryDivider && binaryTrack) {
    var baseBinary = '01101110 01100001 01101010 01101101 01101001 ';
    var baseTarget = 'najmi ';
    var fullLength = 420;
    var fullBinary = baseBinary.repeat(Math.ceil(fullLength / baseBinary.length)).substring(0, fullLength);
    var fullTarget = baseTarget.repeat(Math.ceil(fullLength / baseTarget.length)).substring(0, fullLength);
    var thresholds = [];
    var center = fullLength / 2;
    for (var i = 0; i < fullLength; i++) {
      var dist = Math.abs(i - center) / center;
      var noise = Math.sin(i * 43.21) * 0.1;
      thresholds.push(Math.max(0, Math.min(1, dist + noise)));
    }
    binaryTrack.textContent = fullBinary;
    binaryData = { fullLength: fullLength, fullBinary: fullBinary, fullTarget: fullTarget, thresholds: thresholds };
  }

  function updateBinaryDivider() {
    if (!binaryData) return;
    var rect = binaryDivider.getBoundingClientRect();
    var wh = window.innerHeight;
    var progress = (wh - rect.top) / (wh * 0.55);
    progress = Math.max(0, Math.min(1, progress));

    if (progress === 0) {
      binaryTrack.textContent = binaryData.fullBinary;
      return;
    }
    if (progress === 1) {
      binaryTrack.textContent = binaryData.fullTarget;
      return;
    }

    var symbols = '!@#$%^&*<>/?+-=';
    var letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    var out = '';
    for (var i = 0; i < binaryData.fullLength; i++) {
      if (progress > binaryData.thresholds[i]) {
        out += binaryData.fullTarget[i];
      } else {
        var diff = binaryData.thresholds[i] - progress;
        if (binaryData.fullTarget[i] === ' ') {
          out += binaryData.fullBinary[i];
        } else if (diff < 0.05) {
          out += letters[Math.floor(Math.random() * letters.length)];
        } else if (diff < 0.10) {
          out += symbols[Math.floor(Math.random() * symbols.length)];
        } else if (diff < 0.15) {
          out += Math.floor(Math.random() * 10);
        } else if (diff < 0.20) {
          out += Math.random() > 0.7 ? '1' : '0';
        } else {
          out += binaryData.fullBinary[i];
        }
      }
    }
    binaryTrack.textContent = out;
  }

  /* 5. Timeline Scroll-Filled Spine */
  var timelineEl = document.getElementById('timeline');
  var timelineFillEl = document.getElementById('timeline-fill');

  function updateTimelineSpine() {
    if (!timelineEl || !timelineFillEl) return;
    var rect = timelineEl.getBoundingClientRect();
    var triggerY = window.innerHeight * 0.72;
    var progress = (triggerY - rect.top) / Math.max(rect.height, 1);
    progress = Math.max(0, Math.min(1, progress));
    timelineFillEl.style.transform = 'scaleY(' + progress.toFixed(4) + ')';
  }

  /* Unified rAF Scroll Loop */
  var scrollTicking = false;
  function onScrollFrame() {
    scrollTicking = false;
    updateFloatingNav();
    updateScrollProgress();
    updateBinaryDivider();
    updateTimelineSpine();
  }

  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  window.addEventListener('resize', function () {
    updateFloatingNav();
    updateScrollProgress();
    updateTimelineSpine();
  }, { passive: true });
  onScrollFrame();

  /* 6. Magnetic Dock Buttons + Cursor Spotlight Cards */
  if (!reducedMotion && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var rect = btn.getBoundingClientRect();
        var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });

    document.querySelectorAll('.spotlight-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    });
  }

  /* 7. Sticky Split-Screen Projects Sync + Filter Tabs */
  var projectListItems = Array.prototype.slice.call(document.querySelectorAll('.project-list-item'));
  var projectDetails = Array.prototype.slice.call(document.querySelectorAll('.project-detail'));
  var filterTabs = document.querySelectorAll('.filter-tab[data-filter]');

  function activateProjectItem(listItem) {
    if (!listItem || listItem.hidden) return;
    projectListItems.forEach(function (item) { item.classList.remove('active'); });
    projectDetails.forEach(function (det) { det.classList.remove('active'); });
    listItem.classList.add('active');
    var targetId = listItem.getAttribute('data-target');
    var detail = document.getElementById(targetId);
    if (detail) detail.classList.add('active');
  }

  if (projectListItems.length && 'IntersectionObserver' in window) {
    var projectObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !entry.target.hidden) {
          activateProjectItem(entry.target);
        }
      });
    }, { rootMargin: '-44% 0px -44% 0px', threshold: 0 });

    projectListItems.forEach(function (item) {
      projectObserver.observe(item);
      item.addEventListener('click', function () {
        activateProjectItem(item);
        if (window.innerWidth > 860) {
          item.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateProjectItem(item);
        }
      });
    });
  }

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-filter');
      filterTabs.forEach(function (btn) {
        var on = btn === tab;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      var firstVisible = null;
      var activeStillVisible = false;

      projectListItems.forEach(function (item) {
        var cats = (item.getAttribute('data-category') || '').split(/\s+/);
        var match = filter === 'all' || cats.indexOf(filter) !== -1;
        item.hidden = !match;
        if (match && !firstVisible) firstVisible = item;
        if (match && item.classList.contains('active')) activeStillVisible = true;
      });

      if (!activeStillVisible && firstVisible) {
        activateProjectItem(firstVisible);
      }
    });
  });

  /* 8. Case Study Data & Modals */
  var PROJECTS = {
    'msr-attendance': {
      meta: 'Hardware & Full-Stack · MSRSB · 2026',
      title: 'MSRSB App-Less Smart Attendance',
      summary: 'An indoor presence platform eliminating the need for a dedicated mobile app by pairing dual-mode ESP32 scanners with iOS Identity Resolving Key (IRK) matching and custom nRF52832 smart nametag PCBs.',
      points: [
        'Programmed ESP32 dual-mode BLE + Classic Bluetooth scanner firmware (feature/gatt-irk-extraction) to resolve randomized iOS 16+ MAC addresses via GATT IRK pairing.',
        'Engineered a Dockerized Python MQTT ingestion worker using QoS 2 delivery into MySQL so presence logs survive transient Wi-Fi drops without duplicate entries.',
        'Designed custom KiCad smart nametag PCBs (SmartNameTag) around the Nordic nRF52832 SoC alongside a React + Three.js PCB preview studio.'
      ],
      stack: ['ESP-IDF', 'NimBLE', 'nRF52832 / KiCad', 'Python MQTT QoS 2', 'Docker', 'Laravel / MySQL']
    },
    'beats': {
      meta: 'Full-Stack & IoT · Final Year Project · 2026',
      title: 'BEATS — BLE Smart Attendance Ecosystem',
      summary: 'Led a three-student team at UniKL MIIT to ship a multi-platform attendance ecosystem with rotating classroom ESP32 beacons, Android check-ins, dynamic QR fallback, and gamified analytics.',
      points: [
        'Wrote ESP32 C++ firmware (ESP-IDF / NimBLE) rotating encrypted iBeacon UUIDs every 5 minutes and transmitting hardware heartbeats to prevent proxy check-ins.',
        'Implemented RSSI signal gating on the Android client plus a dynamic QR fallback for physical and online sessions.',
        'Built the VILT portal (Laravel 13, Vue.js 3, Inertia.js, Tailwind CSS, MySQL) with Laravel Sanctum tokens, Pest tests, and automated GitHub Actions deployment to a Linux VPS.'
      ],
      stack: ['Laravel 13', 'Vue.js 3', 'Inertia.js', 'ESP32 / NimBLE', 'Android', 'GitHub Actions'],
      links: [{ label: 'Live domain (beats.namix.my)', url: 'https://beats.namix.my' }]
    },
    'oddlabs': {
      meta: 'Startup Studio · Co-Founder & Tech Lead · 2026',
      title: 'OddLabs PLT — MatOS & OddBooth',
      summary: 'Software and hardware engineering studio co-founded with Muiz in Kuala Lumpur, delivering bespoke digital platforms and automated event hardware.',
      points: [
        'MatOS: Taekwondo tournament operations and live scoring system informed by years of national-level refereeing experience.',
        'OddBooth: Automated photobooth kiosk engineered with ESP32-S3 microcontrollers, NEMA17 stepper motors, TMC2209 silent drivers, and studio lighting control.',
        'Delivered client web applications including Apostrophe Production (apstp.com) on Next.js, TypeScript, and Tailwind CSS.'
      ],
      stack: ['Next.js', 'TypeScript', 'ESP32-S3', 'NEMA17 / TMC2209', 'Cloudflare Pages'],
      links: [{ label: 'Visit oddlabs.my', url: 'https://oddlabs.my' }]
    },
    'trackyou': {
      meta: 'Embedded R&D · MSRSB · 2026',
      title: 'TrackYou 4G/GNSS Tracker & Embedded Audio',
      summary: 'Hardware and firmware R&D at Media Smart Resources spanning miniature cellular GPS tracking and multi-channel embedded Linux audio capture.',
      points: [
        'Built custom QuecPython firmware for the Quectel EC800N-CN LTE/GNSS module backed by a 14-suite PC Hardware Simulator Studio for deterministic regression runs.',
        'Iterated 4-layer PCB layouts in EasyEDA and KiCad from V1 down to the 35 × 35 mm V4-MINI revision.',
        'Configured Embedded Linux (RK3308B / RK3506B / Luckfox Lyra) device tree overlays (.dts) and ALSA pipelines for a 5-channel PDM and bone-conduction voice & vibration recorder.'
      ],
      stack: ['QuecPython', 'EC800N-CN', 'KiCad / EasyEDA 4-Layer', 'Embedded Linux', 'ALSA / DTS']
    },
    'edge-ai': {
      meta: 'AI, Edge Workers & Automation · 2025–2026',
      title: 'Edge AI, MCP Servers & Commerce Tooling',
      summary: 'Automation systems connecting serverless LLM classification, Malaysian procurement intelligence, and API-driven fulfillment.',
      points: [
        'llm-email-routing-cloudflare: Cloudflare Email Worker classifying inbound inquiries and drafting responses via Gemini Flash and Resend (send.oddlabs.my).',
        'mcp-myprocurement: Python MCP server indexing Malaysian ePerolehan / MyProcurement tenders and ICT Kod Bidang categories.',
        'Engineered Shopee OpenAPI + Discord SDK automated digital fulfillment, plus Vanguard — an Android telematics collector paired with an LSTM rider-behavior model.'
      ],
      stack: ['Cloudflare Workers', 'Gemini API', 'Python MCP', 'Shopee OpenAPI', 'PyTorch / LSTM', 'Android']
    },
    'desktop-ui': {
      meta: 'Desktop, UI/UX & Bots · 2024–2026',
      title: 'Live Currency Converter, Figma Systems & Bots',
      summary: 'Early and foundational software builds spanning desktop Java applications, automotive UI/UX systems, and Python automation.',
      points: [
        'Java Swing Live Currency Converter: Fetches real-time REST exchange rates across 33 global currencies using HashMap lookups, bulk rate tables, and validated calculator inputs.',
        'Rev Auto Part UI/UX: Interactive Figma prototype mapping vehicle-filtered ("Search by Car") discovery through multi-step checkout and order history.',
        'Automation utilities including a Telegram SAPS Result Bot and Selenium + OCR workflow scripts.'
      ],
      stack: ['Java Swing', 'REST API', 'Figma', 'Python', 'Telegram Bot', 'Selenium'],
      links: [{ label: 'GitHub (@NameNami)', url: 'https://github.com/NameNami' }]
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
    tagsWrap.className = 'skill-tags';
    data.stack.forEach(function (t) {
      var span = document.createElement('span');
      span.className = 'skill-tag';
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
        a.className = 'dock-btn dock-btn-outline dock-btn-xs';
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

  /* 9. Copy Email + Checkmark Swap + Toast */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  var copyButtons = document.querySelectorAll('[data-copy-email]');

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2200);
  }

  function flashCopyButtons() {
    copyButtons.forEach(function (btn) {
      btn.classList.add('is-copied');
    });
    window.setTimeout(function () {
      copyButtons.forEach(function (btn) {
        btn.classList.remove('is-copied');
      });
    }, 1800);
  }

  function copyEmail() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(function () {
        flashCopyButtons();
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
      flashCopyButtons();
      showToast('Copied ' + EMAIL);
    } catch (e) {
      showToast(EMAIL);
    }
    document.body.removeChild(ta);
  }

  copyButtons.forEach(function (btn) {
    btn.addEventListener('click', copyEmail);
  });

  /* 10. Keyboard Shortcuts */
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
    } else if (key === 'r') {
      window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
    }
  });

  /* 11. Staggered Scroll Reveals */
  var revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length && !reducedMotion && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      var batch = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var delay = Math.min(batch, 5) * 45;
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

  /* 12. Expand Preview Toggle for kaksaba.html */
  var expandBtn = document.getElementById('toggle-preview-height');
  var previewFrame = document.getElementById('kaksaba-preview-frame');
  if (expandBtn && previewFrame) {
    expandBtn.addEventListener('click', function () {
      var expanded = previewFrame.classList.toggle('is-expanded');
      expandBtn.textContent = expanded ? 'Collapse preview' : 'Expand full page';
      expandBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }
})();
