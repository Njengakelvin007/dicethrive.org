/* ============================================================
   DTYN - Dice Thrive Youth Network
   Main JavaScript
   ============================================================ */

(function() {
  'use strict';

  // ---------- DOM READY ----------
  document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initScrollProgress();
    initNavbarScroll();
    initMobileMenu();
    initThemeToggle();
    initBackToTop();
    initRevealAnimations();
    initCounterAnimation();
    initSmoothScroll();
    initSearchOverlay();
    initCurrentYear();
  });

  // ---------- LOADING SCREEN ----------
  function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    if (!loadingScreen) return;

    window.addEventListener('load', function() {
      setTimeout(function() {
        loadingScreen.classList.add('hidden');
      }, 500);
    });
  }

  // ---------- SCROLL PROGRESS ----------
  function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', function() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      progressBar.style.width = scrollPercent + '%';
    });
  }

  // ---------- NAVBAR SCROLL ----------
  function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScroll = 0;
    window.addEventListener('scroll', function() {
      const currentScroll = window.scrollY;

      if (currentScroll > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    });
  }

  // ---------- MOBILE MENU ----------
  function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener('click', function() {
      menuBtn.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        menuBtn.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---------- THEME TOGGLE ----------
  function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('dtyn-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
      updateThemeIcon(true);
    }

    themeToggle.addEventListener('click', function() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('dtyn-theme', 'light');
        updateThemeIcon(false);
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('dtyn-theme', 'dark');
        updateThemeIcon(true);
      }
    });

    function updateThemeIcon(isDark) {
      const icon = themeToggle.querySelector('i');
      if (icon) {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
      }
    }
  }

  // ---------- BACK TO TOP ----------
  function initBackToTop() {
    const backToTop = document.querySelector('.back-to-top');
    if (!backToTop) return;

    window.addEventListener('scroll', function() {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- REVEAL ANIMATIONS ----------
  function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function(el) {
      observer.observe(el);
    });
  }

  // ---------- COUNTER ANIMATION ----------
  function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function(counter) {
      observer.observe(counter);
    });

    function animateCounter(element) {
      const target = parseInt(element.getAttribute('data-counter'));
      const suffix = element.getAttribute('data-suffix') || '';
      const duration = 2000;
      const startTime = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = Math.floor(easeProgress * target);

        element.textContent = current.toLocaleString() + suffix;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          element.textContent = target.toLocaleString() + suffix;
        }
      }

      requestAnimationFrame(update);
    }
  }

  // ---------- SMOOTH SCROLL ----------
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const navHeight = document.querySelector('.navbar').offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ---------- SEARCH OVERLAY ----------
  function initSearchOverlay() {
    const searchBtn = document.querySelector('.search-btn');
    const searchOverlay = document.querySelector('.search-overlay');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.querySelector('.search-input');

    if (!searchOverlay) return;

    if (searchBtn) {
      searchBtn.addEventListener('click', function() {
        searchOverlay.classList.add('active');
        if (searchInput) searchInput.focus();
        document.body.style.overflow = 'hidden';
      });
    }

    if (searchClose) {
      searchClose.addEventListener('click', closeSearch);
    }

    searchOverlay.addEventListener('click', function(e) {
      if (e.target === searchOverlay) {
        closeSearch();
      }
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closeSearch();
      }
    });

    function closeSearch() {
      searchOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // ---------- CURRENT YEAR ----------
  function initCurrentYear() {
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(function(el) {
      el.textContent = new Date().getFullYear();
    });
  }

  // ---------- SWIPER INITIALIZATION (if Swiper.js is loaded) ----------
  window.initSwiper = function(selector, options) {
    if (typeof Swiper !== 'undefined') {
      return new Swiper(selector, options);
    }
    console.warn('Swiper.js not loaded');
    return null;
  };

  // ---------- FORM VALIDATION ----------
  window.validateForm = function(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(function(field) {
      if (!field.value.trim()) {
        isValid = false;
        field.classList.add('error');
        field.style.borderColor = 'var(--error)';
      } else {
        field.classList.remove('error');
        field.style.borderColor = '';
      }
    });

    // Email validation
    const emailField = form.querySelector('input[type="email"]');
    if (emailField && emailField.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailField.value)) {
        isValid = false;
        emailField.classList.add('error');
        emailField.style.borderColor = 'var(--error)';
      }
    }

    return isValid;
  };

  // ---------- NEWSLETTER SUBMIT ----------
  window.handleNewsletterSubmit = function(e) {
    e.preventDefault();
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;

    if (email) {
      // Simulate success
      const btn = form.querySelector('button');
      const originalText = btn.textContent;
      btn.textContent = 'Subscribed!';
      btn.disabled = true;

      setTimeout(function() {
        btn.textContent = originalText;
        btn.disabled = false;
        form.reset();
      }, 3000);
    }
  };

  // ---------- DONATION HANDLER ----------
  window.handleDonation = function(amount) {
    // In production, this would integrate with a payment processor
    alert('Thank you for your generosity! You will be redirected to our secure payment portal to complete your donation of $' + amount + '.');
  };

  // ---------- VOLUNTEER FORM HANDLER ----------
  window.handleVolunteerSubmit = function(e) {
    e.preventDefault();
    const form = e.target;

    if (window.validateForm(form)) {
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Application Submitted!';
      btn.disabled = true;

      setTimeout(function() {
        btn.textContent = originalText;
        btn.disabled = false;
        form.reset();
      }, 3000);
    }
  };

  // ---------- CONTACT FORM HANDLER ----------
  window.handleContactSubmit = function(e) {
    e.preventDefault();
    const form = e.target;

    if (window.validateForm(form)) {
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.disabled = true;

      setTimeout(function() {
        btn.textContent = originalText;
        btn.disabled = false;
        form.reset();
      }, 3000);
    }
  };

  // ---------- MEMBERSHIP FORM HANDLER ----------
  window.handleMembershipSubmit = function(e) {
    e.preventDefault();
    const form = e.target;

    if (window.validateForm(form)) {
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Welcome to DTYN!';
      btn.disabled = true;

      setTimeout(function() {
        btn.textContent = originalText;
        btn.disabled = false;
        form.reset();
      }, 3000);
    }
  };

  // ---------- PARALLAX EFFECT ----------
  window.addEventListener('scroll', function() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(function(el) {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.5;
      const yPos = -(window.scrollY * speed);
      el.style.transform = 'translateY(' + yPos + 'px)';
    });
  });

  // ---------- LAZY LOADING IMAGES ----------
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(function(img) {
      imageObserver.observe(img);
    });
  }

  // ---------- ARIA LIVE REGION FOR DYNAMIC CONTENT ----------
  function createLiveRegion() {
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'aria-live-region';
    document.body.appendChild(liveRegion);
    return liveRegion;
  }

  window.announce = function(message) {
    let liveRegion = document.getElementById('aria-live-region');
    if (!liveRegion) {
      liveRegion = createLiveRegion();
    }
    liveRegion.textContent = message;
    setTimeout(function() {
      liveRegion.textContent = '';
    }, 1000);
  };

})();
