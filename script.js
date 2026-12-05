(() => {
  const body = document.body;
  const progress = document.getElementById('scrollProgress');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const themeToggle = document.getElementById('themeToggle');
  const printButton = document.getElementById('printButton');
  const detailModal = document.getElementById('detailModal');
  const modalClose = document.getElementById('modalClose');
  const commandPalette = document.getElementById('commandPalette');
  const commandButton = document.getElementById('commandButton');
  const commandClose = document.getElementById('commandClose');
  const catGuide = document.getElementById('catGuide');
  const roomObject = document.querySelector('.room-svg-object');
  const roomHoverStatus = document.getElementById('roomHoverStatus');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let catThread = null;
  let yarnBall = null;
  let scrollCat = null;

  const projectDetails = {
    web: {
      kicker: 'WEB DEVELOPMENT · 2019 – NOW',
      title: 'Websites people use every day',
      html: `<p>Since 2019 I have built websites as a backend developer, first with a software house and then as a freelancer. The work is mostly about turning what a client needs into clean data models, admin flows and pages that are easy to maintain.</p>
        <ul class="modal-list">
          <li><b>Keranjangbudaya</b> <time>2020</time><span>An e-commerce store for Indonesian cultural products, with category browsing, search and a layout that works on laptop, tablet and phone.</span></li>
          <li><b>CV Anugrah Sejati Prima</b> <time>2021</time><span>A marketing site for civil-engineering test equipment and repair services, with product search by category and status. Its Scrum-based development is described in a 2022 journal article.</span></li>
          <li><b>KataRakjat</b> <time>2021 – 2024</time><span>A news portal at katarakjat.com.</span></li>
          <li><b>Fakultas Pertanian UMI</b> <time>2022 – 2023</time><span>The profile website of the Faculty of Agriculture, Universitas Muslim Indonesia.</span></li>
        </ul>
        <p class="modal-stack"><b>Stack</b> PHP · Laravel · Livewire · JavaScript (React, Vue) · mobile with Java and Flutter</p>`
    },
    business: {
      kicker: 'DATA DASHBOARDS',
      title: 'Dashboards that explain the data',
      html: `<p>I build dashboards that make data readable for the people who have to act on it, from research evidence to business reporting.</p>
        <ul class="modal-list">
          <li><b>Laravel Cross-OS evidence atlas</b> <time>2026</time><span>An interactive companion to the cross-OS portability study: the distribution of outcomes on Linux, Windows and macOS, an evidence ladder, matched OS gaps, where unfinished runs stopped, and a searchable, exportable table of all 921 repositories. <a href="https://dwiharyani.github.io/laravel-cross-os-portability/" target="_blank" rel="noreferrer">Open the dashboard ↗</a></span></li>
          <li><b>Retail BI dashboard</b> <time>Streamlit</time><span>Upload a transactions CSV and get headline metrics, yearly and monthly sales trends, year and month filters, and a preview of the dataset.</span></li>
          <li><b>Big Box Big Data Challenge</b> <time>2020</time><span>1st place for a BigQuery dashboard visualisation at Indigo Creative Nation.</span></li>
        </ul>
        <p class="modal-stack"><b>Tools</b> Data visualisation · Python · Streamlit · Power BI · Tableau · Google BigQuery</p>`
    },
    data: {
      kicker: 'DATA ANALYSIS · DTETI UGM',
      title: 'Neural networks for coastal vulnerability',
      html: `<p>During my master’s in Information Technology at Universitas Gadjah Mada (2023–2025), as part of a research team at the Department of Electrical and Information Engineering (DTETI), I processed and visualised data and built models to classify coastal vulnerability in the Special Region of Yogyakarta from social and physical parameters.</p>
        <ul class="modal-list">
          <li><b>Model comparison</b><span>Neural-network configurations with different numbers of dense layers, evaluated against a classical machine-learning baseline.</span></li>
          <li><b>Mapping</b><span>Predicted vulnerability classes plotted along the coastline in a QGIS-based information system.</span></li>
          <li><b>Papers</b> <time>2024</time><span>Neural Network Based Performance Analysis of Coastal Vulnerability Classification Using Social-Physical Parameters in the Special Region of Yogyakarta (IEEE RI2C 2024), and A QGIS-based Information System for the Coastal Vulnerability Classification with ANN Method.</span></li>
        </ul>
        <p class="modal-stack"><b>Tools</b> Python · neural networks · QGIS</p>`
    }
  };

  const researchData = {
    ser: { label:'CURRENT FOCUS', file:'cross_dialect_ser.ipynb', short:'Cross-dialect emotion recognition', title:'Cross-Dialect Arabic Speech Emotion Recognition', text:'Investigating how emotion recognition systems behave when training and evaluation move across Arabic dialects, with emphasis on robust representations and transparent evaluation.', tags:['Speech','Arabic','XLS-R','Generalization'], chart:'dialects' },
    xai: { label:'EXPLAINABILITY', file:'reliable_explainability.ipynb', short:'Same emotion, different evidence', title:'Reliable Explainability Across Four Arabic Speech Emotion Corpora', text:'A null-controlled comparison of TreeSHAP on 88 eGeMAPS descriptors (CatBoost) and Integrated Gradients on XLS-R, across the SAUDI, YSED, ERDMA and KEDAS corpora. Mapped to four acoustic concepts, the two explanations agreed on 19.78% of 996 matched pairs, against a chance reference of 19.87%.', tags:['TreeSHAP','Integrated Gradients','XLS-R','Null control'], chart:'agreement', link:'https://dwiharyani.github.io/-ArabicSER-Reliable-Explainability-/', linkLabel:'Open the interactive research story ↗' },
    tts: { label:'SPEECH SYNTHESIS', file:'saudi_emotion_evidence.ipynb', short:'Same reference, different emotion', title:'Saudi Emotion Evidence: A Shared-Reference TTS Study', text:'A controlled comparison of Fish S2 Pro and ElevenLabs Eleven v4 in Saudi Arabic: 13 synthesis conditions on 165 evaluation IDs, measured against natural speech with 88 eGeMAPS features, a natural-trained SER classifier and TreeSHAP. A shared reference brought the two engines 21.07% closer acoustically, yet none of the 14 augmentation scenarios showed a confirmed gain: fidelity, emotion adherence and training utility do not necessarily move together.', tags:['Arabic TTS','Saudi Arabic','SER','TreeSHAP'], chart:'waves', note:'Classifier-based results; human listening ratings and speaker similarity are not yet collected.', link:'https://dwiharyani.github.io/saudi-tts/', linkLabel:'Open the study ↗' },
    laravel: { label:'SOFTWARE ENGINEERING', file:'laravel_cross_os.ipynb', short:'Test reachability by OS', title:'Cross-OS Portability of Laravel Repositories', text:'921 Laravel repositories pinned to frozen commits and re-executed on Linux, Windows and macOS (2,763 runs). Windows trailed Linux by 7.71 percentage points in reaching a test verdict, mostly before tests ran: 71 repositories reached a verdict on Linux but not Windows, and none the other way. With Dimah Mehdawi.', tags:['Reproducibility','Laravel','Cross-OS','Evidence'], chart:'reach', link:'https://dwiharyani.github.io/laravel-cross-os-portability/', linkLabel:'Open the evidence atlas ↗' }
  };

  // Illustrative mini charts for the monitor (shapes only, no results)
  const labCharts = {
    dialects: `<svg viewBox="0 0 220 92" aria-hidden="true"><g class="lc-axis"><path d="M18 78H212M18 8V78"/></g>
      <g class="lc-bars"><rect x="34" y="22" width="16" height="56" class="lc-a"/><rect x="52" y="40" width="16" height="38" class="lc-b"/>
      <rect x="96" y="30" width="16" height="48" class="lc-a"/><rect x="114" y="48" width="16" height="30" class="lc-b"/>
      <rect x="158" y="26" width="16" height="52" class="lc-a"/><rect x="176" y="44" width="16" height="34" class="lc-b"/></g>
      <g class="lc-text"><text x="51" y="89">Saudi</text><text x="113" y="89">Moroccan</text><text x="175" y="89">Yemeni</text></g>
      <g class="lc-legend"><rect x="150" y="4" width="7" height="7" class="lc-a"/><text x="160" y="11">in-dialect</text><rect x="150" y="13" width="7" height="7" class="lc-b"/><text x="160" y="20">cross</text></g></svg>`,
    agreement: `<svg viewBox="0 0 220 92" aria-hidden="true"><g class="lc-axis"><path d="M18 74H212M18 8V74"/></g>
      <g class="lc-bars"><rect x="52" y="27" width="38" height="47" class="lc-a"/><rect x="132" y="27" width="38" height="47" class="lc-b"/></g>
      <g class="lc-text"><text x="71" y="22">19.78%</text><text x="151" y="22">19.87%</text><text x="71" y="86">observed</text><text x="151" y="86">chance</text></g>
      <g class="lc-legend"><text x="26" y="10">concept agreement · 996 pairs</text></g></svg>`,
    waves: `<svg viewBox="0 0 220 92" aria-hidden="true"><g class="lc-axis"><path d="M10 46H212"/></g>
      <path class="lc-line lc-line--a" d="M10 46c8-18 12 18 20 0s12-26 20 0 12 22 20 0 12-14 20 0 12 30 20 0 12-18 20 0 12 24 20 0 12-12 20 0 12 16 20 0"/>
      <path class="lc-line lc-line--b" d="M10 46c8-14 12 12 20 0s12-20 20 0 12 18 20 0 12-10 20 0 12 22 20 0 12-12 20 0 12 18 20 0 12-9 20 0 12 12 20 0"/>
      <g class="lc-legend"><rect x="12" y="78" width="7" height="7" class="lc-a"/><text x="22" y="85">natural</text><rect x="70" y="78" width="7" height="7" class="lc-b"/><text x="80" y="85">synthetic</text><text x="150" y="85">4 emotions</text></g></svg>`,
    reach: `<svg viewBox="0 0 220 92" aria-hidden="true"><g class="lc-axis"><path d="M18 74H212M18 8V74"/></g>
      <g class="lc-bars"><rect x="40" y="27" width="30" height="47" class="lc-a"/><rect x="104" y="36" width="30" height="38" class="lc-b"/><rect x="168" y="28" width="30" height="46" class="lc-c"/></g>
      <g class="lc-text"><text x="55" y="22">40.17%</text><text x="119" y="31">32.46%</text><text x="183" y="23">39.63%</text><text x="55" y="86">Linux</text><text x="119" y="86">Windows</text><text x="183" y="86">macOS</text></g>
      <g class="lc-legend"><text x="26" y="10">runs reaching a test verdict</text></g></svg>`
  };

  const journeyData = {
    roots: { meta:'2005 – 2017 · Pasangkayu, West Sulawesi', file:'roots.md', title:'School years in Pasangkayu.', text:'Elementary school at SD 006 Balabonda, then junior and senior high school at 01 Pasangkayu in West Sulawesi.', tags:['West Sulawesi','School years'] },
    undergrad: { meta:'2017 – 2022 · UIN Alauddin Makassar', file:'information-systems.md', title:'A degree in Information Systems.', text:'Bachelor’s study in Information Systems at Alauddin State Islamic University of Makassar. From 2018 to 2019 I was also a lab assistant, teaching data structures and structured programming.', tags:['Information Systems','Lab assistant'] },
    web: { meta:'2019 – now · Software house and freelance', file:'web-developer.md', title:'Building websites for real clients.', text:'Backend development with PHP, Laravel and Livewire, plus React and Vue: online stores, company sites, news and campus profiles. In 2020 a BigQuery dashboard won 1st place in the Big Box Big Data Challenge.', tags:['Laravel','Livewire','React · Vue'] },
    data: { meta:'2023 – 2025 · Universitas Gadjah Mada', file:'masters-ugm.md', title:'Master’s in Information Technology, cum laude.', text:'A master’s degree in Information Technology at Universitas Gadjah Mada, graduating cum laude, with research on classifying coastal vulnerability in Yogyakarta using neural networks. Before that, Head of Laboratory at STKIP Tomakaka Tiwikrama from 2022.', tags:['UGM','Cum laude','Neural networks'] },
    phd: { meta:'Now · KFUPM, Saudi Arabia', file:'phd-kfupm.md', title:'Doctoral research in Computer Science.', text:'At King Fahd University of Petroleum and Minerals I study speech emotion recognition, explainable AI and Arabic speech, asking whether models and their explanations hold up across dialects and corpora.', tags:['Speech','Explainable AI','Arabic'] }
  };

  const updateScroll = () => {
    if (!progress) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.width = `${Math.min(1, Math.max(0, window.scrollY / max)) * 100}%`;
  };
  window.addEventListener('scroll', updateScroll, { passive:true });
  updateScroll();

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold:.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  if ('IntersectionObserver' in window && !reducedMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.counter) || 0;
        const start = performance.now();
        const duration = 850;
        const step = now => {
          const t = Math.min(1,(now-start)/duration);
          const eased = 1 - Math.pow(1-t,3);
          el.textContent = Math.round(target*eased) + (el.dataset.suffix ?? (target >= 5 ? '+' : ''));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    }, { threshold:.6 });
    document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));
  } else {
    document.querySelectorAll('[data-counter]').forEach(el => {
      const target = Number(el.dataset.counter)||0;
      el.textContent = target + (el.dataset.suffix ?? (target >= 5 ? '+' : ''));
    });
  }

  menuToggle?.addEventListener('click', () => {
    const open = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mainNav?.addEventListener('click', e => {
    if (e.target.matches('a')) {
      mainNav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded','false');
    }
  });

  themeToggle?.addEventListener('click', () => {
    const evening = body.classList.toggle('evening');
    themeToggle.textContent = evening ? '☀' : '☾';
  });
  printButton?.addEventListener('click', () => window.print());

  const updateCatThread = () => {
    const hero = document.getElementById('hero');
    const max = Math.max(420, Math.min((hero?.offsetHeight || window.innerHeight) * .72, window.innerHeight * 1.1));
    const rawProgress = Math.min(1, Math.max(0, window.scrollY / max));
    const threadProgress = reducedMotion ? 1 : .22 + (rawProgress * .78);
    if (catThread) catThread.style.strokeDashoffset = String(1 - threadProgress);
    if (yarnBall) yarnBall.style.transform = `rotate(${threadProgress * 320}deg)`;
    if (scrollCat && !reducedMotion) {
      const play = Math.sin(rawProgress * Math.PI * 4);
      scrollCat.style.transform = `rotate(${play * 14}deg)`;
    }
  };

  const wireRoomNavigation = () => {
    const svgDocument = roomObject?.contentDocument;
    updateCatThread();
    if (!svgDocument) return;
    catThread = svgDocument.getElementById('catThread');
    yarnBall = svgDocument.getElementById('yarnBall');
    scrollCat = svgDocument.getElementById('catCharacter');
    updateCatThread();
    const defaultRoomText = '';
    svgDocument.querySelectorAll('.scene-link[href*="#"]').forEach(link => {
      if (link.dataset.parentWired === 'true') return;
      link.dataset.parentWired = 'true';
      const label = link.dataset.label || (link.getAttribute('aria-label') || 'Explore').replace(/^Go to\s+/i,'').replace(/\b\w/g, m => m.toUpperCase());

      link.addEventListener('click', event => {
        event.preventDefault();
        const href = link.getAttribute('href') || '';
        const fragment = href.split('#')[1];
        const hash = fragment ? `#${fragment}` : '';
        const target = hash ? document.querySelector(hash) : null;
        if (!target) return;
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        try { history.replaceState(null, '', hash); } catch (_) { /* navigation still works */ }
      });
    });
  };
  roomObject?.addEventListener('load', wireRoomNavigation);
  if (roomObject?.contentDocument?.documentElement) wireRoomNavigation();
  window.addEventListener('scroll', updateCatThread, { passive:true });
  window.addEventListener('resize', updateCatThread);

  const activateObject = (item) => {
    const target = document.querySelector(item.dataset.deskTarget);
    const motion = item.dataset.motion;
    item.classList.remove('is-activated');
    void item.getBoundingClientRect();
    item.classList.add('is-activated');

    if (motion === 'batikroll' && catGuide && !reducedMotion) {
      catGuide.classList.remove('is-curious','is-pouncing');
      void catGuide.getBoundingClientRect();
      catGuide.classList.add('is-curious');
      window.setTimeout(() => {
        catGuide.classList.remove('is-curious');
        catGuide.classList.add('is-pouncing');
      }, 210);
      window.setTimeout(() => catGuide.classList.remove('is-pouncing'), 1050);
    } else if (catGuide && !reducedMotion) {
      catGuide.classList.remove('is-curious');
      void catGuide.getBoundingClientRect();
      catGuide.classList.add('is-curious');
      window.setTimeout(() => catGuide.classList.remove('is-curious'), 650);
    }

    window.setTimeout(() => item.classList.remove('is-activated'), 1000);
    if (target) window.setTimeout(() => target.scrollIntoView({behavior: reducedMotion ? 'auto':'smooth', block:'start'}), 380);
  };

  document.querySelectorAll('[data-desk-target]').forEach(item => {
    item.addEventListener('click', () => activateObject(item));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateObject(item);
      }
    });
  });

  document.querySelectorAll('.project-detail').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = projectDetails[btn.dataset.project];
      if (!data || !detailModal) return;
      document.getElementById('detailKicker').textContent = data.kicker;
      document.getElementById('detailTitle').textContent = data.title;
      document.getElementById('detailText').innerHTML = data.html;
      detailModal.showModal();
    });
  });
  modalClose?.addEventListener('click', () => detailModal.close());
  detailModal?.addEventListener('click', e => { if (e.target === detailModal) detailModal.close(); });

  const journeyStory = document.getElementById('journeyStory');
  const journeyFile = document.getElementById('journeyFile');
  const journeyStatus = document.getElementById('journeyStatus');
  const journeyProgress = document.getElementById('journeyProgress');
  const journeyMilestones = [...document.querySelectorAll('.journey-milestone')];
  const journeySidebar = [...document.querySelectorAll('.os-sidebar button')];
  const journeyKeys = journeyMilestones.map(btn => btn.dataset.journey);
  const activateJourney = (key, { focus = false } = {}) => {
    const data = journeyData[key];
    if (!data || !journeyStory) return;
    journeyMilestones.forEach(item => {
      const active = item.dataset.journey === key;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      if (active && focus) item.focus();
    });
    journeySidebar.forEach(item => item.classList.toggle('is-active', item.dataset.journey === key));
    const index = journeyKeys.indexOf(key);
    if (journeyFile) journeyFile.textContent = `journey / ${data.file}`;
    if (journeyStatus) journeyStatus.textContent = `${index + 1} of ${journeyKeys.length}`;
    if (journeyProgress) journeyProgress.style.width = `${((index + 1) / journeyKeys.length) * 100}%`;
    journeyStory.innerHTML = `<p class="os-crumb">${data.meta}</p><h3>${data.title}</h3><p class="os-text">${data.text}<span class="os-caret" aria-hidden="true"></span></p><div class="os-tags">${data.tags.map(t => `<span>${t}</span>`).join('')}</div>`;
    journeyStory.classList.remove('is-switching');
    void journeyStory.offsetWidth;
    journeyStory.classList.add('is-switching');
  };
  journeyMilestones.forEach((btn, index) => {
    btn.addEventListener('click', () => activateJourney(btn.dataset.journey));
    btn.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const previous = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
      const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? journeyMilestones.length - 1 : (index + (previous ? -1 : 1) + journeyMilestones.length) % journeyMilestones.length;
      activateJourney(journeyKeys[nextIndex], { focus:true });
    });
  });
  journeySidebar.forEach(btn => btn.addEventListener('click', () => activateJourney(btn.dataset.journey)));

  const journeyClock = document.getElementById('journeyClock');
  const tickClock = () => {
    if (!journeyClock) return;
    const now = new Date();
    journeyClock.textContent = now.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });
  };
  tickClock();
  window.setInterval(tickClock, 30000);

  const researchDetail = document.getElementById('researchDetail');
  const labBody = document.getElementById('labBody');
  const labFile = document.getElementById('labFile');
  const researchItems = [...document.querySelectorAll('.research-item')];
  const researchNotes = [...document.querySelectorAll('.research-note')];
  const researchKeys = researchNotes.map(n => n.dataset.research);
  const activateResearch = (key, { focus = false } = {}) => {
    const data = researchData[key];
    if (!data) return;
    researchItems.forEach(x => {
      const active = x.dataset.research === key;
      x.classList.toggle('is-active', active);
      x.setAttribute('aria-selected', String(active));
    });
    researchNotes.forEach(x => {
      const active = x.dataset.research === key;
      x.classList.toggle('is-active', active);
      x.setAttribute('aria-selected', String(active));
      x.tabIndex = active ? 0 : -1;
      if (active && focus) x.focus();
    });
    if (researchDetail) researchDetail.innerHTML = `<p class="detail-label">${data.label}</p><h3>${data.title}</h3><p>${data.text}</p><div class="detail-tags">${data.tags.map(t => `<span>${t}</span>`).join('')}</div>${data.note ? `<p class="detail-note">${data.note}</p>` : ''}${data.link ? `<a class="detail-link" href="${data.link}" target="_blank" rel="noreferrer">${data.linkLabel}</a>` : ''}`;
    if (labFile) labFile.textContent = data.file;
    if (labBody) {
      labBody.innerHTML = `<p class="lab-label">${data.label}</p><h4>${data.short}</h4><div class="lab-chart">${labCharts[data.chart]}</div><div class="lab-tags">${data.tags.slice(0, 3).map(t => `<span>${t}</span>`).join('')}</div>`;
      labBody.classList.remove('is-switching');
      void labBody.offsetWidth;
      labBody.classList.add('is-switching');
    }
  };
  researchItems.forEach(btn => btn.addEventListener('click', () => activateResearch(btn.dataset.research)));
  researchNotes.forEach((btn, index) => {
    btn.addEventListener('click', () => activateResearch(btn.dataset.research));
    btn.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const previous = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
      const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? researchNotes.length - 1 : (index + (previous ? -1 : 1) + researchNotes.length) % researchNotes.length;
      activateResearch(researchKeys[nextIndex], { focus:true });
    });
  });
  activateResearch('ser');

  const researchSvg = document.getElementById('researchSvg');
  const stageButtons = [...document.querySelectorAll('.growth-key button')];
  stageButtons.forEach(btn => btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    stageButtons.forEach(b => b.setAttribute('aria-pressed', String(on && b === btn)));
    if (researchSvg) {
      if (on) researchSvg.dataset.stage = btn.dataset.stage;
      else delete researchSvg.dataset.stage;
    }
  }));

  document.querySelectorAll('[data-slides]').forEach(box => {
    const slides = [...box.querySelectorAll('img')];
    const dots = [...box.querySelectorAll('.slide-dots i')];
    if (slides.length < 2 || reducedMotion) return;
    let index = 0;
    let paused = false;
    box.closest('.work-card')?.addEventListener('mouseenter', () => { paused = true; });
    box.closest('.work-card')?.addEventListener('mouseleave', () => { paused = false; });
    const show = i => {
      index = (i + slides.length) % slides.length;
      slides.forEach((img, k) => img.classList.toggle('is-active', k === index));
      dots.forEach((dot, k) => dot.classList.toggle('is-active', k === index));
    };
    window.setInterval(() => { if (!paused && !document.hidden) show(index + 1); }, 4200);
    box.addEventListener('click', () => show(index + 1));
  });

  if (reducedMotion) {
    document.querySelectorAll('.scene-svg').forEach(svg => { try { svg.pauseAnimations(); } catch (_) { /* no SMIL */ } });
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(x => x.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.publication-item').forEach(item => item.classList.toggle('is-hidden', !(filter === 'all' || item.dataset.category === filter)));
    });
  });

  const openCommand = () => commandPalette?.showModal();
  const closeCommand = () => commandPalette?.close();
  commandButton?.addEventListener('click', openCommand);
  commandClose?.addEventListener('click', closeCommand);
  commandPalette?.addEventListener('click', e => { if (e.target === commandPalette) closeCommand(); });
  document.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.jump);
      closeCommand();
      target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block:'start' });
    });
  });
  document.addEventListener('keydown', e => {
    const tag = document.activeElement?.tagName;
    const editable = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;
    if (!editable && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (commandPalette?.open) closeCommand(); else openCommand();
    }
  });
})();
