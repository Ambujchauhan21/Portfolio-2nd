
    document.addEventListener('DOMContentLoaded', () => {
      // Set current year in footer
      document.getElementById('current-year').textContent = new Date().getFullYear();

      /* ===================================================================
         1. DARK / LIGHT MODE TOGGLE (Persisted in localStorage)
         =================================================================== */
      const htmlEl = document.documentElement;
      const themeToggleBtn = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');

      function applyTheme(theme) {
        if (theme === 'dark') {
          htmlEl.classList.add('dark');
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun', 'text-amber-400');
        } else {
          htmlEl.classList.remove('dark');
          themeIcon.classList.remove('fa-sun', 'text-amber-400');
          themeIcon.classList.add('fa-moon');
        }
      }

      // Initialize theme from localStorage or system preference
      const savedTheme = localStorage.getItem('portfolio-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

      themeToggleBtn.addEventListener('click', () => {
        const isDark = htmlEl.classList.contains('dark');
        const nextTheme = isDark ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem('portfolio-theme', nextTheme);
        showToast(
          `Switched to ${nextTheme === 'dark' ? 'Dark' : 'Light'} Mode`,
          'info'
        );
      });

      /* ===================================================================
         2. MOBILE MENU TOGGLE
         =================================================================== */
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileMenuIcon = document.getElementById('mobile-menu-icon');

      mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuIcon.className = isHidden
          ? 'fa-solid fa-bars text-base w-4 h-4 flex items-center justify-center'
          : 'fa-solid fa-xmark text-base w-4 h-4 flex items-center justify-center';
      });

      // Close mobile menu when clicking a link
      document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          mobileMenuIcon.className = 'fa-solid fa-bars text-base w-4 h-4 flex items-center justify-center';
        });
      });

      /* ===================================================================
         3. HERO INTERACTIVE TYPING ANIMATION
         =================================================================== */
      const typingElement = document.getElementById('typing-text');
      const phrases = [
        'Responsive Web Apps.',
        'Interactive JavaScript UIs.',
        'Clean Bootstrap Layouts.',
        'Scalable Java Backends.'
      ];
      let phraseIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
          typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
          charIndex--;
        } else {
          typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
          charIndex++;
        }

        let typingSpeed = isDeleting ? 45 : 85;

        if (!isDeleting && charIndex === currentPhrase.length) {
          typingSpeed = 1600; // Pause at full phrase
          isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          typingSpeed = 350;
        }

        setTimeout(typeEffect, typingSpeed);
      }
      typeEffect();

      /* ===================================================================
         4. FEATURED PROJECTS DATA, FILTERING & MODAL PREVIEW
         =================================================================== */
      const projectsData = [
        {
          id: 1,
          title: 'TaskFlow Kanban Manager',
          category: 'javascript',
          categoryLabel: 'JavaScript',
          summary: 'Drag-and-drop task management board with local storage persistence, priority tags, and live search.',
          description:
            'A productivity web application engineered with vanilla JavaScript, HTML5 Drag-and-Drop API, and Tailwind CSS. Users can organize tasks across To-Do, In-Progress, and Done stages with zero page reloads.',
          tags: ['HTML5', 'CSS3', 'JavaScript'],
          gradient: 'from-amber-500 to-orange-600',
          icon: 'fa-list-check',
          features: [
            'Native HTML5 Drag-and-Drop across columns',
            'Automatic state persistence via localStorage',
            'Instant keyword filtering and priority badges'
          ],
          githubUrl: 'https://github.com',
          demoUrl: '#projects'
        },
        {
          id: 2,
          title: 'EduPortal Bootstrap Dashboard',
          category: 'bootstrap',
          categoryLabel: 'Bootstrap',
          summary: 'Responsive academic portal built with Bootstrap 5 featuring attendance charts, timetables, and notices.',
          description:
            'Designed for polytechnic and university students to track semester subjects, exam schedules, and study resources across mobile, tablet, and desktop screens using Bootstrap 5 grid and components.',
          tags: ['HTML5', 'Bootstrap', 'CSS3'],
          gradient: 'from-purple-600 to-indigo-600',
          icon: 'fa-graduation-cap',
          features: [
            '12-column responsive Bootstrap 5 layout',
            'Interactive collapsible sidebar & accordion modules',
            'Accessible modal dialogs for syllabus downloads'
          ],
          githubUrl: 'https://github.com',
          demoUrl: '#projects'
        },
        {
          id: 3,
          title: 'BankCore Management System',
          category: 'java',
          categoryLabel: 'Java',
          summary: 'Object-oriented banking application supporting account creation, fund transfers, and transaction logs.',
          description:
            'Built using Core Java, OOP principles, Collections Framework, and JDBC. Ensures thread-safe balance updates, PIN authentication, and structured mini-statement exports.',
          tags: ['Java', 'OOP', 'JDBC'],
          gradient: 'from-rose-500 to-red-600',
          icon: 'fa-building-columns',
          features: [
            'Encapsulated account models with custom exception handling',
            'Transaction history tracking using Java Collections',
            'SQL database integration via JDBC prepared statements'
          ],
          githubUrl: 'https://github.com',
          demoUrl: '#projects'
        },
        {
          id: 4,
          title: 'SkyCast Weather Pulse',
          category: 'javascript',
          categoryLabel: 'JavaScript',
          summary: 'Real-time weather forecast dashboard with dynamic city search, AQI metrics, and 5-day outlook.',
          description:
            'Fetches live meteorological data asynchronously using JavaScript Fetch API and Async/Await, rendering clean temperature cards, humidity gauges, and weather condition icons.',
          tags: ['JavaScript', 'REST API', 'CSS3'],
          gradient: 'from-sky-500 to-blue-600',
          icon: 'fa-cloud-sun-rain',
          features: [
            'Asynchronous API calls with graceful error handling',
            'Celsius / Fahrenheit unit switcher',
            'Recent city search history saved locally'
          ],
          githubUrl: 'https://github.com',
          demoUrl: '#projects'
        },
        {
          id: 5,
          title: 'ShopEase E-Commerce UI',
          category: 'bootstrap',
          categoryLabel: 'Bootstrap',
          summary: 'Modern storefront template with product carousels, category filters, and slide-out shopping cart.',
          description:
            'Combines Bootstrap 5 responsive cards and offcanvas drawers with custom JavaScript cart calculations for tax, discounts, and item quantities.',
          tags: ['Bootstrap', 'JavaScript', 'HTML5'],
          gradient: 'from-emerald-500 to-teal-600',
          icon: 'fa-bag-shopping',
          features: [
            'Offcanvas shopping cart with live subtotal calculation',
            'Mobile-first product grid with quick-view modals',
            'Clean checkout form layout'
          ],
          githubUrl: 'https://github.com',
          demoUrl: '#projects'
        },
        {
          id: 6,
          title: 'Library Inventory Engine',
          category: 'java',
          categoryLabel: 'Java',
          summary: 'Console & GUI-ready library catalog system for book issuance, fine calculation, and ISBN search.',
          description:
            'Implements efficient HashMap lookups for instant ISBN search, automated overdue fine computation, and file-based backup serialization in Java.',
          tags: ['Java', 'Data Structures', 'File I/O'],
          gradient: 'from-indigo-600 to-blue-700',
          icon: 'fa-book-open-reader',
          features: [
            'O(1) book lookup using Java HashMap',
            'Automated due-date and late-fee calculator',
            'Persistent data storage with Java File I/O'
          ],
          githubUrl: 'https://github.com',
          demoUrl: '#projects'
        }
      ];

      const projectsGrid = document.getElementById('projects-grid');
      const filterBtns = document.querySelectorAll('.filter-btn');

      // Render project cards based on selected filter
      function renderProjects(filter = 'all') {
        const filtered =
          filter === 'all'
            ? projectsData
            : projectsData.filter((project) => project.category === filter);

        projectsGrid.innerHTML = filtered
          .map(
            (project) => `
            <article
              data-project-id="${project.id}"
              class="project-card group cursor-pointer rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <!-- Card Visual Header -->
              <div class="h-44 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between relative overflow-hidden">
                <div class="flex items-center justify-between z-10">
                  <span class="px-3 py-1 rounded-full text-xs font-semibold bg-black/25 text-white backdrop-blur-sm">
                    ${project.categoryLabel}
                  </span>
                  <span class="w-8 h-8 rounded-lg bg-white/20 text-white flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <i class="fa-solid fa-up-right-and-down-left-from-center text-xs"></i>
                  </span>
                </div>
                <div class="z-10 flex items-center gap-3 text-white">
                  <div class="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-xl">
                    <i class="fa-solid ${project.icon}"></i>
                  </div>
                  <h3 class="text-lg font-bold leading-snug">${project.title}</h3>
                </div>
              </div>

              <!-- Card Body -->
              <div class="p-6 flex-1 flex flex-col justify-between space-y-5">
                <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  ${project.summary}
                </p>

                <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div class="flex flex-wrap gap-1.5">
                    ${project.tags
                      .map(
                        (tag) =>
                          `<span class="px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${tag}</span>`
                      )
                      .join('')}
                  </div>
                  <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Preview <i class="fa-solid fa-chevron-right text-[10px]"></i>
                  </span>
                </div>
              </div>
            </article>
          `
          )
          .join('');

        // Attach click listeners to open modal preview
        document.querySelectorAll('.project-card').forEach((card) => {
          card.addEventListener('click', () => {
            const id = Number(card.getAttribute('data-project-id'));
            openProjectModal(id);
          });
        });
      }

      // Initial render of all projects
      renderProjects('all');

      // Filter button click handlers
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          filterBtns.forEach((b) => {
            b.classList.remove('active', 'bg-indigo-600', 'text-white', 'shadow-sm');
            b.classList.add(
              'bg-white',
              'dark:bg-slate-900',
              'text-slate-600',
              'dark:text-slate-300',
              'border',
              'border-slate-200',
              'dark:border-slate-800'
            );
          });

          btn.classList.add('active', 'bg-indigo-600', 'text-white', 'shadow-sm');
          btn.classList.remove(
            'bg-white',
            'dark:bg-slate-900',
            'text-slate-600',
            'dark:text-slate-300',
            'border',
            'border-slate-200',
            'dark:border-slate-800'
          );

          renderProjects(btn.getAttribute('data-filter'));
        });
      });

      /* ===================================================================
         5. PROJECT PREVIEW MODAL LOGIC
         =================================================================== */
      const modal = document.getElementById('project-modal');
      const closeModalBtn = document.getElementById('close-modal-btn');
      const modalBanner = document.getElementById('modal-banner');
      const modalIcon = document.getElementById('modal-icon');
      const modalCategory = document.getElementById('modal-category');
      const modalTags = document.getElementById('modal-tags');
      const modalTitle = document.getElementById('modal-title');
      const modalDescription = document.getElementById('modal-description');
      const modalFeatures = document.getElementById('modal-features');
      const modalGithub = document.getElementById('modal-github');
      const modalDemo = document.getElementById('modal-demo');

      function openProjectModal(projectId) {
        const project = projectsData.find((p) => p.id === projectId);
        if (!project) return;

        modalBanner.className = `h-44 sm:h-52 w-full bg-gradient-to-r ${project.gradient} flex items-center justify-center relative`;
        modalIcon.className = `fa-solid ${project.icon} text-white/95 text-5xl`;
        modalCategory.textContent = project.categoryLabel;
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;

        modalTags.innerHTML = project.tags
          .map(
            (tag) =>
              `<span class="px-2.5 py-0.5 rounded-md text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${tag}</span>`
          )
          .join('');

        modalFeatures.innerHTML = project.features
          .map(
            (feat) =>
              `<li class="flex items-start gap-2"><i class="fa-solid fa-circle-check text-emerald-500 mt-1 text-xs"></i><span>${feat}</span></li>`
          )
          .join('');

        modalGithub.href = project.githubUrl;
        modalDemo.href = project.demoUrl;

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }

      function closeProjectModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }

      closeModalBtn.addEventListener('click', closeProjectModal);

      // Close modal on backdrop click or Escape key
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
          closeProjectModal();
        }
      });

      /* ===================================================================
         6. CONTACT FORM VALIDATION & TOAST NOTIFICATIONS
         =================================================================== */
      const contactForm = document.getElementById('contact-form');
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');

      function setFieldError(inputEl, errorElId, message) {
        const errorEl = document.getElementById(errorElId);
        if (message) {
          errorEl.textContent = message;
          errorEl.classList.remove('hidden');
          inputEl.classList.add('border-rose-500', 'focus:ring-rose-500');
          inputEl.classList.remove('border-slate-300', 'dark:border-slate-700');
        } else {
          errorEl.textContent = '';
          errorEl.classList.add('hidden');
          inputEl.classList.remove('border-rose-500', 'focus:ring-rose-500');
          inputEl.classList.add('border-slate-300', 'dark:border-slate-700');
        }
      }

      function validateForm() {
        let isValid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Validate Name
        if (nameInput.value.trim().length < 2) {
          setFieldError(nameInput, 'error-name', 'Please enter your name (at least 2 characters).');
          isValid = false;
        } else {
          setFieldError(nameInput, 'error-name', '');
        }

        // Validate Email
        if (!emailRegex.test(emailInput.value.trim())) {
          setFieldError(emailInput, 'error-email', 'Please enter a valid email address.');
          isValid = false;
        } else {
          setFieldError(emailInput, 'error-email', '');
        }

        // Validate Subject
        if (subjectInput.value.trim().length < 3) {
          setFieldError(subjectInput, 'error-subject', 'Please provide a brief subject.');
          isValid = false;
        } else {
          setFieldError(subjectInput, 'error-subject', '');
        }

        // Validate Message
        if (messageInput.value.trim().length < 15) {
          setFieldError(messageInput, 'error-message', 'Message must be at least 15 characters long.');
          isValid = false;
        } else {
          setFieldError(messageInput, 'error-message', '');
        }

        return isValid;
      }

      // Real-time error clearing as user types
      [
        [nameInput, 'error-name'],
        [emailInput, 'error-email'],
        [subjectInput, 'error-subject'],
        [messageInput, 'error-message']
      ].forEach(([input, errId]) => {
        input.addEventListener('input', () => setFieldError(input, errId, ''));
      });

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!validateForm()) {
          showToast('Please fix the highlighted form errors.', 'error');
          return;
        }

        // Simulate message dispatch
        const senderName = nameInput.value.trim();
        contactForm.reset();
        showToast(`Thank you, ${senderName}! Your message has been sent.`, 'success');
      });

      /* ===================================================================
         7. TOAST NOTIFICATION SYSTEM
         =================================================================== */
      function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');

        const styles = {
          success: {
            bg: 'bg-emerald-600 text-white',
            icon: 'fa-circle-check'
          },
          error: {
            bg: 'bg-rose-600 text-white',
            icon: 'fa-circle-exclamation'
          },
          info: {
            bg: 'bg-slate-900 dark:bg-indigo-600 text-white',
            icon: 'fa-circle-info'
          }
        };

        const current = styles[type] || styles.info;

        toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-xl shadow-xl ${current.bg} text-sm font-medium transform translate-y-2 opacity-0 transition-all duration-300`;
        toast.innerHTML = `
          <i class="fa-solid ${current.icon} text-base shrink-0"></i>
          <span class="flex-1">${message}</span>
        `;

        container.appendChild(toast);

        // Trigger entrance transition
        requestAnimationFrame(() => {
          toast.classList.remove('translate-y-2', 'opacity-0');
        });

        // Auto dismiss after 3.5 seconds
        setTimeout(() => {
          toast.classList.add('translate-y-2', 'opacity-0');
          setTimeout(() => toast.remove(), 300);
        }, 3500);
      }
    });
