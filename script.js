// Scroll Header
window.addEventListener('scroll', function () {
  const header = document.getElementById('myHeader');
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobilmeny
document.addEventListener('DOMContentLoaded', function () {
  const menyKnapp = document.getElementById('meny-knapp');
  const meny = document.getElementById('meny');

  menyKnapp.addEventListener('click', function () {
    meny.classList.toggle('open');
  });

  // Klick utanför meny stänger den
  document.addEventListener('click', function (e) {
    if (!meny.contains(e.target) && !menyKnapp.contains(e.target)) {
      meny.classList.remove('open');
    }
  });
});

// Språk-dropdown (öppna/stäng)
document.addEventListener('DOMContentLoaded', function () {
  const knapp = document.querySelector('.dropdown-knapp');
  const dropdown = document.querySelector('.sprak-dropdown');

  knapp.addEventListener('click', function () {
    dropdown.classList.toggle('visa');
  });

  // Stäng dropdown om man klickar utanför
  document.addEventListener('click', function (e) {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('visa');
    }
  });
});

// Scrollpil
window.addEventListener('DOMContentLoaded', () => {
  const scrollArrow = document.querySelector('.scroll-down-arrow');

  window.addEventListener('scroll', () => {
    if (window.scrollY <= 1650) {
      scrollArrow.style.opacity = '1';
      scrollArrow.style.pointerEvents = 'auto';
    } else {
      scrollArrow.style.opacity = '0';
      scrollArrow.style.pointerEvents = 'none';
    }
  });
});

// TRANSLATION
const translations = {
  sv: {
    welcome: "Skaffa din proffesionella <br> hemsida hos oss",
    intro: "Vi skapar en perfekt hemsida för dig och ditt företag",
    button: '<span class="fi fi-se"></span> Svenska',
    stortext: 'Få <span id="gratis" data-i18n="stortextord"></span> tips först',
    stortextord: 'gratis',
    nav1: "Hem",
    nav2: "Erbjudanden",
    nav3: "Refrenser",
    nav4: "Om oss",
    nav5: "Boka tid",
    meny: "Meny",
    social: "Sociala medier",
    kontakt: "Kontakta oss",
    skaffa: "Skaffa din proffisionella hemsida hos oss",
    skaffaboka: "Boka tid",
    element1h3: "Vi hjälper dig nå dina drömmar",
    element1: " Med vår hjälp kan er verksamhet synas för hela internet och dra in många besökare. Vi erbjuder skapandet av all kod från grunden, uppdatteringar av information, hög synlighet när kunder googlar efter detni erbjuder. Hjälp att annonsera och marknadsföra er hemsida kan vi också hjälpa till med vid behov.",
    h1tack: "Tack för din bokning! Vi återkommer snarast."
  },
  en: {
    welcome: "Get your proffesional website with us",
    intro: "We create the perfect website for you and your company.",
    button: '<span class="fi fi-us"></span> English',
    stortext: 'Get <span id="gratis" data-i18n="stortextord"></span> tips first',
    stortextord: 'free',
    nav1: "Home",
    nav2: "Offers",
    nav3: "References",
    nav4: "About us",
    nav5: "Book",
    meny: "Menu",
    social: "Social media",
    kontakt: "Contact us",
    skaffa: "Recieve your professional website with us",
    skaffaboka: "Book an appointment",
    element1h3: "We help you achieve your dreams",
    element1: "With our help, your business can be visible to the entire internet and attract many visitors. We offer the creation of all code from scratch, updates of information, high visibility when customers google for what you offer. We can also help with advertising and marketing your website if necessary. Looking forward to driving your business to greater heights with an extra good-looking website!",
    h1tack: "Thanks for your booked appotintment",
  }
};

let currentLang = 'sv';
const langBtn = document.getElementById('langBtn');
const langList = document.getElementById('langList');

// Uppdatera dropdown-menyn med tillgängliga språk
function updateDropdown() {
  langList.innerHTML = '';
  for (const [key, value] of Object.entries(translations)) {
    if (key !== currentLang) {
      const li = document.createElement('li');
      li.innerHTML = `<a href="#" data-lang="${key}">${value.button}</a>`;
      langList.appendChild(li);
    }
  }

  langList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const newLang = this.getAttribute('data-lang');
      applyTranslations(newLang);
    });
  });
}

// Ny funktion som översätter även om nya element tillkommer
function applyTranslations(lang) {
  currentLang = lang;

  function translateElement(el) {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  }

  let elements = document.querySelectorAll('[data-i18n]');
  let processed = new Set();

  while (elements.length > 0) {
    elements.forEach(el => {
      if (!processed.has(el)) {
        translateElement(el);
        processed.add(el);
      }
    });
    elements = [...document.querySelectorAll('[data-i18n]')].filter(el => !processed.has(el));
  }

  // Uppdatera språkknapp
  langBtn.innerHTML = translations[currentLang].button;

  // Stäng dropdown
  langList.classList.remove('visa');

  // Uppdatera språklistan
  updateDropdown();
}

// Språkknapp öppna/stäng
langBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  langList.classList.toggle('visa');
});

// Klick utanför stänger dropdown
document.addEventListener('click', () => {
  langList.classList.remove('visa');
});

// Starta på svenska
applyTranslations('sv');

// FADE-IN animation
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

fadeEls.forEach(el => observer.observe(el));

// COOKIES
document.addEventListener('DOMContentLoaded', function () {
  const overlay = document.getElementById('cookie-overlay');
  const banner = document.getElementById('cookie-banner');
  const settings = document.getElementById('cookie-settings');
  const acceptAll = document.getElementById('accept-all');
  const customize = document.getElementById('customize');
  const saveSettings = document.getElementById('save-settings');

  const cookiesAccepted = localStorage.getItem('cookiesAccepted');

  if (!cookiesAccepted) {
    overlay.style.display = 'block';
    banner.classList.remove('hidden');
    document.body.classList.add('cookie-blocked');
  } else {
    overlay.style.display = 'none';
    banner.classList.add('hidden');
    settings.style.display = 'none';
    document.body.classList.remove('cookie-blocked');
  }

  acceptAll.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', JSON.stringify({
      essential: true,
      analytics: true,
      marketing: true
    }));
    stängBanner();
  });

  customize.addEventListener('click', () => {
    banner.classList.add('hidden');
    settings.style.display = 'block';
  });

  saveSettings.addEventListener('click', () => {
    const analytics = document.getElementById('analytics').checked;
    const marketing = document.getElementById('marketing').checked;

    localStorage.setItem('cookiesAccepted', JSON.stringify({
      essential: true,
      analytics: analytics,
      marketing: marketing
    }));
    stängBanner();
  });

  function stängBanner() {
    overlay.style.display = 'none';
    banner.classList.add('hidden');
    settings.style.display = 'none';
    document.body.classList.remove('cookie-blocked');
  }
});

// Snurrande kaka-knapp
document.addEventListener('DOMContentLoaded', function () {
  const cookieButton = document.getElementById('cookie-button');
  const banner = document.getElementById('cookie-banner');
  const settings = document.getElementById('cookie-settings');
  const overlay = document.getElementById('cookie-overlay');

  cookieButton.addEventListener('click', () => {
    banner.classList.add('hidden');
    settings.style.display = 'block';
    overlay.style.display = 'block';
    document.body.classList.add('cookie-blocked');
  });
});
