(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  // Mobile navigation
  const menuToggle = $('.menu-toggle');
  const nav = $('.main-nav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('.main-nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // Reveal on scroll, with a graceful fallback.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add('is-visible'));

  // Active navigation and back-to-top
  const sections = $$('main section[id]');
  const backTop = $('.back-top');
  const navLinks = $$('.main-nav a');
  const updateScrollUI = () => {
    backTop.classList.toggle('visible', window.scrollY > 500);
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 160) current = section.id;
    });
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', updateScrollUI, {passive:true});
  updateScrollUI();
  backTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  $('#year').textContent = new Date().getFullYear();

  // Gallery filters
  const filterButtons = $$('.filter-btn');
  const galleryItems = $$('.gallery-item');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.toggle('active', b === button));
    const filter = button.dataset.filter;
    galleryItems.forEach(item => {
      item.hidden = filter !== 'all' && item.dataset.category !== filter;
    });
  }));

  // Lightbox
  const imageData = [
    ['Screenshot 2026-12-12 185009.png','نمای کلی کسب‌وکار','داشبورد مدیریتی'],
    ['Screenshot 2026-12-12 185022.png','نرخ‌های بازار','نمایش اطلاعات API'],
    ['Screenshot 2026-12-12 185039.png','تحلیل و پیش‌بینی','نمای تحلیلی'],
    ['Screenshot 2026-12-12 185053.png','ثبت فاکتور خرید','اطلاعات معامله و محاسبات'],
    ['Screenshot 2026-12-12 185102.png','دفتر مشتریان','ثبت و مشاهده پرونده‌ها'],
    ['Screenshot 2026-12-12 185113.png','پشتیبان‌گیری','مدیریت فایل‌های پشتیبان'],
    ['Screenshot 2026-12-12 185125.png','ماشین‌حساب طلا','محاسبات معامله']
  ];
  const lightbox = $('#lightbox');
  const lightboxImg = $('figure img', lightbox);
  let currentImage = 0;
  const showImage = index => {
    currentImage = (index + imageData.length) % imageData.length;
    const [src,title,desc] = imageData[currentImage];
    lightboxImg.src = src;
    lightboxImg.alt = title;
    $('figcaption b',lightbox).textContent = title;
    $('figcaption span',lightbox).textContent = desc;
    $('.lightbox-count',lightbox).textContent = `${String(currentImage+1).padStart(2,'0')} / ${imageData.length}`;
  };
  const openLightbox = index => {
    showImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
    $('.lightbox-close',lightbox).focus();
  };
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    document.body.classList.remove('no-scroll');
  };
  galleryItems.forEach(item => item.addEventListener('click', () => openLightbox(Number(item.dataset.index))));
  $('.lightbox-close').addEventListener('click', closeLightbox);
  $('.lightbox-prev').addEventListener('click', () => showImage(currentImage-1));
  $('.lightbox-next').addEventListener('click', () => showImage(currentImage+1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showImage(currentImage+1);
    if (event.key === 'ArrowRight') showImage(currentImage-1);
  });

  // FAQ: keep one answer open at a time.
  const faqDetails = $$('.faq-list details');
  faqDetails.forEach(detail => detail.addEventListener('toggle', () => {
    if (detail.open) faqDetails.forEach(other => { if (other !== detail) other.open = false; });
  }));


})();