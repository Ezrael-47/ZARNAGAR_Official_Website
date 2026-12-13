(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Mobile navigation
  const menuToggle = $('.menu-toggle');
  const nav = $('.main-nav');

  if (menuToggle && nav) {
    const setMenu = (isOpen) => {
      nav.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'بستن منو' : 'باز کردن منو');
    };

    menuToggle.addEventListener('click', () => {
      setMenu(!nav.classList.contains('open'));
    });

    $$('.main-nav a', nav).forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) setMenu(false);
    }, { passive: true });
  }

  // Reveal on scroll, with a graceful fallback.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach((element) => observer.observe(element));
  } else {
    revealItems.forEach((element) => element.classList.add('is-visible'));
  }

  // Active navigation and back-to-top
  const sections = $$('main section[id]');
  const backTop = $('.back-top');
  const navLinks = $$('.main-nav a');

  const updateScrollUI = () => {
    if (backTop) backTop.classList.toggle('visible', window.scrollY > 500);

    let current = '';
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 170) current = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Gallery filters
  const filterButtons = $$('.filter-btn');
  const galleryItems = $$('.gallery-item');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((item) => item.classList.toggle('active', item === button));
      const filter = button.dataset.filter;
      galleryItems.forEach((item) => {
        item.hidden = filter !== 'all' && item.dataset.category !== filter;
      });
    });
  });

  // Lightbox
  const imageData = [
    ['Screenshot 2026-12-12 185009.png', 'نمای کلی کسب‌وکار', 'داشبورد مدیریتی'],
    ['Screenshot 2026-12-12 185022.png', 'نرخ‌های بازار', 'نمایش اطلاعات API'],
    ['Screenshot 2026-12-12 185039.png', 'تحلیل و پیش‌بینی', 'نمای تحلیلی'],
    ['Screenshot 2026-12-12 185053.png', 'ثبت فاکتور خرید', 'اطلاعات معامله و محاسبات'],
    ['Screenshot 2026-12-12 185102.png', 'دفتر مشتریان', 'ثبت و مشاهده پرونده‌ها'],
    ['Screenshot 2026-12-12 185113.png', 'پشتیبان‌گیری', 'مدیریت فایل‌های پشتیبان'],
    ['Screenshot 2026-12-12 185125.png', 'ماشین‌حساب طلا', 'محاسبات معامله']
  ];

  const lightbox = $('#lightbox');
  const lightboxImg = lightbox ? $('figure img', lightbox) : null;

  if (lightbox && lightboxImg) {
    let currentImage = 0;
    let previousFocus = null;

    const showImage = (index) => {
      currentImage = (index + imageData.length) % imageData.length;
      const [src, title, description] = imageData[currentImage];
      lightboxImg.src = src;
      lightboxImg.alt = title;
      const captionTitle = $('figcaption b', lightbox);
      const captionDescription = $('figcaption span', lightbox);
      const count = $('.lightbox-count', lightbox);
      if (captionTitle) captionTitle.textContent = title;
      if (captionDescription) captionDescription.textContent = description;
      if (count) count.textContent = `${String(currentImage + 1).padStart(2, '0')} / ${imageData.length}`;
    };

    const openLightbox = (index) => {
      previousFocus = document.activeElement;
      showImage(index);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      const closeButton = $('.lightbox-close', lightbox);
      if (closeButton) closeButton.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    };

    galleryItems.forEach((item) => {
      item.addEventListener('click', () => openLightbox(Number(item.dataset.index) || 0));
    });

    const closeButton = $('.lightbox-close', lightbox);
    const previousButton = $('.lightbox-prev', lightbox);
    const nextButton = $('.lightbox-next', lightbox);

    if (closeButton) closeButton.addEventListener('click', closeLightbox);
    if (previousButton) previousButton.addEventListener('click', () => showImage(currentImage - 1));
    if (nextButton) nextButton.addEventListener('click', () => showImage(currentImage + 1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
      if (!lightbox.classList.contains('open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showImage(currentImage + 1);
      if (event.key === 'ArrowRight') showImage(currentImage - 1);
    });
  }

  // FAQ: keep one answer open at a time.
  const faqDetails = $$('.faq-list details');
  faqDetails.forEach((detail) => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        faqDetails.forEach((other) => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });
})();
