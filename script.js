/**
 * KOWSALYA B - DEVELOPER PORTFOLIO
 * Vanilla JavaScript Functionality
 * Features:
 * - Mobile Navigation Menu (with accessible toggle & auto-close)
 * - Header Scroll Effect (dynamic shadow and background)
 * - Active Navigation Spy (highlights link corresponding to visible section)
 * - Smooth Scrolling to Sections
 * - Interactive Form Validation & Submission Feedback
 * - Back to Top Button
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');
  const contactForm = document.getElementById('portfolio-contact-form');
  const formStatus = document.getElementById('form-status');
  const sections = document.querySelectorAll('section[id]');

  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION TOGGLE
     ------------------------------------------------------------------------ */
  if (navToggle && navMenu) {
    const toggleMenu = () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      // Trap focus or prevent background scroll on small screens if desired
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    };

    const closeMenu = () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close mobile menu when clicking any nav link
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeMenu();
      }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. HEADER SCROLL SHADOW & BACK TO TOP BUTTON
     ------------------------------------------------------------------------ */
  const handleScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Header elevation
    if (header) {
      if (scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Back to top visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
      } else {
        backToTopBtn.style.opacity = '0.7';
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial run

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. ACTIVE NAVIGATION LINK ON SCROLL (SCROLLSPY)
     ------------------------------------------------------------------------ */
  const highlightActiveNav = () => {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const headerOffset = 120; // Accounts for header height + visual breathing room

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - headerOffset;
      const sectionId = current.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightActiveNav, { passive: true });

  /* ------------------------------------------------------------------------
     4. CONTACT FORM VALIDATION & INTERACTIVE SUBMISSION
     ------------------------------------------------------------------------ */
  if (contactForm) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('form-submit-btn');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const subjectError = document.getElementById('subject-error');
    const messageError = document.getElementById('message-error');

    // Email format validator
    const isValidEmail = (email) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
    };

    // Helper to toggle error display
    const setFieldError = (input, errorElem, message, hasError) => {
      if (hasError) {
        input.classList.add('input-error');
        if (message) errorElem.textContent = message;
        errorElem.classList.add('visible');
      } else {
        input.classList.remove('input-error');
        errorElem.classList.remove('visible');
      }
    };

    // Real-time input clearing
    [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
      if (field) {
        field.addEventListener('input', () => {
          field.classList.remove('input-error');
          const errorElem = document.getElementById(`${field.name || field.id.replace('contact-', '')}-error`);
          if (errorElem) errorElem.classList.remove('visible');
          if (formStatus) {
            formStatus.className = 'form-status-alert';
            formStatus.textContent = '';
          }
        });
      }
    });

    // Form submit listener
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate Name
      const nameVal = nameInput.value.trim();
      if (!nameVal) {
        setFieldError(nameInput, nameError, 'Please enter your full name.', true);
        isValid = false;
      } else if (nameVal.length < 2) {
        setFieldError(nameInput, nameError, 'Name must be at least 2 characters.', true);
        isValid = false;
      } else {
        setFieldError(nameInput, nameError, '', false);
      }

      // Validate Email
      const emailVal = emailInput.value.trim();
      if (!emailVal) {
        setFieldError(emailInput, emailError, 'Please enter your email address.', true);
        isValid = false;
      } else if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, emailError, 'Please provide a valid email format (e.g. name@example.com).', true);
        isValid = false;
      } else {
        setFieldError(emailInput, emailError, '', false);
      }

      // Validate Subject
      const subjectVal = subjectInput.value.trim();
      if (!subjectVal) {
        setFieldError(subjectInput, subjectError, 'Please enter a message subject.', true);
        isValid = false;
      } else if (subjectVal.length < 3) {
        setFieldError(subjectInput, subjectError, 'Subject must be at least 3 characters.', true);
        isValid = false;
      } else {
        setFieldError(subjectInput, subjectError, '', false);
      }

      // Validate Message
      const messageVal = messageInput.value.trim();
      if (!messageVal) {
        setFieldError(messageInput, messageError, 'Please enter your message.', true);
        isValid = false;
      } else if (messageVal.length < 10) {
        setFieldError(messageInput, messageError, 'Please provide a message with at least 10 characters.', true);
        isValid = false;
      } else {
        setFieldError(messageInput, messageError, '', false);
      }

      if (!isValid) {
        // Focus first invalid input
        const firstInvalid = contactForm.querySelector('.input-error');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      // Simulate sending state
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span>Sending...</span>
        <svg class="btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10"></path>
        </svg>
      `;

      // Artificial short delay to provide feedback feel
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;

        // Display success status
        formStatus.className = 'form-status-alert success';
        formStatus.innerHTML = `
          <strong>Message Sent Successfully!</strong><br>
          Thank you, ${escapeHtml(nameVal)}. Kowsalya has received your inquiry and will get back to you shortly.
        `;

        // Reset form inputs
        contactForm.reset();

        // Scroll status into view if needed
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 700);
    });
  }

  // HTML sanitization helper for safe alert injection
  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }
});
