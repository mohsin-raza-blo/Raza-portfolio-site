
(function () {
  'use strict';

  /* =========================================
     1. CONFIGURATION
  ========================================= */

  const root = document.documentElement;
  const PROJECTS = window.PROJECTS;

  const EMAIL = 'mrazaai.consultant@gmail.com';
  const WHATSAPP = '923251216180';


  /* =========================================
     2. DOM ELEMENTS
     All existing DOM elements in one place
  ========================================= */

  // Theme
  const themeBtn = document.querySelector('#theme');

  // Navbar
  const links = document.querySelector('#links');
  const burger = document.querySelector('#burger');

  // Mega menu
  const megaLi = document.querySelector('#megaLi');
  const megaBtn = document.querySelector('#megaBtn');

  // Case study
  const caseStudy = document.querySelector('#cs');

  // Projects
  const filterCategory = document.querySelector('#fCat');
  const filterProject = document.querySelector('#fProj');
  const projectGrid = document.querySelector('#pgrid');
  const resetBtn = document.querySelector('#reset');

  // Scroll
  const arrow = document.querySelector('#arrow');

  // Hire Me form
  const hireForm = document.querySelector('#hireForm');
  const hireNeed = document.querySelector('#hNeed');
  const hireBusiness = document.querySelector('#hBiz');
  const hireTime = document.querySelector('#hTime');
  const hireBudget = document.querySelector('#hBud');
  const hireDelivery = document.querySelector('#deliv');
  const hireWhatsApp = document.querySelector('#hWa');

  // Contact form
  const contactForm = document.querySelector('#contactForm');
  const contactName = document.querySelector('#cN');
  const contactEmail = document.querySelector('#cE');
  const contactMessage = document.querySelector('#cM');


  /* =========================================
     3. HELPER FUNCTIONS
  ========================================= */

  function $(selector, container = document) {
    return container.querySelector(selector);
  }

  function $$(selector, container = document) {
    return Array.from(container.querySelectorAll(selector));
  }

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;');
  }

  function showToast(message) {
    const toast = $('#toast');

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  function openEmail(subject, body) {
    const mailtoURL =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoURL;
  }


  /* =========================================
     4. THEME SWITCHER
  ========================================= */

  function initializeTheme() {

    // Get saved theme
    try {
      root.setAttribute(
        'data-theme',
        localStorage.getItem('theme') || 'dark'
      );
    } catch (error) {
      root.setAttribute('data-theme', 'dark');
    }

    // Update accessibility label
    function updateThemeLabel() {
      const currentTheme = root.getAttribute('data-theme');

      themeBtn.setAttribute(
        'aria-label',
        currentTheme === 'dark'
          ? 'Switch to light theme'
          : 'Switch to dark theme'
      );
    }

    updateThemeLabel();

    // Toggle theme
    themeBtn.onclick = function () {

      const currentTheme = root.getAttribute('data-theme');

      const newTheme =
        currentTheme === 'dark' ? 'light' : 'dark';

      root.setAttribute('data-theme', newTheme);

      updateThemeLabel();

      try {
        localStorage.setItem('theme', newTheme);
      } catch (error) { }
    };
  }


  /* =========================================
     5. NAVBAR & HAMBURGER
  ========================================= */

  function initializeNavbar() {

    burger.onclick = function () {
      links.classList.toggle('show');
    };

    // Close navbar after clicking a navigation link
    $$('.links a.nl').forEach(link => {

      link.addEventListener('click', function () {
        links.classList.remove('show');
      });

    });
  }


  /* =========================================
     6. MEGA MENU
  ========================================= */

  function initializeMegaMenu() {

    let menuTimer;

    function isDesktop() {
      return window.innerWidth > 820;
    }

    function setMenuOpen(isOpen) {

      megaLi.classList.toggle('open', isOpen);

      megaBtn.setAttribute(
        'aria-expanded',
        String(isOpen)
      );
    }

    // Click toggle
    megaBtn.onclick = function () {

      const isOpen = megaLi.classList.contains('open');

      setMenuOpen(!isOpen);
    };

    // Desktop hover
    megaLi.addEventListener('mouseenter', function () {

      if (!isDesktop()) return;

      clearTimeout(menuTimer);
      setMenuOpen(true);

    });

    megaLi.addEventListener('mouseleave', function () {

      if (!isDesktop()) return;

      menuTimer = setTimeout(() => {
        setMenuOpen(false);
      }, 250);

    });

    // Keyboard navigation
    megaLi.addEventListener('focusin', function () {

      if (isDesktop()) {
        setMenuOpen(true);
      }

    });

    megaLi.addEventListener('focusout', function (event) {

      if (!megaLi.contains(event.relatedTarget)) {
        setMenuOpen(false);
      }

    });

    // Close with Escape
    document.addEventListener('keydown', function (event) {

      if (event.key === 'Escape') {

        setMenuOpen(false);
        megaBtn.focus();

      }

    });

    // Close when clicking outside
    document.addEventListener('click', function (event) {

      if (!megaLi.contains(event.target)) {
        setMenuOpen(false);
      }

    });

    // Mega menu filters
    $$('.mega a[data-f]').forEach(link => {

      link.addEventListener('click', function () {

        applyProjectFilters(
          link.dataset.f,
          link.dataset.p
        );

        setMenuOpen(false);
        links.classList.remove('show');

      });

    });

    return setMenuOpen;
  }


  /* =========================================
     7. CASE STUDY PAGE
  ========================================= */

  function initializeCaseStudy() {

    if (!caseStudy) return false;

    const projectKey =
      new URLSearchParams(window.location.search).get('p');

    const project =
      PROJECTS.find(item => item.key === projectKey) ||
      PROJECTS[0];

    if (!project) return true;

    document.title = `${project.name} — Case Study`;

    const stepsHTML = project.steps
      .map(step => `<li>${escapeHTML(step)}</li>`)
      .join('');

    const imageHTML = project.img
      ? `<img src="${project.img}" alt="${escapeHTML(project.name)}">`
      : `<span class="pimg-title">${escapeHTML(project.name)}</span>`;

    // Website projects keep GitHub and Live links on case study page
    const actionHTML = project.type === 'web'
      ? `
        <div class="acts" style="margin-top:24px">

          <a class="btn"
             href="${project.github}"
             target="_blank"
             rel="noopener">
            GitHub Source Code
          </a>

          <a class="btn p"
             href="${project.live}"
             target="_blank"
             rel="noopener">
            Live Production URL
          </a>

        </div>
      `
      : '';

    caseStudy.innerHTML = `

      <a class="btn" href="index.html#projects">
        ← Back to projects
      </a>

      <h1 style="margin-top:20px">
        ${escapeHTML(project.name)}
      </h1>

      <div class="pimg ${project.type}">

        <span class="type">
          ${project.type === 'web' ? 'WEBSITE' : 'AUTOMATION'}
        </span>

        ${imageHTML}

      </div>

      <h4>Problem</h4>
      <p>${escapeHTML(project.problem)}</p>

      <h4>Solution</h4>
      <p>${escapeHTML(project.solution)}</p>

      <h4>How it works</h4>
      <ol>${stepsHTML}</ol>

      <h4>Tools</h4>
      <p>${escapeHTML(project.tools)}</p>

      <h4>Result</h4>
      <p>${escapeHTML(project.result)}</p>

      ${actionHTML}

    `;

    return true;
  }


  /* =========================================
     8. PROJECT FILTERS
  ========================================= */

  function fillProjectOptions() {

    const category = filterCategory.value;

    const filteredProjects = PROJECTS.filter(project => {

      return category === 'all' ||
        project.type === category;

    });

    filterProject.innerHTML = `

      <option value="all">All projects</option>

      ${filteredProjects.map(project => `

        <option value="${project.key}">
          ${escapeHTML(project.name)}
        </option>

      `).join('')}

    `;
  }


  /* =========================================
     9. PROJECT CARDS
  ========================================= */

  function renderProjects() {

    const category = filterCategory.value;
    const selectedProject = filterProject.value;

    const filteredProjects = PROJECTS.filter(project => {

      const matchesCategory =
        category === 'all' || project.type === category;

      const matchesProject =
        selectedProject === 'all' ||
        project.key === selectedProject;

      return matchesCategory && matchesProject;

    });

    if (!filteredProjects.length) {

      projectGrid.innerHTML =
        '<p class="empty">No projects match.</p>';

      return;
    }

    projectGrid.innerHTML = filteredProjects.map(project => {

      const isWebsite = project.type === 'web';

      const imageHTML = project.img
        ? `<img src="${project.img}" alt="${escapeHTML(project.name)}">`
        : `<span class="pimg-title">${escapeHTML(project.name)}</span>`;

      // Website cards: Case Study only
      // Automation cards: Existing Case Study button
      const buttonsHTML = `
        <a class="btn p"
           href="case-study.html?p=${encodeURIComponent(project.key)}">
          Case Study
        </a>
      `;

      return `

        <article class="card proj">

          <div class="pimg ${project.type}">

            <span class="type">
              ${isWebsite ? 'WEBSITE' : 'AUTOMATION'}
            </span>

            ${imageHTML}

          </div>

          <div class="bd">

            <h3>${escapeHTML(project.name)}</h3>

            <p>${escapeHTML(project.problem)}</p>

            <div class="acts">

              ${buttonsHTML}

            </div>

          </div>

        </article>

      `;

    }).join('');
  }


  /* =========================================
     10. APPLY PROJECT FILTERS
  ========================================= */

  function applyProjectFilters(category = 'all', projectKey = 'all') {

    filterCategory.value = category;

    fillProjectOptions();

    filterProject.value = projectKey;

    renderProjects();
  }


  function initializeProjectFilters() {

    filterCategory.onchange = function () {

      fillProjectOptions();
      renderProjects();

    };

    filterProject.onchange = renderProjects;

    resetBtn.onclick = function () {

      applyProjectFilters('all', 'all');

    };

    applyProjectFilters('all', 'all');
  }


  /* =========================================
     11. NAVIGATION HIGHLIGHT
  ========================================= */

  function initializeNavigationHighlight() {

    const navLinks = $$('.links a.nl');

    const sections = $$('main section');

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {

          link.classList.toggle(
            'on',
            link.getAttribute('href') === `#${entry.target.id}`
          );

        });

      });

    }, {
      rootMargin: '-45% 0px -50% 0px'
    });

    sections.forEach(section => {
      observer.observe(section);
    });
  }


  /* =========================================
     12. SCROLL ARROW
  ========================================= */

  function initializeScrollArrow() {

    function isAtBottom() {

      return window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

    }

    function updateArrow() {

      const atBottom = isAtBottom();

      arrow.classList.toggle('up', atBottom);

      arrow.setAttribute(
        'aria-label',
        atBottom ? 'Scroll to top' : 'Scroll to bottom'
      );

    }

    arrow.onclick = function () {

      window.scrollTo({

        top: isAtBottom()
          ? 0
          : document.documentElement.scrollHeight,

        behavior: 'smooth'

      });

    };

    window.addEventListener('scroll', updateArrow, {
      passive: true
    });

    window.addEventListener('resize', updateArrow);

    updateArrow();
  }


  /* =========================================
     13. HIRE ME FORM
  ========================================= */

  const deliveryOptions = {

    'Website':
      'a responsive, SEO-ready website with forms and integrations',

    'n8n automation':
      'an n8n workflow with error handling, logging and documentation',

    'GoHighLevel setup':
      'a GHL pipeline, follow-up sequences and booking calendar',

    'Website + automation':
      'a website connected to an automated lead and follow-up workflow'

  };


  function getHireBrief() {

    const selectedService = hireNeed.value;

    const delivery = deliveryOptions[selectedService] || '';

    hireDelivery.textContent = delivery
      ? `You’ll get ${delivery}.`
      : '';

    return `Service: ${selectedService}

Project details: ${hireBusiness.value || 'Not provided'}

Timeline: ${hireTime.value}

Budget: ${hireBudget.value}`;
  }


  function initializeHireForm() {

    // Update delivery information
    hireNeed.addEventListener('change', getHireBrief);

    getHireBrief();

    // Email submission
    hireForm.onsubmit = function (event) {

      event.preventDefault();

      const brief = getHireBrief();

      openEmail('Project inquiry', brief);

    };

    // WhatsApp submission
    hireWhatsApp.onclick = function () {

      const brief = getHireBrief();

      const message =
        `Hi Mohsin, here is my project brief:\n${brief}`;

      const whatsappURL =
        `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

      window.open(whatsappURL, '_blank');

    };
  }


  /* =========================================
     14. CONTACT FORM
  ========================================= */

  function initializeContactForm() {

    contactForm.onsubmit = function (event) {

      event.preventDefault();

      const name = contactName.value;
      const email = contactEmail.value;
      const message = contactMessage.value;

      const subject = `Message from ${name}`;

      const body = `${message}

From: ${name} (${email})`;

      openEmail(subject, body);

      showToast('Opening your email app…');

    };
  }


  /* =========================================
     15. INITIALIZE APPLICATION
  ========================================= */

  function initializeApp() {

    initializeTheme();

    initializeNavbar();

    initializeMegaMenu();

    // If this is the case study page,
    // do not initialize homepage functionality.
    if (initializeCaseStudy()) return;

    initializeProjectFilters();

    initializeNavigationHighlight();

    initializeScrollArrow();

    initializeHireForm();

    initializeContactForm();
  }


  // Start application
  initializeApp();

})();
