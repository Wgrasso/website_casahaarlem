/* ============================================
   CASA HAARLEM - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* --- Header scroll behavior --- */
  const header = document.querySelector('.header');
  const topBar = document.querySelector('.top-bar');
  let lastScroll = 0;

  function handleScroll() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --- Mobile menu toggle --- */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('open');
      navToggle.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Language switcher --- */
  const langBtns = document.querySelectorAll('.lang-switcher__btn');
  langBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const lang = this.getAttribute('data-lang');
      langBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');
      switchLanguage(lang);
    });
  });

  /* --- Language switching --- */
  var translations = {
    nl: {
      /* Navigation */
      home: 'Home',
      aanbod: 'Aanbod',
      verhuren: 'Verhuren',
      verkopen: 'Verkopen',
      taxaties: 'Taxaties',
      'over-ons': 'Over Ons',
      contact: 'Contact',
      inschrijven: 'Inschrijven',

      /* Homepage hero */
      'hero-title': 'Op zoek naar uw droomwoning?',
      'hero-subtitle': 'Casa Haarlem is uw professionele makelaarskantoor in Haarlem en omgeving. Wij begeleiden u bij het kopen, verkopen, huren en verhuren van woningen.',
      'btn-aanbod': 'Bekijk Aanbod',
      'btn-contact': 'Neem Contact Op',

      /* Homepage sections */
      'welcome-label': 'Welkom bij Casa Haarlem',
      'intro-title': 'Een goed begin is het halve werk',
      'services-label': 'Onze Diensten',
      'featured-label': 'Ons Aanbod',
      'featured-title': 'Nieuw in Ons Aanbod',
      'reviews-label': 'Recensies',
      'reviews-title': 'Wat Onze Klanten Zeggen',
      'newsletter-title': 'Interesse?',
      'newsletter-subtitle': 'Schrijf je in en blijf op de hoogte',
      'newsletter-btn': 'Inschrijven',
      'read-more': 'Lees Meer',
      verhuurd: 'Verhuurd',

      /* Footer */
      'footer-pages': "Pagina's",
      'footer-info': 'Informatie',
      'footer-contact': 'Contact',
      'footer-hours-label': 'Openingstijden',
      'footer-closed': 'Gesloten',

      /* Common */
      'phone-label': 'Telefoon',
      'email-label': 'E-mail',
      'address-label': 'Adres',
      'energy-link': 'Regel energie direct',
      privacy: 'Privacybeleid'
    },
    en: {
      /* Navigation */
      home: 'Home',
      aanbod: 'Properties',
      verhuren: 'Rent',
      verkopen: 'Sell',
      taxaties: 'Valuations',
      'over-ons': 'About Us',
      contact: 'Contact',
      inschrijven: 'Register',

      /* Homepage hero */
      'hero-title': 'Looking for your dream home?',
      'hero-subtitle': 'Casa Haarlem is your professional real estate agency in Haarlem and surrounding areas. We guide you in buying, selling, renting and letting properties.',
      'btn-aanbod': 'View Properties',
      'btn-contact': 'Contact Us',

      /* Homepage sections */
      'welcome-label': 'Welcome to Casa Haarlem',
      'intro-title': 'A good start is half the work',
      'services-label': 'Our Services',
      'featured-label': 'Our Properties',
      'featured-title': 'Latest Properties',
      'reviews-label': 'Reviews',
      'reviews-title': 'What Our Clients Say',
      'newsletter-title': 'Interested?',
      'newsletter-subtitle': 'Subscribe and stay informed',
      'newsletter-btn': 'Subscribe',
      'read-more': 'Read More',
      verhuurd: 'Rented',

      /* Footer */
      'footer-pages': 'Pages',
      'footer-info': 'Information',
      'footer-contact': 'Contact',
      'footer-hours-label': 'Opening Hours',
      'footer-closed': 'Closed',

      /* Common */
      'phone-label': 'Phone',
      'email-label': 'Email',
      'address-label': 'Address',
      'energy-link': 'Arrange energy directly',
      privacy: 'Privacy Policy'
    },
    es: {
      /* Navigation */
      home: 'Inicio',
      aanbod: 'Propiedades',
      verhuren: 'Alquilar',
      verkopen: 'Vender',
      taxaties: 'Tasaciones',
      'over-ons': 'Sobre Nosotros',
      contact: 'Contacto',
      inschrijven: 'Registrarse',

      /* Homepage hero */
      'hero-title': 'Buscando su casa ideal?',
      'hero-subtitle': 'Casa Haarlem es su agencia inmobiliaria profesional en Haarlem y alrededores. Le guiamos en la compra, venta, alquiler de propiedades.',
      'btn-aanbod': 'Ver Propiedades',
      'btn-contact': 'Contactenos',

      /* Homepage sections */
      'welcome-label': 'Bienvenido a Casa Haarlem',
      'intro-title': 'Un buen comienzo es la mitad del trabajo',
      'services-label': 'Nuestros Servicios',
      'featured-label': 'Nuestras Propiedades',
      'featured-title': 'Ultimas Propiedades',
      'reviews-label': 'Resenas',
      'reviews-title': 'Lo Que Dicen Nuestros Clientes',
      'newsletter-title': 'Interesado?',
      'newsletter-subtitle': 'Suscribase y mantengase informado',
      'newsletter-btn': 'Suscribirse',
      'read-more': 'Leer Mas',
      verhuurd: 'Alquilado',

      /* Footer */
      'footer-pages': 'Paginas',
      'footer-info': 'Informacion',
      'footer-contact': 'Contacto',
      'footer-hours-label': 'Horario',
      'footer-closed': 'Cerrado',

      /* Common */
      'phone-label': 'Telefono',
      'email-label': 'Correo',
      'address-label': 'Direccion',
      'energy-link': 'Gestione energia directamente',
      privacy: 'Politica de Privacidad'
    },
    pl: {
      /* Navigation */
      home: 'Strona Glowna',
      aanbod: 'Oferta',
      verhuren: 'Wynajem',
      verkopen: 'Sprzedaz',
      taxaties: 'Wyceny',
      'over-ons': 'O Nas',
      contact: 'Kontakt',
      inschrijven: 'Rejestracja',

      /* Homepage hero */
      'hero-title': 'Szukasz wymarzonego domu?',
      'hero-subtitle': 'Casa Haarlem to profesjonalna agencja nieruchomosci w Haarlem i okolicach. Pomagamy w kupnie, sprzedazy i wynajmie nieruchomosci.',
      'btn-aanbod': 'Zobacz Oferte',
      'btn-contact': 'Skontaktuj sie',

      /* Homepage sections */
      'welcome-label': 'Witamy w Casa Haarlem',
      'intro-title': 'Dobry poczatek to polowa sukcesu',
      'services-label': 'Nasze Uslugi',
      'featured-label': 'Nasza Oferta',
      'featured-title': 'Najnowsze Oferty',
      'reviews-label': 'Opinie',
      'reviews-title': 'Co Mowia Nasi Klienci',
      'newsletter-title': 'Zainteresowany?',
      'newsletter-subtitle': 'Zapisz sie i badz na biezaco',
      'newsletter-btn': 'Zapisz sie',
      'read-more': 'Czytaj Wiecej',
      verhuurd: 'Wynajete',

      /* Footer */
      'footer-pages': 'Strony',
      'footer-info': 'Informacje',
      'footer-contact': 'Kontakt',
      'footer-hours-label': 'Godziny Otwarcia',
      'footer-closed': 'Zamkniete',

      /* Common */
      'phone-label': 'Telefon',
      'email-label': 'E-mail',
      'address-label': 'Adres',
      'energy-link': 'Zarzadzaj energia bezposrednio',
      privacy: 'Polityka Prywatnosci'
    }
  };

  function switchLanguage(lang) {
    var t = translations[lang];
    if (!t) return;

    document.querySelectorAll('[data-translate]').forEach(function (el) {
      var key = el.getAttribute('data-translate');
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    document.documentElement.lang = lang;
    localStorage.setItem('casa-lang', lang);
  }

  // Restore saved language
  const savedLang = localStorage.getItem('casa-lang');
  if (savedLang && savedLang !== 'nl') {
    const activeBtn = document.querySelector('.lang-switcher__btn[data-lang="' + savedLang + '"]');
    if (activeBtn) {
      langBtns.forEach(function (b) { b.classList.remove('active'); });
      activeBtn.classList.add('active');
      switchLanguage(savedLang);
    }
  }

  /* --- Cookie banner --- */
  var cookieBanner = document.querySelector('.cookie-banner');
  if (cookieBanner && !localStorage.getItem('casa-cookies-accepted')) {
    cookieBanner.classList.add('show');
  }

  var cookieAccept = document.querySelector('.cookie-accept') || document.getElementById('cookie-accept');
  if (cookieAccept) {
    cookieAccept.addEventListener('click', function () {
      localStorage.setItem('casa-cookies-accepted', 'true');
      if (cookieBanner) cookieBanner.classList.remove('show');
    });
  }

  var cookieDecline = document.querySelector('.cookie-decline') || document.getElementById('cookie-decline');
  if (cookieDecline) {
    cookieDecline.addEventListener('click', function () {
      localStorage.setItem('casa-cookies-accepted', 'essential');
      if (cookieBanner) cookieBanner.classList.remove('show');
    });
  }

  /* --- Scroll animations --- */
  var fadeElements = document.querySelectorAll('.fade-in');
  if (fadeElements.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --- Contact form submission --- */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(contactForm);
      var name = formData.get('name');
      var email = formData.get('email');
      var message = formData.get('message');

      if (!name || !email || !message) {
        showNotification('Vul alle verplichte velden in.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showNotification('Vul een geldig e-mailadres in.', 'error');
        return;
      }

      var privacy = contactForm.querySelector('input[name="privacy"]');
      if (privacy && !privacy.checked) {
        showNotification('Accepteer het privacybeleid om door te gaan.', 'error');
        return;
      }

      showNotification('Bedankt voor uw bericht! Wij nemen zo snel mogelijk contact met u op.', 'success');
      contactForm.reset();
    });
  }

  /* --- Registration form submission --- */
  var registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(registerForm);
      var firstName = formData.get('voornaam');
      var email = formData.get('email');

      if (!firstName || !email) {
        showNotification('Vul alle verplichte velden in.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showNotification('Vul een geldig e-mailadres in.', 'error');
        return;
      }

      var privacy = registerForm.querySelector('input[name="privacy"]');
      if (privacy && !privacy.checked) {
        showNotification('Accepteer het privacybeleid om door te gaan.', 'error');
        return;
      }

      showNotification('Uw inschrijving is succesvol ontvangen! Wij nemen contact met u op.', 'success');
      registerForm.reset();
    });
  }

  /* --- Newsletter form --- */
  var newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = newsletterForm.querySelector('input[type="email"]').value;
      if (!isValidEmail(email)) {
        showNotification('Vul een geldig e-mailadres in.', 'error');
        return;
      }
      showNotification('U bent succesvol ingeschreven voor onze nieuwsbrief!', 'success');
      newsletterForm.reset();
    });
  }

  /* --- File upload labels --- */
  document.querySelectorAll('.form-file input[type="file"]').forEach(function (input) {
    input.addEventListener('change', function () {
      var label = this.closest('.form-file').querySelector('.form-file__label');
      if (this.files.length > 0) {
        label.innerHTML = '<strong>' + escapeHtml(this.files[0].name) + '</strong>';
      }
    });
  });

  /* --- Property filter (aanbod page) --- */
  var filterSelects = document.querySelectorAll('.filter-bar .form-select');
  filterSelects.forEach(function (select) {
    select.addEventListener('change', function () {
      filterProperties();
    });
  });

  function filterProperties() {
    var cards = document.querySelectorAll('.property-card');
    var typeFilter = document.getElementById('filter-type');
    var priceFilter = document.getElementById('filter-price');

    if (!typeFilter && !priceFilter) return;

    var selectedType = typeFilter ? typeFilter.value : '';
    var selectedPrice = priceFilter ? priceFilter.value : '';

    cards.forEach(function (card) {
      var cardType = card.getAttribute('data-type') || '';
      var cardPrice = parseInt(card.getAttribute('data-price') || '0', 10);
      var showType = !selectedType || cardType === selectedType;
      var showPrice = true;

      if (selectedPrice) {
        var parts = selectedPrice.split('-');
        var min = parseInt(parts[0], 10);
        var max = parts[1] ? parseInt(parts[1], 10) : Infinity;
        showPrice = cardPrice >= min && cardPrice <= max;
      }

      card.style.display = (showType && showPrice) ? '' : 'none';
    });
  }

  /* --- Listing detail modal --- */
  document.querySelectorAll('.property-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      var detail = document.getElementById('listing-detail');
      if (!detail) return;

      var title = card.querySelector('.property-card__title');
      var price = card.querySelector('.property-card__price');
      var img = card.querySelector('.property-card__image img');
      var badge = card.querySelector('.property-card__badge');

      var detailTitle = detail.querySelector('.listing-detail__title');
      var detailPrice = detail.querySelector('.listing-detail__price');
      var detailImg = detail.querySelector('.listing-detail__image img');
      var detailBadge = detail.querySelector('.listing-detail__badge');

      if (detailTitle && title) detailTitle.textContent = title.textContent;
      if (detailPrice && price) detailPrice.textContent = price.textContent;
      if (detailImg && img) detailImg.src = img.src;
      if (detailBadge && badge) detailBadge.textContent = badge.textContent;

      detail.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  var listingClose = document.querySelector('.listing-detail__close');
  if (listingClose) {
    listingClose.addEventListener('click', function () {
      var detail = document.getElementById('listing-detail');
      if (detail) {
        detail.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = header ? header.offsetHeight + 20 : 100;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* --- Active nav link --- */
  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .mobile-menu__link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPath || (currentPath === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* --- Helper functions --- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  function showNotification(message, type) {
    var existing = document.querySelector('.notification');
    if (existing) existing.remove();

    var notification = document.createElement('div');
    notification.className = 'notification notification--' + type;
    notification.style.cssText = 'position:fixed;top:20px;right:20px;z-index:9999;padding:16px 24px;background:' + (type === 'success' ? '#002349' : '#dc2626') + ';color:#fff;font-size:0.9375rem;max-width:400px;box-shadow:0 4px 20px rgba(0,0,0,0.15);animation:slideIn 0.3s ease;';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(function () {
      notification.style.opacity = '0';
      notification.style.transition = 'opacity 0.3s ease';
      setTimeout(function () { notification.remove(); }, 300);
    }, 4000);
  }

  // Add slideIn animation
  var style = document.createElement('style');
  style.textContent = '@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}';
  document.head.appendChild(style);

});
